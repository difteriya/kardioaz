import "server-only";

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
