import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { listPublishedCalculators } from "@/lib/calculators";
import { SITE } from "@/lib/site";
import { siteTranslationReviewed, postLanguageAlternates } from "@/lib/translations";
import { LOCALIZED_PATHS, localizedPath } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const reviewedLocales = (await Promise.all(["en","ru"].map(async locale => await siteTranslationReviewed(locale) ? locale : null))).filter((locale): locale is string => !!locale);
  const staticLanguages = (path: string) => Object.fromEntries([["az",`${base}${path === "/" ? "" : path}`],["x-default",`${base}${path === "/" ? "" : path}`], ...reviewedLocales.map(locale => [locale,`${base}${localizedPath(path,locale)}`])]);

  const mainPages = ["", "/haqqimda", "/xidmetler", "/kardioloji-check-up", "/randevu", "/blog", "/hekimler-ucun", "/xestelikler", "/kalkulyatorlar", "/elaqe"];
  // Legal pages were live but absent from the sitemap, so Search Console had
  // them as stale URLs. Low priority — they exist to be found, not ranked.
  const legalPages = ["/mexfilik-siyaseti", "/istifade-sertleri", "/kuki-siyaseti", "/tibbi-bildiris", "/teletibb-razaliq", "/randevu-siyaseti"];

  const staticPages = [...mainPages, ...legalPages].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : legalPages.includes(path) ? 0.2 : 0.7,
    ...(LOCALIZED_PATHS.includes(path || "/") ? { alternates: { languages: staticLanguages(path || "/") } } : {}),
  }));

  const posts = await content.getAllPosts();
  const postPages = await Promise.all(posts.map(async (post) => ({
    url: `${base}/${post.categorySlug}/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: { languages: Object.fromEntries(Object.entries(await postLanguageAlternates(post)).map(([lang,path]) => [lang,`${base}${path}`])) },
  })));
  const calculatorPages = (await listPublishedCalculators()).map((c) => ({ url: `${base}/kalkulyatorlar/${c.slug}`, lastModified: new Date(c.modified), changeFrequency: "monthly" as const, priority: 0.6 }));
  const localizedPages: MetadataRoute.Sitemap = [];
  for (const locale of ["en","ru"]) {
    if (reviewedLocales.includes(locale)) for (const path of LOCALIZED_PATHS) localizedPages.push({ url: `${base}${localizedPath(path,locale)}`, changeFrequency: "monthly", priority: 0.7, alternates: { languages: staticLanguages(path) } });
    for (const page of postPages) {
      const url = page.alternates.languages[locale];
      // An original in this language (e.g. an English post) is already listed above; only add real translations.
      if (url && url !== page.url) localizedPages.push({ url, lastModified: page.lastModified, changeFrequency: "monthly", priority: 0.6, alternates: page.alternates });
    }
  }

  return [...staticPages, ...postPages, ...calculatorPages, ...localizedPages];
}
