import "server-only";

/**
 * Post translations live in WordPress (Polylang) and are served by migration/wp-translations.php.
 * The doctor edits and publishes them in the WordPress editor; the site only reads published ones.
 */
const ROUTE = (process.env.WORDPRESS_API_URL ?? "https://kardio.az/wp-json/wp/v2").replace(/\/wp\/v2\/?$/, "/kardio/v1/translations");

export interface WpTranslation {
  id: number;
  slug: string;
  status: string;
  title: string;
  excerpt: string;
  content: string;
  seo_title: string;
  seo_description: string;
  /** WordPress ID of the Azerbaijani original. */
  source_id: number;
  /** The original changed after this translation was made. */
  stale: boolean;
  modified: string;
  edit_url: string;
}

/** Published translations of one language. [] when WordPress or Polylang is unavailable. */
export async function listWpTranslations(locale: string): Promise<WpTranslation[]> {
  try {
    const res = await fetch(`${ROUTE}?lang=${encodeURIComponent(locale)}`, { next: { revalidate: 3600 } });
    return res.ok ? ((await res.json()) as WpTranslation[]) : [];
  } catch {
    return [];
  }
}

/** The published translation of one original post, if any. */
export async function translationForPost(sourceId: number | undefined, locale: string): Promise<WpTranslation | null> {
  if (!sourceId) return null;
  return (await listWpTranslations(locale)).find(t => t.source_id === sourceId) ?? null;
}

const authHeader = () => {
  const user = process.env.WP_APP_USER, password = process.env.WP_APP_PASSWORD;
  return user && password ? `Basic ${Buffer.from(`${user}:${password}`).toString("base64")}` : null;
};
export const wpWriteConfigured = () => authHeader() !== null;

/** Admin view: every translation including drafts, with edit links. Needs the WordPress application password. */
export async function listWpTranslationsAdmin(locale: string): Promise<WpTranslation[] | null> {
  const auth = authHeader();
  if (!auth) return null;
  try {
    const res = await fetch(`${ROUTE}?lang=${encodeURIComponent(locale)}&status=any`, { headers: { Authorization: auth }, cache: "no-store" });
    return res.ok ? ((await res.json()) as WpTranslation[]) : null;
  } catch {
    return null;
  }
}

export interface WpDraft { source_id: number; lang: string; title: string; excerpt: string; content: string; seo_title: string; seo_description: string }

/** Creates (or, with overwrite, refreshes) a DRAFT translation in WordPress. Never publishes. */
export async function pushWpDraft(draft: WpDraft, overwrite = false): Promise<{ ok: true; translation: WpTranslation } | { ok: false; status: number; message: string }> {
  const auth = authHeader();
  if (!auth) return { ok: false, status: 503, message: "WordPress giriş məlumatları (WP_APP_USER, WP_APP_PASSWORD) təyin edilməyib." };
  try {
    const res = await fetch(ROUTE, { method: "POST", headers: { Authorization: auth, "Content-Type": "application/json" }, body: JSON.stringify({ ...draft, overwrite }), cache: "no-store", signal: AbortSignal.timeout(60000) });
    const body = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, translation: body as WpTranslation };
    return { ok: false, status: res.status, message: res.status === 409 ? "WordPress-də bu yazının tərcüməsi artıq var." : typeof body.message === "string" ? body.message : `WordPress cavabı: ${res.status}` };
  } catch {
    return { ok: false, status: 503, message: "WordPress-ə qoşulmaq mümkün olmadı." };
  }
}
