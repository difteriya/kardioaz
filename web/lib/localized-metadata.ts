import type { Metadata } from "next";
import { siteTranslationReviewed } from "@/lib/translations";
import { localizedPath } from "@/lib/i18n";
export async function localizedMetadata(metadata: Metadata, path: string): Promise<Metadata> {
  const languages: Record<string,string> = { az: path, "x-default": path };
  for (const locale of ["en","ru"]) if (await siteTranslationReviewed(locale)) languages[locale] = localizedPath(path,locale);
  return { ...metadata, alternates: { ...metadata.alternates, languages } };
}
