# kardio.az — Project Context

> Verified **2026-10-20**. See [PROJECT-STATUS.md](./PROJECT-STATUS.md) for evidence and the ordered backlog; [PROJECT-PLAN.md](./PROJECT-PLAN.md) for the product specification.

## Product and implementation

Dr. Kənan Əhmədov's cardiology site, rebuilt from WordPress/Elementor. SEO is the primary objective. The public Next.js frontend and headless CMS are **already live**.

- **Frontend:** Next.js 16.2.10 App Router, React 19.2.4, standalone output in `web/`.
- **Content:** WordPress REST + Yoast `yoast_head_json`. WPGraphQL/ACF were planned but do not drive the current frontend; core pages are maintained in TSX/TS.
- **Hosting:** Plesk VPS / Passenger, not the initial Hostinger plan. DNS is at Cloudflare; apex and CMS resolve to `185.129.1.250`. `www` now redirects to the apex.
- **App data:** Supabase/Postgres. The live availability API responds, but deployed schema, region, grants and scheduler configuration were not inspected.
- **Consultation:** LiveKit in the same `web/` app, at `/randevu`, `/konsultasiya/[id]` and `/admin`. A separate booking subdomain is not a current requirement. `video-consult-mvp/` remains a starter scaffold.
- **Language:** Azerbaijani UI. Intentional English/German posts stay in their original language.

## Verified live state

- Homepage 200 with the current SEO title **Bakıda kardioloq — Dr. Kənan Əhmədov | ürək həkimi**, Next.js assets and Physician/MedicalOrganization JSON-LD. Exact deployed Git revision is unknown; do not assume it is older than `main`.
- CMS has **49 published posts**. Canonical categories: blog 26, hekimler-ucun 17, xestelikler 6. WordPress reports 8 memberships in xestelikler because two posts have multiple categories; an empty uncategorized category also exists.
- Sitemap has **64 URLs**; all returned 200 with canonical tags. All 49 CMS post URLs appear in it. This is current coverage, not proof of Google indexation or old-source parity.
- `web/proxy.ts` consumes **29** entries in `web/lib/redirect-map.json`. All 29 tested sources return **308**, not 301. The historical 23-entry files are not the runtime source. Language-prefix fallback works; trailing slash removal can add a hop.
- CMS root redirects to login, CMS robots disallows all, and REST remains readable with noindex headers.
- GSC access works for **sc-domain:kardio.az**. The submitted sitemap list contains seven legacy entries, not the current `/sitemap.xml`. An owner CSV export is not a prerequisite.
- `/randevu` and `/api/availability` return 200; the latter returned **18 future open slots** at review time. No real booking, email, patient export or video call was triggered.
- Production build passed, including TypeScript and postbuild. Lint failed with **10 errors / 6 warnings**. Details and limits: PROJECT-STATUS.

## Product invariants

- Research proper/ASCII keyword pairs (`ürək / urek`, `Kənan Əhmədov / Kenan Ehmedov`). Keep visible Azerbaijani natural and verify demand from queries. New slugs are ASCII; preserve category prefixes and redirect old URLs before changing live slugs.
- The app does not persist clinical notes, recordings, chat logs or transferred files. It **does retain name, mobile, email, visit count and first/last visit dates** until deletion is requested. Do not restore the obsolete no-storage/fingerprint model.
- Completed appointments are eligible for deletion **one hour after completion**, only if cleanup runs. Cancelled/no-show rows have no current purge rule. Consent version is stored; no dedicated acceptance timestamp exists.
- Identifiable patient photos require applicable written consent. Selected site photos exclude identifiable patients from source folders B/D.
- Medical drafts need doctor review; legal drafts need qualified review. Live legal pages also display a draft notice and use separate text in `web/lib/legal.ts`.

## Remaining work — owner order (2026-10-20)

**Consultation work is deferred by the owner.** Preserve the P0 findings in PROJECT-STATUS for later; do not resume those fixes while working on SEO.

1. **Stage 3:** content-based Yoast review completed on 2026-10-20 for all 49 published posts: 31 metadata triples updated and read back; 18 retained. Only SEO title, meta description and focus keyword changed; article copy, URLs and status preserved. See [the per-post report](./content-drafts/yoast-review-2026-10-20.md). Content fixes remain: first doctor review of rebreathing advice (6680), potassium units (6688) and chest-pain timing (6797), then the other medical/source/structure/internal-link issues in the report. Do not infer clinical approval from a WordPress modified timestamp.
2. **Stage 3:** current-sitemap submission/indexation checks, GSC keyword/content-gap map, then lint/relevant quality checks. On 2026-10-21, after the owner explicitly confirmed doctor review, posts 6182 (high blood pressure overview) and 6706 (lifestyle management) received full title/body/excerpt/Yoast updates with sources and mutual links. Both CMS read-backs and live metadata/body-link/schema checks passed; URLs/status/categories/images were preserved. See [the publication record](./content-drafts/hypertension-review-2026-10-21.html). Google recrawl/ranking effects remain unmeasured.
3. **Stage 4, after stage 3:** GBP/local data, consent-aware analytics, WordPress webhook verification and technical performance/data-adapter improvements.
4. **Deferred:** consultation ownership/admin sessions, booking/RPC integrity, cleanup, transactional mail and consultation legal review. These are unresolved, not waived.
5. **Later:** reminders, dedicated rescheduling, optional automation, payments/WhatsApp/self-hosting when requested.

Acceptance criteria and evidence: [PROJECT-STATUS.md](./PROJECT-STATUS.md).

## Skills and assets

- Codex skills: `.agents/skills/` — SEO optimizer plus WordPress migration, Supabase booking, LiveKit, Plesk, transactional email and medical editorial workflows.
- Original Claude skill: `.claude/skills/seo-post-optimizer/`.
- Google Drive media was received in July; selected images live in `web/public/images/`; source manifest `web/.drive-manifest.json`.
- Contact source: `web/lib/site.ts` → `CONTACT`. Address: Parlament prospekti 76, Bakı AZ1006; phone +994 10 382 29 99. Map URL remains an address search; exact schema coordinates are absent.
- `STATS_SALT` is not referenced by current runtime code; migration 0003 removed the fingerprint table.
- Old demo-data counts are historical, not current verification. Do not clear data without authorization.
