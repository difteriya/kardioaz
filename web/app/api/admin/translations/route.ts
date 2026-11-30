import { isAdmin } from "@/lib/admin-auth";
import { sameOrigin, consumeLimit } from "@/lib/request-guard";
import { createAdminClient } from "@/lib/supabase/admin";
import { currentSource, machineTranslate, translationProviderConfigured, postSource, siteKey, sourceHash, initialSiteMessages, eligiblePost } from "@/lib/translations";
import { content } from "@/lib/content";
import siteCatalog from "@/lib/site-catalog.json";

export async function GET() {
  if (!await isAdmin()) return new Response(null, { status: 401 });
  const posts = (await content.getAllPosts()).filter(eligiblePost).map(p => ({ key: `post:${p.wpId || p.slug}`, title: p.title, source: postSource(p), kind: "post" }));
  const site = siteCatalog.map(source => ({ key: siteKey(source), title: source, source, kind: "site" }));
  const { data, error } = await createAdminClient().from("content_translations").select("*");
  if (error) return Response.json({ error: "Tərcümə cədvəli əlçatan deyil." }, { status: 503 });
  const existing = new Set((data || []).map(r => `${r.source_key}:${r.locale}`));
  const initial = Object.entries(initialSiteMessages).flatMap(([locale,messages]) => Object.entries(messages).filter(([s]) => !existing.has(`${siteKey(s)}:${locale}`)).map(([s,text]) => ({ source_key: siteKey(s), locale, source_hash: sourceHash(s), translated_text: text, status: "draft" })));
  return Response.json({ sources: [...site, ...posts], translations: [...(data || []),...initial], providerConfigured: translationProviderConfigured() }, { headers: { "Cache-Control": "no-store" } });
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
  if (typeof key !== "string" || !["en", "ru"].includes(locale) || !["generate", "save", "publish", "unpublish"].includes(action)) return new Response(null, { status: 400 });
  const isPost = key.startsWith("post:"), post = isPost ? await currentSource(key) : null;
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
        await Promise.all(Object.entries(doc).map(async ([field, value]) => { result[field] = await machineTranslate(String(value), locale); }));
        translated = JSON.stringify(result, null, 2);
      } else translated = await machineTranslate(source, locale);
    } catch (e) { return Response.json({ error: (e as Error).message }, { status: 503 }); }
    const existing = await db.from("content_translations").select("source_key").eq("source_key", key).eq("locale", locale).maybeSingle();
    if (existing.data) return Response.json({ error: "Mövcud tərcümə qorundu. Mətn sahəsində dəyişib qaralama saxlayın." }, { status: 409 });
  }
  if (action === "publish" && (input.reviewed !== true || input.sourceHash !== sourceHash(source))) return Response.json({ error: "Cari mənbəyə uyğun tərcüməni yoxlayıb təsdiqləyin." }, { status: 409 });
  if (typeof translated !== "string" || !translated.trim() || translated.length > 500000) return new Response(null, { status: 400 });
  if (isPost) { try { const doc = JSON.parse(translated); if (![doc.title,doc.body,doc.excerpt,doc.seoTitle,doc.description].every(v => typeof v === "string" && v.trim())) throw new Error(); } catch { return Response.json({ error: "Məqalə JSON sahələri: title, body, excerpt, seoTitle, description." }, { status: 400 }); } }
  const row = { source_key: key, locale, source_text: source, source_hash: sourceHash(source), translated_text: translated, kind: isPost ? "post" : "site", status: action === "publish" ? "published" : "draft", reviewed_at: action === "publish" ? new Date().toISOString() : null, updated_at: new Date().toISOString() };
  const { error } = action === "generate" ? await db.from("content_translations").insert(row) : await db.from("content_translations").upsert(row);
  return error ? Response.json({ error: "Tərcümə saxlanmadı." }, { status: 503 }) : Response.json({ ok: true, text: translated, sourceHash: sourceHash(source) });
}
