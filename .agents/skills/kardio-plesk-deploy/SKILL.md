---
name: kardio-plesk-deploy
description: Prepare, verify or perform an authorized kardio.az Next.js deployment on Plesk/Passenger, including standalone assets, scheduled jobs, CMS revalidation and rollback. Use for this hosting environment, not generic hosting migrations.
---

# Kardio.az Plesk deployment

Resolve paths from the repository root. Read `PLESK-DEPLOY.md`, `web/package.json`, `web/next.config.ts`, `web/scripts/copy-standalone.mjs`, `web/instrumentation.ts` if present and `web/lib/cron.ts`. Distinguish historical instructions from current hosting state. Do not assume the live build equals the local branch.

## Prepare a reviewable release

Identify the revision, existing changes, target application root, supported Node runtime and installed lockfile. Use the package scripts and lockfile already present. Run relevant checks and a production build from `web/`; this repository has lint/build scripts, so do not invent a passing test command.

The target is Plesk Node.js/Passenger with Next.js standalone output and `server.js` startup. Verify the build output includes `.next/static` and `public`. The postbuild script also copies `.env.local`; treat that output as secret-bearing and never commit or publish it as an unrestricted artifact. Preserve server configuration and secrets; record required variable names, not values. NEXT_PUBLIC values are embedded at build time, so changing them requires rebuilding.

Prepare release and rollback instructions before touching live state. A request for preparation is not deployment authorization. If deployment is authorized, proceed within that scope without asking again. Database migrations, DNS cut-over and source-site retirement are distinct operations and must be covered by the user's request.

## Environment checks

- Confirm WordPress API origin and content/image availability without dumping environment files.
- Verify database migrations required by this release; avoid destructive resets and demo-data seeding.
- Check production SMTP and LiveKit configuration by presence and behavior, not by displaying secrets.
- Verify admin authentication readiness; a stronger shared password is not equivalent to per-user production authentication.
- Verify legal review status for launching consultation services; do not mark draft policies approved.

Plesk/Passenger may stop idle processes. In-process node-cron alone is not a reliable scheduler. If requested, expose narrowly scoped, authenticated cleanup endpoints and configure Plesk Scheduled Tasks or a verified database scheduler. Check RPC error values as well as thrown errors; prevent unintended double scheduling and test retries. Never expose general SQL execution through a cron endpoint.

Inspect both WordPress sender and Next.js receiver for cache invalidation. Verify the receiver's secret check and the sender's actual delivery; an existing receiver does not mean publish automation is connected.

## Deploy, verify and recover

When authorized, preserve the previous working release/configuration, deploy the prepared build and restart the correct application. Check homepage, representative post/category, static assets, images, metadata/canonical, sitemap/robots, legacy redirect and relevant booking endpoints. Use synthetic data for booking tests and avoid real patient exports.

Check background jobs independently of page traffic. Observe relevant logs with token/PII redaction. For DNS work, discover the active authoritative provider; documentation contains both Hostinger history and a later Cloudflare note. Change only requested records, including www only if in scope.

If startup or critical smoke checks fail, stop promotion and restore the known-good app release when safe. Database compatibility may prevent a simple rollback: explain the constraint instead of blindly reverting schema. Report revision, target, checks, rollback status and unresolved steps; a local build is not live deployment evidence.
