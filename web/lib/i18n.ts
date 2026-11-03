export const LOCALES = ["az", "en", "ru"] as const;
export type Locale = typeof LOCALES[number];
export const LOCALIZED_PATHS = ["/", "/haqqimda", "/xidmetler", "/kardioloji-check-up", "/elaqe"];
export function localizedPath(path: string, locale: string) { return locale === "az" ? path : `/${locale}${path === "/" ? "" : path}`; }
export function languageAlternates(path: string) { return { az: path, en: localizedPath(path, "en"), ru: localizedPath(path, "ru"), "x-default": path }; }
