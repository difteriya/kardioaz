# Plesk deployment — kardio.az

> Updated 2026-10-20. This is an **existing live deployment**, not an unstarted cut-over. Evidence and ordered backlog: [PROJECT-STATUS.md](./PROJECT-STATUS.md).

## Current topology

| Component | Implementation / location |
|---|---|
| Public site | Next.js standalone on Plesk Node.js / Passenger, `kardio.az` |
| CMS | WordPress PHP/MySQL on `cms.kardio.az`, consumed through REST |
| Booking/admin/video UI | Routes inside the same `web/` app |
| App database | Supabase; production region/schema/grants not inspected |
| Video | LiveKit; production provider configuration and real media session not inspected |
| DNS | Cloudflare authoritative nameservers beth/carlos |

Apex and CMS resolve to `185.129.1.250`. HTTP apex and HTTPS www each return **301** to `https://kardio.az/`; www resolves through Cloudflare. The old no-www/Hostinger-DNS instructions are obsolete. Do not replace working DNS as a routine deployment step.

## Release preparation

Use the existing `web/` application and lockfile. Package versions at review: Next.js 16.2.10, React 19.2.4. Node 22 is the documented server target; installed server runtime was not re-inspected.

```bash
cd web
npm ci
npm run lint
npm run build
```

Review result: build, TypeScript and postbuild **passed** with network access to Google Fonts/CMS; lint **failed: 10 errors, 6 warnings**. A sandboxed build initially failed on font downloads, not TypeScript. Fix lint before treating the release as fully verified. No dedicated test script currently exists.

`output: "standalone"` produces `.next/standalone/server.js`. The existing `postbuild` script `scripts/copy-standalone.mjs` already copies `.next/static`, `public` and `.env.local` beside it. No extra manual copy script is needed.

**Standalone output contains secrets when .env.local is present.** Do not commit it, serve it as public content or upload it as an unrestricted artifact. Keep previous release/configuration available for rollback.

## Plesk settings and configuration

Startup file: `server.js`; production mode; application root: the standalone directory. Verify the actual existing Plesk settings before modifying them. Rebuild, then restart the correct app for an authorized release.

Required variable names depend on enabled features:

- `NEXT_PUBLIC_APP_URL`, `WORDPRESS_API_URL` (CMS REST base).
- `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
- `NEXT_PUBLIC_LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `DOCTOR_EMAIL`.
- `REVALIDATE_SECRET`; current admin code also uses `ADMIN_PASSWORD`.

`STATS_SALT` is obsolete: current runtime does not use it and migration 0003 dropped patient fingerprints. Do not reintroduce it as a launch prerequisite.

NEXT_PUBLIC values require a rebuild; server-only changes require the appropriate app restart. Preserve existing server secrets; never put their values in release notes. A stronger ADMIN_PASSWORD alone does not replace proper account/session handling: the current cookie stores the shared secret and lacks a Secure flag.

## Database and scheduler

Migrations `web/supabase/migrations/0001…0005` exist. Verify applied production versions before a forward migration; do not reset or seed production with `demo-data.sql`.

Current cleanup runs **in-process** from `instrumentation.ts` → `lib/cron.ts`, every five minutes. There are no `/api/cron/*` routes in the repository. Passenger idle shutdown makes this unsuitable as the sole reliable cleanup mechanism.

Implement and verify Plesk Scheduled Tasks or a database scheduler, with narrowly scoped authenticated execution and monitoring. Check Supabase RPC error values, not only thrown exceptions. Avoid double scheduling. Completed rows become eligible for purge after one hour; cancelled/no-show retention is not implemented.

## Email and cache invalidation

Leaving SMTP unset is no longer a deployment recommendation for real bookings. The current helper catches send failures and may report booking success without delivering the confirmation link. Verify TLS/provider settings, sender authentication and a designated test inbox before relying on email opt-in.

The Next.js revalidation receiver and WordPress sender source (`migration/wp-revalidate-hook.php`) both exist. Confirm the plugin is installed, its secret configured and delivery works. This review did not trigger a publish or purge. REST fetch ISR remains a fallback; individual post route configuration also affects refresh timing.

## Smoke checks and rollback

For an authorized release verify homepage/title, representative categories/posts, static assets, images, canonical/schema, sitemap/robots, exact and language-prefix redirects, booking availability and authenticated administration. Use synthetic designated test data for full booking/email/video checks.

The 2026-10-20 read-only review found 64/64 sitemap URLs returning 200, 29/29 exact legacy mappings returning 308, and the public availability API returning 200. This is not proof of SMTP, cleanup, private-table permissions or a successful video consultation.

If critical checks fail, restore the known-good app release when compatible with the database. Do not automatically reverse database migrations or DNS without evaluating impact. Record deployed Git revision/build identity for future comparisons; the current live revision is unknown.

## Consultation release blockers

See PROJECT-STATUS P0: participant ownership, admin sessions, privileged RPC grants, booking transition races, reliable cleanup, mail delivery and legal review. All six public legal pages still show a draft notice. The public frontend being live does not establish consultation production readiness.
