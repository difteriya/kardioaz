# WordPress migration and URL compatibility

> Verified 2026-10-20 against code and public HTTP responses. Current evidence and priorities: [PROJECT-STATUS.md](../PROJECT-STATUS.md).

## Current state

The clean WordPress CMS at `cms.kardio.az` and the Next.js site are already live. Do not repeat the initial import or cut-over as unfinished work.

- Public REST returns **49 published posts**, versus the historical pre-migration inventory of 38.
- Current category IDs remain blog=2, hekimler-ucun=3, xestelikler=4. WordPress category memberships are 26/17/8; the frontend's first-category canonical rule produces 26/17/6.
- All 49 canonical post URLs are included in the live 64-URL sitemap and returned 200.
- This does not establish byte-for-byte parity with the old source: a historical export must be compared before claiming a complete migration audit.
- The frontend reads **REST**, with Yoast metadata in `yoast_head_json`; WPGraphQL is not its active transport.
- Image fallback in `web/lib/content/wordpress.ts`: Yoast og:image → embedded featured media → first inline image. An absent Yoast image is not automatically a missing frontend image.

## Active redirects

**Runtime source: `web/proxy.ts` + `web/lib/redirect-map.json` (29 exact entries).** All 29 source URLs were checked and returned **308** to the expected current route. The proxy additionally handles old `/en` and `/de` prefixes, AZ ASCII folding and archive paths.

The original `migration/301-redirects.json` and `web/lib/redirects-301.json` each contain historical 23-entry artifacts. Their names do not describe the current runtime status code. Do not wire them into `next.config.ts` or create a second redirect system.

The observed legacy `/de/hekimler-ucun/aorta-size/` first loses its trailing slash, then redirects to `/hekimler-ucun/aorta-size`. Consider consolidating this chain after checking existing URL compatibility. No redirect change was made in this review.

For new slug changes, preserve category prefixes; check collisions, destination existence, Unicode/percent-encoded source paths, loops and chains. Validate the destination against the live sitemap. Keep intentional English/German article content.

## CMS guard

`wp-headless-guard.php` is the repository implementation of the CMS-only guard:

- CMS root → WordPress login (observed).
- CMS frontend article → corresponding main-site path with 301 (observed sample).
- CMS `robots.txt` → Disallow all with noindex/nofollow/noarchive header (observed).
- REST posts endpoint → 200 JSON with noindex header (observed).
- GraphQL exception exists in the plugin; deployed GraphQL behavior was not tested and is not required by the current REST adapter.

These controls discourage CMS indexation; they do not prove Google has removed every historical CMS URL. Use URL Inspection for that claim.

## REST writes and automation

Plesk's historical Authorization-header issue is handled by `wp-rest-auth-fix.php`, using `X-WP-Auth: Basic …` over HTTPS. Historical write verification was on 2026-07-26; this review performed no remote writes.

Existing migration/content scripts can mutate the CMS. Inspect their targets, environment loading and publishing defaults before use. Credentials are outside committed source; never print them. Do not repeat an import without reconciling destination IDs and taking an export.

`wp-revalidate-hook.php` **already exists** and sends a nonblocking notification on post publish/edit/unpublish transitions. Its secret placeholder must be configured on the server. The receiver `web/app/api/revalidate/route.ts` exists. Plugin deployment, matching secrets and successful end-to-end delivery remain unverified; do not describe the sender as unwritten.

## Further migration verification

1. Compare a historical WXR/export with current content if full source parity is required.
2. Check all referenced media, alt text, metadata and internal links; the HTTP page pass alone does not prove media/content quality.
3. Replace hardcoded category IDs with slug-based discovery if reinstall resilience is needed.
4. Add pagination before published post count exceeds the adapter's `per_page=100` limit.
5. Retire old installations only after explicit authorization, verified parity and a usable backup.

The original 2026-07-17 owner decisions remain: clean CMS, only posts and used media, no Elementor/theme bloat, ASCII slugs, preserved category paths.
