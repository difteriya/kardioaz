# kardio.az — active application

The production application is in this directory: Next.js 16.2.10 App Router, React 19.2.4, headless WordPress REST/Yoast, Supabase booking data and LiveKit consultation.

Verified 2026-10-20: the public site is live. See [project status and priorities](../PROJECT-STATUS.md), [product plan](../PROJECT-PLAN.md) and [Plesk deployment](../PLESK-DEPLOY.md).

## Local development

```bash
npm ci
npm run dev
```

Open the local address reported by Next.js. Keep environment secrets in ignored local configuration; do not copy real patient data for development.

- WordPress adapter: `lib/content/wordpress.ts`; `WORDPRESS_API_URL` selects the REST base.
- Offline sample content: `USE_MOCK_CONTENT=1`. This only replaces article content, not Supabase/SMTP/LiveKit.
- Core pages and contact data are edited in code; ACF/GraphQL are not active content sources.
- Booking schema: `supabase/migrations/`; migrations must be applied to an appropriate local/test database.
- Local SMTP capture ports: check `supabase/config.toml` against `lib/email.ts`.
- Admin/shared-password and consultation authorization have outstanding P0 issues. Use the project status before enabling real consultation traffic.

## Checks

```bash
npm run lint
npm run build
```

On 2026-10-20 build/TypeScript/postbuild passed; lint found 10 errors and 6 warnings. There is no dedicated test script. Google Fonts and real CMS fetching require network access during a normal build.

## Deployment

### Article page visits

Apply `supabase/migrations/0007_post_views.sql` before deploying the page counter.
It is independent of booking and ECG migrations. It uses the existing server-only
Supabase URL/service-role environment variables and `NEXT_PUBLIC_APP_URL` for
same-origin validation. Totals start at zero; no historical visits are imported.

Each visible article mount counts one page visit, including reloads and return
visits. Link prefetches, hidden tabs until opened, and recognized bot user agents
do not count. This is an approximate page-visit total, not unique readers or proof
that someone read the article; automated clients can still inflate it. Only the
WordPress post ID and total are stored. No
cookies, browser storage, IP addresses or visitor identifiers are used. Concurrent
increments are atomic. If the database is unavailable, the article remains usable
and the counter is hidden. The article's static cache is preserved.

Run the counter's request-validation and failure-path tests with
`node scripts/post-views.test.mjs`. Database concurrency still needs verification
against a database with migration 0007 applied.

Target: Plesk/Passenger, not the starter template's Vercel deployment. Standalone output is built with `npm run build`; existing postbuild copies static/public assets and, when present, `.env.local`. Treat the output as secret-bearing.

Runtime redirects live in `proxy.ts` and `lib/redirect-map.json`, returning 308. Legal page copy is maintained in `lib/legal.ts`, separately from the fuller Markdown drafts in `../legal/`; changing a draft does not update the website automatically.
