"use client";
import { usePathname } from "next/navigation";
import { LOCALIZED_PATHS, localizedPath } from "@/lib/i18n";
export function LanguageSwitch() {
  const pathname = usePathname(), path = pathname.replace(/^\/(en|ru)(?=\/|$)/, "") || "/";
  // Article translations require review; link to each locale's homepage when this route has no static counterpart.
  const target = LOCALIZED_PATHS.includes(path) ? path : "/";
  return <nav aria-label="Language" className="flex gap-2 text-xs">{["az", "en", "ru"].map(locale => <a key={locale} href={localizedPath(target,locale)} lang={locale} hrefLang={locale} aria-current={(pathname.startsWith(`/${locale}`) || locale === "az" && !/^\/(en|ru)(\/|$)/.test(pathname)) ? "true" : undefined} className="rounded border border-mist px-1.5 py-1 aria-[current=true]:bg-teal aria-[current=true]:text-white">{locale.toUpperCase()}</a>)}</nav>;
}
