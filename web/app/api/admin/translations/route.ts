import { isAdmin } from "@/lib/admin-auth";
import { sameOrigin, consumeLimit } from "@/lib/request-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { currentSource, machineTranslate, translationProviderConfigured, postSource, siteKey, sourceHash, initialSiteMessages, eligiblePost } from "@/lib/translations";
import { content } from "@/lib/content";
import { listWpTranslationsAdmin, pushWpDraft, wpWriteConfigured, type WpTranslation } from "@/lib/wp-translations";
import { calculatorHtmlIsSafe, calculatorKey, calculatorSource, listAllCalculators } from "@/lib/calculators";
import siteCatalog from "@/lib/site-catalog.json";

export async function GET() {
  if (!await isAdmin()) return new Response(null, { status: 401 });
  const [wpEn, wpRu] = await Promise.all([listWpTranslationsAdmin("en"), listWpTranslationsAdmin("ru")]);
  const wpState = (list: WpTranslation[] | null, sourceId?: number) => { const t = list?.find(x => x.source_id === sourceId); return t ? { id: t.id, status: t.status, stale: t.stale, edit_url: t.edit_url } : null; };
  const posts = (await content.getAllPosts()).filter(eligiblePost).map(p => ({ key: `post:${p.wpId || p.slug}`, title: p.title, source: postSource(p), kind: "post", wp: wpEn || wpRu ? { en: wpState(wpEn, p.wpId), ru: wpState(wpRu, p.wpId) } : undefined }));
  const site = siteCatalog.map(source => ({ key: siteKey(source), title: source, source, kind: "site" }));
  const calculators = (await listAllCalculators()).map(c => ({ key: calculatorKey(c), title: c.title, source: calculatorSource(c), kind: "calculator" }));
  const { data, error } = await createAdminClient().from("content_translations").select("*");
  if (error) return Response.json({ error: "Tərcümə cədvəli əlçatan deyil." }, { status: 503 });
  const existing = new Set((data || []).map(r => `${r.source_key}:${r.locale}`));
  const initial = Object.entries(initialSiteMessages).flatMap(([locale,messages]) => Object.entries(messages).filter(([s]) => !existing.has(`${siteKey(s)}:${locale}`)).map(([s,text]) => ({ source_key: siteKey(s), locale, source_hash: sourceHash(s), translated_text: text, status: "draft" })));
  return Response.json({ sources: [...site, ...calculators, ...posts], translations: [...(data || []),...initial], providerConfigured: translationProviderConfigured(), wpConfigured: wpWriteConfigured() }, { headers: { "Cache-Control": "no-store" } });
}
export async function POST(req: Request) {
  if (!sameOrigin(req) || !await isAdmin()) return new Response(null, { status: 403 });
  if (Number(req.headers.get("content-length")) > 600000) return new Response(null, { status: 413 });
  const input = await req.json().catch(() => ({}));
  const { key, locale, action } = input;
  if (action === "publish-site") {
    // Publishes the whole reviewed site-string catalogue for one locale: stored text first, bundled draft otherwise. Strings with no translation stay unpublished.
    if (!["en", "ru"].includes(locale) || input.reviewed !== true) return Response.json({ error: "Dil seçin və baxışı təsdiqləyin." }, { status: 409 });
    const db = createAdminClient();
    const { data, error: readError } = await db.from("content_translations").select("source_key,translated_text").eq("locale", locale).eq("kind", "site");
    if (readError) return Response.json({ error: "Tərcümə cədvəli əlçatan deyil." }, { status: 503 });
    const stored = new Map((data || []).map(r => [r.source_key, r.translated_text as string]));
    const bundled = (initialSiteMessages as Record<string, Record<string, string>>)[locale] || {};
    const now = new Date().toISOString();
    const rows = siteCatalog.flatMap(src => { const text = stored.get(siteKey(src)) ?? bundled[src]; return text?.trim() ? [{ source_key: siteKey(src), locale, source_text: src, source_hash: sourceHash(src), translated_text: text, kind: "site", status: "published", reviewed_at: now, updated_at: now }] : []; });
    for (let i = 0; i < rows.length; i += 200) { const { error } = await db.from("content_translations").upsert(rows.slice(i, i + 200)); if (error) return Response.json({ error: "Tərcümələr saxlanmadı." }, { status: 503 }); }
    return Response.json({ ok: true, published: rows.length, missing: siteCatalog.length - rows.length });
  }
  if (action === "generate-wp") {
    // Post translations are WordPress (Polylang) posts: Claude writes a DRAFT there; the doctor edits and publishes it in WordPress.
    if (typeof key !== "string" || !key.startsWith("post:") || !["en", "ru"].includes(locale)) return new Response(null, { status: 400 });
    if (!wpWriteConfigured()) return Response.json({ error: "WP_APP_USER və WP_APP_PASSWORD təyin edilməyib." }, { status: 503 });
    if (!translationProviderConfigured()) return Response.json({ error: "Tərcümə provayderi konfiqurasiya edilməyib." }, { status: 503 });
    const found = await currentSource(key);
    const sourceId = found && "post" in found ? found.post?.wpId : undefined;
    if (!found || !sourceId) return Response.json({ error: "Mənbə yoxdur və ya məqalə AZ dilində deyil." }, { status: 400 });
    if (!await consumeLimit(req, "translation-provider", 120, 3600, "admin")) return new Response(null, { status: 429 });
    try {
      const doc = JSON.parse(found.source) as Record<string, string>, out: Record<string, string> = {};
      await Promise.all(Object.entries(doc).map(async ([field, value]) => { out[field] = String(value).trim() ? await machineTranslate(String(value), locale, field === "body" ? "html" : "text") : ""; }));
      const pushed = await pushWpDraft({ source_id: sourceId, lang: locale, title: out.title, excerpt: out.excerpt, content: out.body, seo_title: out.seoTitle, seo_description: out.description }, input.overwrite === true);
      return pushed.ok ? Response.json({ ok: true, wp: { id: pushed.translation.id, status: pushed.translation.status, stale: pushed.translation.stale, edit_url: pushed.translation.edit_url } }) : Response.json({ error: pushed.message }, { status: pushed.status === 409 ? 409 : 503 });
    } catch (e) { return Response.json({ error: (e as Error).message }, { status: 503 }); }
  }
  if (typeof key !== "string" || !["en", "ru"].includes(locale) || !["generate", "save", "publish", "unpublish"].includes(action)) return new Response(null, { status: 400 });
  const isCalc = key.startsWith("calculator:"), isPost = key.startsWith("post:") || isCalc, post = isPost ? await currentSource(key) : null;
  const source = isPost ? post?.source : siteCatalog.find(s => siteKey(s) === key);
  if (!source) return Response.json({ error: "Mənbə yoxdur və ya məqalə AZ dilində deyil." }, { status: 400 });
  const db = createAdminClient();
  let translated = input.text;
  if (action === "generate") {
    if (!await consumeLimit(req, "translation-provider", 120, 3600, "admin")) return new Response(null, { status: 429 });
    try {
      if (isPost) {
        const doc = JSON.parse(source), result: Record<string,string> = {};
        // One reviewed document per request; never bulk publish or overwrite an existing translation.
        await Promise.all(Object.entries(doc).map(async ([field, value]) => { result[field] = String(value).trim() ? await machineTranslate(String(value), locale, field === "body" || field === "html" ? "html" : "text") : ""; }));
        if (isCalc && !calculatorHtmlIsSafe(doc.html, result.html)) return Response.json({ error: "Tərcümə edilmiş kalkulyator kodu mənbədə olmayan şəbəkə və ya yaddaş çağırışları ehtiva edir. Əllə tərcümə edin." }, { status: 422 });
        translated = JSON.stringify(result, null, 2);
      } else translated = await machineTranslate(source, locale);
    } catch (e) { return Response.json({ error: (e as Error).message }, { status: 503 }); }
    const existing = await db.from("content_translations").select("source_key").eq("source_key", key).eq("locale", locale).maybeSingle();
    if (existing.data) return Response.json({ error: "Mövcud tərcümə qorundu. Mətn sahəsində dəyişib qaralama saxlayın." }, { status: 409 });
  }
  if (action === "publish" && (input.reviewed !== true || input.sourceHash !== sourceHash(source))) return Response.json({ error: "Cari mənbəyə uyğun tərcüməni yoxlayıb təsdiqləyin." }, { status: 409 });
  if (typeof translated !== "string" || !translated.trim() || translated.length > 500000) return new Response(null, { status: 400 });
  if (isPost) { try { const doc = JSON.parse(translated); if (!(isCalc ? [doc.title,doc.measures,doc.html].every(v => typeof v === "string" && v.trim()) && typeof doc.description === "string" && calculatorHtmlIsSafe(JSON.parse(source).html, doc.html) : [doc.title,doc.body,doc.excerpt,doc.seoTitle,doc.description].every(v => typeof v === "string" && v.trim()))) throw new Error(); } catch { return Response.json({ error: "Məqalə JSON sahələri: title, body, excerpt, seoTitle, description. Kalkulyator: title, measures, description, html (kod təhlükəsizlik yoxlamasından keçməlidir)." }, { status: 400 }); } }
  const row = { source_key: key, locale, source_text: source, source_hash: sourceHash(source), translated_text: translated, kind: isPost ? "post" : "site", status: action === "publish" ? "published" : "draft", reviewed_at: action === "publish" ? new Date().toISOString() : null, updated_at: new Date().toISOString() };
  const { error } = action === "generate" ? await db.from("content_translations").insert(row) : await db.from("content_translations").upsert(row);
  return error ? Response.json({ error: "Tərcümə saxlanmadı." }, { status: 503 }) : Response.json({ ok: true, text: translated, sourceHash: sourceHash(source) });
}
