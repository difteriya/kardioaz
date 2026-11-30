import type { Metadata } from "next";
import { notFound, redirect, permanentRedirect } from "next/navigation";
import { sitePage, PAGE_TITLES, PAGE_DESCRIPTIONS } from "@/lib/site-pages";
import { LOCALIZED_PATHS, localizedPath } from "@/lib/i18n";
import { siteMessages, siteTranslationReviewed, postLanguageAlternates, translatedCategoryPosts, TRANSLATED_CATEGORIES } from "@/lib/translations";
import { renderTranslatedBody } from "@/lib/sanitize";
import { translationForPost } from "@/lib/wp-translations";
import { CalculatorEmbed } from "@/components/calculator-embed";
import { embeddableHtml, translatedCalculators } from "@/lib/calculators";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";
import { content } from "@/lib/content";
import { LocaleProvider } from "@/components/locale-context";
import redirectMap from "@/lib/redirect-map.json";
export const dynamic = "force-dynamic";
type Params = { locale: string; path?: string[] };
async function postTranslation(path: string, locale: string) {
  const posts = await content.getAllPosts();
  const post = posts.find(p => `/${p.categorySlug}/${p.slug}` === path && p.language === "az");
  if (!post) return null;
  // Published Polylang translation edited in WordPress; Yoast template variables never reach the page.
  const t = await translationForPost(post.wpId, locale);
  if (!t || !t.title.trim() || !t.content.trim()) return null;
  return { title: t.title, body: t.content, description: t.seo_description && !t.seo_description.includes("%%") ? t.seo_description : t.excerpt || t.title, seoTitle: t.seo_title && !t.seo_title.includes("%%") ? t.seo_title : t.title };
}
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, path: parts = [] } = await params, path = `/${parts.join("/")}`;
  if (!["en", "ru"].includes(locale)) return {};
  const messages = await siteMessages(locale);
  if (parts[0] === "kalkulyatorlar" && parts.length <= 2) {
    const list = await translatedCalculators(locale), item = parts[1] ? list.find(x => x.calculator.slug === parts[1]) : null;
    const doctor = locale === "ru" ? "доктор Кянан Ахмедов" : "Dr. Kenan Ahmadov";
    const title = item ? item.text.title : `${locale === "ru" ? "Калькуляторы" : "Calculators"} — ${doctor}`;
    const description = item ? item.text.description || `${item.text.title}: ${item.text.measures}` : locale === "ru" ? "Калькуляторы для оценки здоровья сердца." : "Calculators for assessing heart health.";
    return { title: { absolute: title }, description, alternates: { canonical: localizedPath(path, locale) }, robots: { index: parts[1] ? !!item : list.length > 0, follow: true } };
  }
  const categoryInfo = TRANSLATED_CATEGORIES[locale]?.[path.slice(1)];
  if (categoryInfo && parts.length === 1) {
    const listed = await translatedCategoryPosts(path.slice(1), locale);
    return { title: { absolute: `${categoryInfo.name} — ${locale === "ru" ? "доктор Кянан Ахмедов" : "Dr. Kenan Ahmadov"}` }, description: categoryInfo.description, alternates: { canonical: localizedPath(path, locale) }, robots: { index: listed.length > 0, follow: true } };
  }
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
  if (LOCALIZED_PATHS.includes(path)) return <LocaleProvider value={{ locale, messages }}><div lang={locale}><JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", url: `${SITE.url}${localizedPath(path,locale)}`, inLanguage: locale, name: messages[PAGE_TITLES[path]] || PAGE_TITLES[path] }} />{await sitePage(path, locale, messages)}</div></LocaleProvider>;
  if (parts[0] === "kalkulyatorlar" && parts.length <= 2) {
    const list = await translatedCalculators(locale), item = parts[1] ? list.find(x => x.calculator.slug === parts[1]) : null;
    const ru = locale === "ru", listPath = localizedPath("/kalkulyatorlar", locale);
    if (parts[1]) {
      // A calculator without a published translation falls back to its original while review is pending.
      if (!item) redirect(path);
      return <div lang={locale} className="mx-auto max-w-3xl px-5 py-16"><a className="text-sm text-teal" href={listPath}>{ru ? "← Все калькуляторы" : "← All calculators"}</a><h1 className="mt-4 font-display text-4xl">{item.text.title}</h1><p className="mt-3 text-ink-soft"><span className="mr-2 text-xs uppercase tracking-wide">{ru ? "Измеряет" : "Measures"}</span>{item.text.measures}</p>{item.text.description && <p className="mt-2 max-w-xl text-sm text-ink-soft">{item.text.description}</p>}<div className="mt-8"><CalculatorEmbed html={embeddableHtml(item.text.html)} /></div><p className="mt-6 text-xs text-ink-soft">{ru ? "Результат носит информационный характер, не является диагнозом и не заменяет осмотр врача." : "The result is for information only, is not a diagnosis and does not replace a medical examination."}</p><a className="mt-4 block text-teal" href={path}>{ru ? "Оригинал (азербайджанский)" : "Original (Azerbaijani)"}</a></div>;
    }
    return <div lang={locale} className="mx-auto max-w-4xl px-5 py-16"><h1 className="font-display text-4xl">{ru ? "Калькуляторы" : "Calculators"}</h1><p className="mt-3 text-ink-soft">{ru ? "У каждого калькулятора указано, что он измеряет. Результаты носят информационный характер." : "Each calculator says what it measures. Results are for information only."}</p>{list.length ? <ul className="mt-10 grid gap-4">{list.map(({ calculator, text }) => <li key={calculator.id}><a className="card card-hover block p-6" href={localizedPath(`/kalkulyatorlar/${calculator.slug}`, locale)}><h2 className="font-display text-xl font-semibold text-ink">{text.title}</h2><p className="mt-2 text-sm text-ink"><span className="mr-2 text-xs uppercase tracking-wide text-ink-soft">{ru ? "Измеряет" : "Measures"}</span>{text.measures}</p></a></li>)}</ul> : <p className="mt-10 text-ink-soft">{ru ? "Переводы калькуляторов пока не опубликованы." : "Translated calculators have not been published yet."}</p>}<a className="mt-8 block text-teal" href="/kalkulyatorlar">{ru ? "Оригинал (азербайджанский)" : "Original (Azerbaijani)"}</a></div>;
  }
  const categoryInfo = TRANSLATED_CATEGORIES[locale]?.[path.slice(1)];
  if (categoryInfo && parts.length === 1) {
    const listed = await translatedCategoryPosts(path.slice(1), locale);
    return <div lang={locale} className="mx-auto max-w-4xl px-5 py-16"><h1 className="font-display text-4xl">{categoryInfo.name}</h1><p className="mt-3 text-ink-soft">{categoryInfo.description}</p>{listed.length ? <ul className="mt-10 grid gap-4">{listed.map(p => <li key={p.slug}><a className="card card-hover block p-6" href={localizedPath(`/${p.categorySlug}/${p.slug}`, locale)}><h2 className="font-display text-xl font-semibold text-ink">{p.title}</h2>{p.excerpt && <p className="mt-2 text-sm text-ink-soft">{p.excerpt}</p>}</a></li>)}</ul> : <p className="mt-10 text-ink-soft">{locale === "ru" ? "Переводы статей пока не опубликованы." : "Translated articles have not been published yet."}</p>}<a className="mt-8 block text-teal" href={path}>{locale === "ru" ? "Оригинал (азербайджанский)" : "Original (Azerbaijani)"}</a></div>;
  }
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
  return <article lang={locale} className="mx-auto max-w-3xl px-5 py-16"><JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", inLanguage: locale, headline: post.title, url: `${SITE.url}${localizedPath(path,locale)}` }} /><h1 className="font-display text-4xl">{post.title}</h1><div className="post-body mt-8 text-lg leading-relaxed text-ink-soft" dangerouslySetInnerHTML={{ __html: renderTranslatedBody(post.body) }} /><a className="mt-8 block text-teal" href={path}>{locale === "en" ? "Original article (Azerbaijani)" : "Оригинал статьи (азербайджанский)"}</a></article>;
}
