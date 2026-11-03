import type { Metadata } from "next";
import { notFound, redirect, permanentRedirect } from "next/navigation";
import { sitePage, PAGE_TITLES, PAGE_DESCRIPTIONS } from "@/lib/site-pages";
import { LOCALIZED_PATHS, localizedPath } from "@/lib/i18n";
import { siteMessages, currentSource, sourceHash, siteTranslationReviewed, postLanguageAlternates } from "@/lib/translations";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { content } from "@/lib/content";
import { LocaleProvider } from "@/components/locale-context";
import redirectMap from "@/lib/redirect-map.json";
export const dynamic = "force-dynamic";
type Params = { locale: string; path?: string[] };
async function postTranslation(path: string, locale: string) {
  const posts = await content.getAllPosts();
  const post = posts.find(p => `/${p.categorySlug}/${p.slug}` === path && p.language === "az");
  if (!post) return null;
  const key = `post:${post.wpId || post.slug}`, current = await currentSource(key);
  const { data } = await createAdminClient().from("content_translations").select("translated_text,source_hash").eq("source_key", key).eq("locale", locale).eq("status", "published").maybeSingle();
  if (!data || !current || data.source_hash !== sourceHash(current.source)) return null;
  try { const doc = JSON.parse(data.translated_text); if (![doc.title,doc.body,doc.description].every(v => typeof v === "string")) return null; return doc as { title: string; body: string; description: string; seoTitle: string }; } catch { return null; }
}
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, path: parts = [] } = await params, path = `/${parts.join("/")}`;
  if (!["en", "ru"].includes(locale)) return {};
  const messages = await siteMessages(locale);
  const post = LOCALIZED_PATHS.includes(path) ? null : await postTranslation(path, locale);
  const title = post?.seoTitle || post?.title || messages[PAGE_TITLES[path]] || (locale === "ru" ? "Кардиолог — доктор Кянан Ахмедов" : "Cardiologist — Dr. Kenan Ahmadov");
  const description = post?.description || messages[PAGE_DESCRIPTIONS[path]] || title;
  const missing = new Set<string>(); if (LOCALIZED_PATHS.includes(path)) await sitePage(path, locale, messages, missing);
  const complete = post || missing.size > 0 && [...missing].every(s => !!messages[s]) && await siteTranslationReviewed(locale);
  let languages: Record<string,string> = { az: path, "x-default": path };
  if (post) {
    const original = (await content.getAllPosts()).find(p => `/${p.categorySlug}/${p.slug}` === path);
    if (original) languages = await postLanguageAlternates(original);
  } else for (const language of ["en","ru"]) if (await siteTranslationReviewed(language)) languages[language] = localizedPath(path,language);
  return { title: { absolute: title }, description, alternates: { canonical: localizedPath(path, locale), ...(complete ? { languages } : {}) }, robots: { index: !!complete, follow: true }, openGraph: { title, description, url: localizedPath(path, locale), locale: locale === "en" ? "en_US" : "ru_RU" } };
}
export default async function LocalizedPage({ params }: { params: Promise<Params> }) {
  const { locale, path: parts = [] } = await params;
  if (!["en", "ru"].includes(locale)) notFound();
  const path = `/${parts.join("/")}`, messages = await siteMessages(locale);
  if (LOCALIZED_PATHS.includes(path)) return <LocaleProvider value={{ locale, messages }}><div lang={locale}><p className="mx-auto max-w-6xl px-5 py-3 text-xs text-ink-soft">{locale === "en" ? "Translation draft — medical wording awaits doctor review." : "Черновик перевода — медицинский текст ожидает проверки врача."}</p><JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", url: `${SITE.url}${localizedPath(path,locale)}`, inLanguage: locale, name: messages[PAGE_TITLES[path]] || PAGE_TITLES[path] }} />{await sitePage(path, locale, messages)}</div></LocaleProvider>;
  const legacy = (redirectMap as Record<string,string>)[path];
  if (legacy) permanentRedirect(localizedPath(legacy,locale));
  const post = await postTranslation(path, locale);
  if (!post) {
    // Existing /en article URLs still reach their original while review is pending.
    // A temporary redirect permits a reviewed translation to appear here later.
    const original = (await content.getAllPosts()).find(p => `/${p.categorySlug}/${p.slug}` === path);
    if (original) redirect(path);
    notFound();
  }
  return <article lang={locale} className="mx-auto max-w-3xl px-5 py-16"><JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", inLanguage: locale, headline: post.title, url: `${SITE.url}${localizedPath(path,locale)}` }} /><h1 className="font-display text-4xl">{post.title}</h1><div className="mt-8 whitespace-pre-wrap leading-relaxed">{post.body}</div><a className="mt-8 block text-teal" href={path}>{locale === "en" ? "Original article (Azerbaijani)" : "Оригинал статьи (азербайджанский)"}</a></article>;
}
