---
name: kardio-wp-migration
description: Plan, implement or verify kardio.az headless WordPress migration, content imports, Yoast metadata and legacy URL redirects. Use for CMS migration or content parity work, not routine article drafting.
---

# Kardio.az WordPress migration

Resolve paths from the repository root. Read `migration/README.md`, `PLESK-DEPLOY.md` and relevant decisions in `PROJECT-PLAN.md`. Status prose conflicts; inspect current configuration and implementation before concluding migration is pending or complete.

## Locate the implementation

- Content adapter: `web/lib/content/wordpress.ts`; category routes: `web/lib/blog-routes.tsx`.
- URL generation: `web/lib/site.ts`; redirect artifacts: `migration/301-redirects.json`, `web/lib/redirect-map.json`, `web/lib/redirects-301.json`. Find the active middleware/proxy consumer rather than assuming all maps are active.
- CMS guard and cache hook: `migration/wp-headless-guard.php`, `migration/wp-revalidate-hook.php`, `web/app/api/revalidate/route.ts`.
- Remote write tooling: inspect the intended `migration/*.mjs` script before running it, including its target, defaults, environment loading and side effects.

## Migration invariants

Use a clean CMS with posts and referenced images, not an unrequested copy of Elementor/theme/plugin bloat. Historical inventory is 38 posts, 6 pages and 3 categories; compare with a fresh inventory because content may have changed. Preserve deliberate English/German content. Carry over used media, featured images and required metadata; do not copy all 524 historical media items by default.

Keep the source available until destination parity is proven. Before authorized writes, export affected content and record IDs, categories, slugs, metadata and media references. Import without publishing drafts accidentally. Resolve categories by slug or verify destination IDs rather than reusing source IDs. Do not delete source installations or media as incidental cleanup.

For authenticated REST writes, this installation documents an `X-WP-Auth` bridge in `migration/wp-rest-auth-fix.php`; verify it is present and use credentials only over HTTPS. Keep credentials out of logs, artifacts and commits. A local migration request alone does not authorize a production cut-over.

## URL and parity checks

Generate a collision-free old-to-new map using the application's actual slug function. Preserve `/blog/`, `/hekimler-ucun/` and `/xestelikler/` prefixes and intended canonical category for multi-category posts. Check Unicode and percent-encoded legacy paths, trailing slash handling, redirect loops and chains. Verify a representative unchanged path too.

Do not enable a redirect until its destination resolves. Inspect the current middleware implementation: `next.config.ts` documents problems with non-ASCII framework redirects. Confirm the requested 301 behavior from actual responses rather than inferring it from Next.js APIs.

Compare source and target titles, bodies, language, categories, slugs, featured/inline images, Yoast fields and dates. Check broken images and adapter fallbacks; do not assume WXR thumbnail IDs survived import. Confirm canonical, og:image, sitemap and internal links on the frontend.

The CMS must stay out of search while REST/GraphQL remain usable. Verify the guard's actual robots/header/redirect responses and that API requests return content rather than HTML login pages. Test authorized cache invalidation after an edit, without exposing its secret.

## Completion

Return a parity report, redirect results, remaining differences and rollback path. Separate locally prepared, imported, deployed and live-verified states. If access is missing, complete maps and local validation and state which remote checks remain. Stop cut-over on missing content, invalid redirect destinations or unavailable rollback; do not repeatedly rerun partially successful imports without reconciling destination IDs.
