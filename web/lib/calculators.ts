import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export interface Calculator {
  id: number;
  slug: string;
  title: string;
  measures: string;
  description: string;
  html: string;
  order: number;
  modified: string;
}

export type CalculatorSummary = Omit<Calculator, "html">;

// Calculators are managed in WordPress (migration/wp-calculators.php) and read
// from its dedicated REST route, next to the /wp/v2 API the posts use.
const ROUTE = (process.env.WORDPRESS_API_URL ?? "https://kardio.az/wp-json/wp/v2").replace(/\/wp\/v2\/?$/, "/kardio/v1/calculators");

/** Published calculators, cached like posts (hourly floor; /api/revalidate purges). [] when WordPress is unreachable. */
async function fetchAll(): Promise<Calculator[]> {
  try {
    const res = await fetch(ROUTE, { next: { revalidate: 3600 } });
    return res.ok ? ((await res.json()) as Calculator[]) : [];
  } catch {
    return [];
  }
}

export async function listPublishedCalculators(): Promise<CalculatorSummary[]> {
  return (await fetchAll()).map(({ html: _html, ...rest }) => rest);
}

export async function getPublishedCalculator(slug: string): Promise<Calculator | null> {
  return (await fetchAll()).find((c) => c.slug === slug) ?? null;
}

/**
 * Calculators are written either as a fragment or as a full HTML document.
 * Embedding in a page drops <html>/<head>/<body>, so keep the head's styles and
 * the body's content and discard the rest.
 */
export function embeddableHtml(html: string): string {
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!body) return html;
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const styles = head.match(/<style[\s\S]*?<\/style>|<link[^>]+rel=["']?stylesheet[^>]*>/gi) ?? [];
  return styles.join("\n") + body[1];
}

// ---- EN/RU versions -------------------------------------------------------
// Calculators are translated through the same review pipeline as posts (/admin/translations,
// content_translations, kind "post", key "calculator:<id>"), so WordPress needs no changes.
export const calculatorKey = (c: Pick<Calculator, "id">) => `calculator:${c.id}`;
export const calculatorSource = (c: Calculator) => JSON.stringify({ title: c.title, measures: c.measures, description: c.description, html: c.html });
export const listAllCalculators = fetchAll;
const hashOf = (s: string) => createHash("sha256").update(s).digest("hex");
export type CalculatorText = { title: string; measures: string; description: string; html: string };

/**
 * Translated calculator HTML keeps its scripts (they hold the visible result messages), so a
 * machine translation must not introduce network, storage or code-evaluation calls the source lacks.
 */
export function calculatorHtmlIsSafe(sourceHtml: string, translatedHtml: string): boolean {
  const risky = ["fetch(", "XMLHttpRequest", "document.cookie", "localStorage", "sessionStorage", "eval(", "new Function", "window.parent", "window.top", "importScripts", "WebSocket", "sendBeacon"];
  const count = (html: string, token: string) => html.split(token).length - 1;
  const scripts = (html: string) => (html.match(/<script/gi) || []).length;
  return scripts(translatedHtml) <= scripts(sourceHtml) && risky.every(t => count(translatedHtml, t) <= count(sourceHtml, t)) && (/<script[^>]+src=/i.test(sourceHtml) || !/<script[^>]+src=/i.test(translatedHtml));
}

/** Calculators that have a published, current translation in `locale`. */
export async function translatedCalculators(locale: string): Promise<{ calculator: Calculator; text: CalculatorText }[]> {
  if (process.env.USE_MOCK_CONTENT === "1" || !process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  const [all, { data }] = await Promise.all([fetchAll(), createAdminClient().from("content_translations").select("source_key,source_hash,translated_text").eq("locale", locale).eq("status", "published").like("source_key", "calculator:%")]);
  const rows = new Map((data || []).map(r => [r.source_key as string, r]));
  return all.flatMap(calculator => {
    const row = rows.get(calculatorKey(calculator));
    if (!row || row.source_hash !== hashOf(calculatorSource(calculator))) return [];
    try {
      const t = JSON.parse(row.translated_text);
      return [t.title, t.measures, t.html].every(v => typeof v === "string" && v.trim()) ? [{ calculator, text: { title: t.title, measures: t.measures, description: typeof t.description === "string" ? t.description : "", html: t.html } }] : [];
    } catch { return []; }
  });
}
