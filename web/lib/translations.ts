import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { content } from "@/lib/content";
import type { Post } from "@/lib/content";
import bundledMessages from "@/lib/site-messages.json";
import siteCatalog from "@/lib/site-catalog.json";
import { detectPostLanguage } from "@/lib/lang";
import { localizedPath } from "@/lib/i18n";
export function eligiblePost(post: Post) {
  // A translated parenthetical title must not reclassify an English/German original.
  return post.language === "az" && detectPostLanguage(post.title.split(/[（(]/)[0]) === "az";
}
export function sourceHash(s: string) { return createHash("sha256").update(s).digest("hex"); }
export function siteKey(s: string) { return `site:${sourceHash(s)}`; }
export function postSource(post: Post) {
  // Plain text is intentional: translation output never becomes executable HTML.
  const body = post.contentHtml.replace(/<\/(p|h[1-6]|li|div|blockquote)>/gi, "\n\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  return JSON.stringify({ title: post.title, excerpt: post.excerpt, body, seoTitle: post.seo.title || post.title, description: post.seo.metaDescription });
}
export async function currentSource(key: string) {
  if (!key.startsWith("post:")) return null;
  const post = (await content.getAllPosts()).find(p => `post:${p.wpId || p.slug}` === key);
  // Existing EN and DE originals never enter the translation workflow.
  return post && eligiblePost(post) ? { post, source: postSource(post) } : null;
}
export async function siteMessages(locale: string) {
  const bundled: Record<string,string> = bundledMessages[locale as "en" | "ru"] || {};
  if (locale === "az" || process.env.USE_MOCK_CONTENT === "1" || !process.env.NEXT_PUBLIC_SUPABASE_URL) return bundled;
  const { data } = await createAdminClient().from("content_translations").select("source_text,source_hash,translated_text").eq("locale", locale).eq("kind", "site").eq("status", "published");
  return { ...bundled, ...Object.fromEntries((data || []).filter(r => siteCatalog.includes(r.source_text) && sourceHash(r.source_text) === r.source_hash).map(r => [r.source_text, r.translated_text])) };
}
export async function siteTranslationReviewed(locale: string) {
  if (process.env.USE_MOCK_CONTENT === "1" || !process.env.NEXT_PUBLIC_SUPABASE_URL) return false;
  const { data, error } = await createAdminClient().from("content_translations").select("source_text,source_hash").eq("locale",locale).eq("kind","site").eq("status","published");
  if (error) return false;
  const reviewed = new Set((data || []).filter(r => sourceHash(r.source_text) === r.source_hash).map(r => r.source_text));
  return siteCatalog.every(s => reviewed.has(s));
}
export const initialSiteMessages = bundledMessages;
export async function postLanguageAlternates(post: Post) {
  const path = `/${post.categorySlug}/${post.slug}`;
  const languages: Record<string,string> = { [post.language]: path, "x-default": path };
  if (!eligiblePost(post) || process.env.USE_MOCK_CONTENT === "1" || !process.env.NEXT_PUBLIC_SUPABASE_URL) return languages;
  const { data } = await createAdminClient().from("content_translations").select("locale,source_hash").eq("source_key",`post:${post.wpId || post.slug}`).eq("status","published");
  for (const row of data || []) if (row.source_hash === sourceHash(postSource(post))) languages[row.locale] = localizedPath(path,row.locale);
  return languages;
}
// Compatible with self-hosted LibreTranslate; no subscription or default third-party endpoint.
export async function machineTranslate(text: string, locale: string) {
  const endpoint = process.env.TRANSLATION_API_URL;
  if (!endpoint) throw new Error("Tərcümə provayderi konfiqurasiya edilməyib.");
  const url = new URL(endpoint);
  if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) throw new Error("Tərcümə endpoint-i HTTPS olmalıdır.");
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q: text, source: "az", target: locale, format: "text", ...(process.env.TRANSLATION_API_KEY ? { api_key: process.env.TRANSLATION_API_KEY } : {}) }), signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error("Tərcümə provayderi sorğunu qəbul etmədi.");
  const json = await res.json(); if (typeof json.translatedText !== "string" || !json.translatedText.trim()) throw new Error("Tərcümə cavabı boşdur.");
  return json.translatedText;
}
