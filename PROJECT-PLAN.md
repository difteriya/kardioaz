# Kardio.az — Custom Rebuild Project Plan

> **Status:** Frontend and CMS are live; consultation readiness and SEO growth remain. See [PROJECT-STATUS.md](./PROJECT-STATUS.md) for verified evidence and priorities.
> **Priority:** SEO-first. Every page and post must be SEO-optimized.
> **Language:** Azerbaijani (az) only.
> **Last updated:** 2026-10-20

---

## 1. Project summary

Rebuild the existing WordPress site **kardio.az** (solo cardiologist Dr. Kənan Əhmədov —
*"Sizin ürək həkiminiz"*) as a **custom Next.js frontend on a headless WordPress backend**,
with a custom design and **SEO as the core objective**. The frontend and CMS are live;
video consultation/booking code is implemented with production-readiness work remaining.

**Primary goal:** analyze the **entire cardiology keyword landscape in Azerbaijani** and
rank the site for all relevant sector keywords — including **both proper-spelling and
ASCII-folded variants** (see §5, Azerbaijani transliteration). SEO is measured by keyword
coverage and ranking, not just clean markup.

---

## 2. Historical pre-migration audit (2026-07)

The following is the **old WordPress/Elementor baseline**, not today's implementation. Current CMS has 49 published posts; current frontend is Next.js.

**Historical stack:**
- Page builder: **Elementor Pro** + **Slider Revolution** + Elementor AI (heavy)
- SEO: **Yoast SEO**
- Cache: LiteSpeed · Security: Wordfence
- Analytics: **Google Site Kit** (GA4 + Search Console connected)
- Newsletter: **Mailchimp (MC4WP)**
- Booking: appointment-form plugin (SBR namespace)

**Content inventory:**
- **38 posts**, **6 pages**, **3 categories**, **524 media files**, 5 comments
- Categories: `blog` (19, patient-facing) · `həkimlər üçün / hekimler-ucun` (17, clinical) · `xəstəliklər / xestelikler` (4)
- Pages: Ana səhifə (Home) · Haqqımda (About) · Xidmətlərimiz (Services) · Bloq · Əlaqə (Contact) · Əlaqə formu (Appointment)

**URL structure (GOOD — preserve):**
- `/blog/{slug}/` · `/hekimler-ucun/{slug}/` · `/xestelikler/{slug}/`

**Notes / opportunities:**
- Some posts are in **English and German** — this is the **client's intentional choice**;
  NOT to be "fixed" or translated. Keep those titles/slugs as-is.
- Auto-generated (unoptimized) meta descriptions → optimize per post.
- Images missing alt text → add (only for used media, see §6).
- **Azerbaijani diacritics in URLs** (ə, ç, ş, ğ) → for NEW/optimized slugs use ASCII-folded
  form; existing slugs preserved unless client approves change (see §5).
- Existing typos in some slugs (e.g. `amilaidoz`) → change ONLY with client approval +
  301 redirect; not assumed.

---

## 3. Target architecture — implemented

```text
CONTENT   → WordPress on cms.kardio.az → REST + Yoast yoast_head_json
FRONTEND  → Next.js App Router in web/ → Plesk Passenger standalone
APP DATA  → Supabase/Postgres: slots, appointments, patients, usage_stats
AUTH      → email confirmation/cancellation tokens; shared admin cookie (P0 replacement)
VIDEO     → LiveKit SDK, embedded in /konsultasiya/[id]
```

WPGraphQL/ACF belonged to the initial design, not the active frontend transport/editor integration. The REST adapter defaults to the obsolete apex API unless WORDPRESS_API_URL is set; align this fallback in a future code change.

### 3.1 Migration state and source protection

CMS and frontend are live. On 2026-10-20 CMS returned 49 published posts and the frontend sitemap included all 49 canonical URLs. Initial inventory was 38 posts; do not use that as today's count. Full historical export parity and all media were not verified. See [migration/README.md](./migration/README.md).

Never delete an old source/backup merely because the frontend works; verify historical content parity and obtain authorization first.

### 3.2 Instant publish and data boundaries

Both receiver (`web/app/api/revalidate/route.ts`) and sender source (`migration/wp-revalidate-hook.php`) exist. The sender targets post publish/edit/unpublish transitions and contains a secret placeholder. Server installation/configuration and successful delivery were not tested. REST fetches use one-hour revalidation; individual post route configuration also affects refresh timing.

App data stays in Supabase. No consultation content is stored by the app. Patient contact data and aggregate visit history persist. Completed appointment cleanup waits one hour and requires a functioning scheduler; cancelled/no-show retention needs a policy and implementation.

---

## 4. Hosting & infrastructure — current

- Next.js standalone runs on Plesk VPS / Passenger; WordPress is at `cms.kardio.az`. The original Hostinger Node hosting plan is superseded.
- DNS is at Cloudflare (beth/carlos nameservers). Apex and CMS resolve to 185.129.1.250; www now works and redirects to the HTTPS apex.
- Booking/admin/video routes are part of the same `web/` app. A separate randevu subdomain is optional future separation, not unfinished setup.
- Supabase is the application database; its production region, applied migrations and grants were not inspected. EU remains the intended region, not verified deployment evidence.
- In-process node-cron exists; Passenger idle behavior requires a reliable independent scheduler before relying on cleanup.
- GSC API access works. GA4 integration is not present in the inspected frontend; old Site Kit analytics does not establish tracking on Next.js.

Operations: [PLESK-DEPLOY.md](./PLESK-DEPLOY.md).

---

## 5. SEO strategy (core priority)

**Technical (Next.js):**
- SSR/SSG → full HTML for crawlers
- Per-page Metadata API: title, meta description, canonical, Open Graph
- **Yoast → Next.js bridge** via REST yoast_head_json (implemented); GraphQL is not the active frontend transport
- Auto-generated sitemap.xml + robots.txt from WP content
- JSON-LD: **`MedicalWebPage`, `Physician`, `MedicalOrganization`, `BreadcrumbList`, `FAQPage`**
- Core Web Vitals goal: image optimization and minimal JS; field/lab measurements remain unverified

**On-page / content:**
- Optimize meta (title/description) per post; add alt text to used images
- Internal linking / topic clusters (interlink `/hekimler-ucun/` posts)
- English/German posts kept as-is (client's choice)

**Sector keyword research (PRIMARY GOAL):**
- Build a **master cardiology keyword map (Azerbaijani)** covering the whole sector —
  symptoms, conditions, treatments, procedures, patient questions.
- Sources: keyword web research + **Google Search Console** real queries (Site Kit already
  connected) + competitor analysis.
- Map keywords → existing content; identify **content gaps** → new post briefs.
- Track ranking/coverage as the core SEO success metric.

**Azerbaijani transliteration / dual-spelling optimization (CRITICAL):**
- Azerbaijani special letters are frequently typed with ASCII substitutes:
  `ə→e, ü→u, ç→c, ş→s, ğ→g, ö→o, ı→i, İ→i`.
- Research both forms against actual GSC query evidence; do not assume Google's equivalence behavior or promise ranking from variant placement.
- **Doctor name:** optimize for `Kənan Əhmədov` AND `Kenan Ehmedov`
  (implemented Physician alternateName; verify visible copy/bylines when changing templates).
- **Keyword map:** every term listed in both proper and ASCII-folded form
  (e.g. `ürək xəstəliyi` + `urek xesteliyi`).
- **Slugs:** ASCII-folded (`urek-xesteliyi`) — matches typing, avoids `%`-encoding.
- **On-page:** visible copy in correct Azerbaijani; ASCII variants seeded naturally in
  relevant copy where natural; alt text describes the image, not a list of keyword variants.
- **On-site search (not implemented):** use diacritic-folding if a search feature is added.

**E-E-A-T (medical YMYL — critical):**
- Prominent Dr. Əhmədov bio + credentials + `Physician` schema
- Source citations, review dates, medical disclaimers

**Ongoing help:** `seo-post-optimizer` skill (installed) + optional automated live SEO help (§8).

---

## 6. Content & URL migration — live, with follow-up checks

Owner decision (2026-07-17): clean CMS, posts and used images only, no Elementor/theme copy, ASCII slugs and preserved category prefixes. That CMS is now live.

- 49 current published posts; all canonical frontend URLs appear in the live sitemap and returned 200.
- Active redirects: `web/proxy.ts` + `web/lib/redirect-map.json`, **29 exact entries returning 308**. Language-prefix and ASCII fallbacks also exist.
- Historical `migration/301-redirects.json` and `web/lib/redirects-301.json` are not current runtime consumers. Do not wire them into next.config.ts as an unfinished launch task.
- Current category IDs are 2/3/4, still hardcoded. Resolve by slug if reinstall resilience is needed.
- Featured image fallback: Yoast og:image → embedded featured media → first inline image.
- Google Drive images were received in July; selected doctor/team/equipment images are in `web/public/images/`.
- Full old-source parity, every referenced media item and actual Google indexation remain separate checks. Do not call an HTTP-only check a complete migration/content audit.
- Current sitemap has not been found in the GSC submitted list; see PROJECT-STATUS P1.

Preserve existing URL compatibility on further edits, snapshot affected content before authorized remote writes, and do not retire source backups without verification.

---

## 7. Design

The custom medical frontend is implemented. Main pages are edited in TSX/TS, contact/photo constants in `web/lib/site.ts`, and articles in WordPress. ACF-based editing was a plan, not an implemented capability. Mobile/accessibility/CWV checks remain work to measure rather than assumed passing results.

---

## 8. SEO assistance

- Per-post optimization: Codex `.agents/skills/seo-post-optimizer/`; original Claude skill remains in `.claude/skills/`.
- Six additional Codex project skills cover CMS migration, booking, LiveKit, Plesk, transactional email and medical editorial review.
- Tier-2 publish→AI suggestions automation is deferred. It is separate from the already-written cache-invalidation webhook.
- Select any provider/model and estimate costs from current requirements when implementation is requested; historical cents-per-post estimates are not a confirmed budget.

---

## 9. Custom features — implementation and limits

Booking, admin/patient directory and LiveKit are written in `web/`; the live public availability API responds. Production readiness is not established: see P0 in PROJECT-STATUS.

The current free, single-doctor MVP includes email confirmation/cancellation, video/chat/screen-share/file transfer and XLSX/CSV admin export. Reminders, dedicated rescheduling, payments and WhatsApp are not built. Newsletter/Mailchimp continuation was an initial intention; no active Next.js integration was found.

---

## 10. Phased roadmap — updated 2026-10-20

| Phase | Current state |
|---|---|
| 0 Setup | Implemented; Next.js frontend, REST CMS adapter and Supabase/LiveKit code exist |
| 0.5 Keyword research | No complete master keyword map/gap deliverable found; GSC access is already available |
| 1 Core pages | Live; code-managed copy, not ACF |
| 2 Blog + SEO engine | Live: categories/articles, metadata/schema, sitemap/robots and redirects |
| 3 Migration & launch | Public frontend + CMS live; 49 current posts covered; historical parity/media and GSC follow-up remain |
| 4 Features | Implemented; public landing/availability live; P0 authorization, data, delivery and legal work remains |
| 5 SEO growth | New content exists (49 versus historical 38 posts); systematic keyword map, baseline and gap-driven prioritization still needed |

Owner sequencing update (2026-10-20): consultation work is deferred. Start stage 3 with content-based Yoast review and content quality (moved from stage 4), sitemap/indexation, keyword mapping and lint. Then stage 4 covers GBP, analytics/webhook and technical quality. Preserve consultation P0 findings for later; see [PROJECT-STATUS.md](./PROJECT-STATUS.md).

---

## 11. Open items — current dependencies

- Yoast content-fit review completed 2026-10-20: all 49 posts read, 31 metadata triples updated and read back, 18 retained. Copy/URLs/status unchanged. [Per-post report and content backlog](./content-drafts/yoast-review-2026-10-20.md): content corrections, medical review, sitemap/indexation and keyword mapping remain active. A separate owner-requested chat handles GSC/competitors/homepage SEO.
- Deferred by owner: consultation authorization, admin session, booking transitions/RPC privileges, cleanup, SMTP and legal review.
- Confirm production Supabase region/applied migrations and scheduler/SMTP/LiveKit configuration without exposing secrets.
- Confirm GBP place URL/coordinates and current verification state with the owner.
- Link changes in legal drafts to the separate runtime copy in `web/lib/legal.ts`.
- Defer payments/WhatsApp, reminders and dedicated rescheduling until core readiness.

### 11.1 SEO growth kickoff

GSC read access was verified on 2026-10-20 for `sc-domain:kardio.az`. An owner CSV export is optional, not a prerequisite. Retrieve a useful historical query/page period and map proper/ASCII search intent to the **49** published articles.

First submit the current sitemap in an authorized follow-up and check representative URLs with URL Inspection. Build keyword/content-gap priorities and a baseline before choosing Tier-2 automation. The current audit did not submit anything or pull the full keyword map.

---

## 12. Risks

- Consultation routes rely on a booked UUID without separate patient proof; room-page props include a cancellation token. This is a P0 code finding, not a live exploit attempt.
- Shared admin password is stored as the cookie value; real session handling and login protections remain.
- Booking state transitions are not one database transaction, and privileged SQL functions need an explicit grants/search_path review.
- Passenger lifecycle can interrupt cleanup; email failures are swallowed; cancellation/no-show retention is unspecified in code.
- Public legal pages remain drafts, and full Markdown policies differ from runtime summaries.
- SEO migration basics work, but HTTP success does not establish indexation, content accuracy, historical parity or CWV.

---

## 13. Security note

- A temporary `claude` admin account + password was shared during planning.
  **Action: change that password / remove the account.** ✅ **Done (2026-07-14).**

---

## 14. Phase 4 — Video Consultation Module (detailed)

> **Scope:** Custom telemedicine feature for a **single** cardiologist (Dr. Kənan Əhmədov).
> **Depends on:** Phases 0–3 complete (Next.js + headless WordPress + Supabase live).
> **Status:** Implemented in web/; live landing/availability verified. SQL migrations and API routes already exist. Production consultation readiness is blocked by PROJECT-STATUS P0 findings.

### 14.1 Overview

A patient-facing video consultation module. Patients authenticate with **email only**, book
into slots the doctor opened in advance, and join a browser-based room (video + chat + file
sharing). **MVP is free, session-based, and stores no medical data.** No multi-doctor or role
system is built.

### 14.2 Locked decisions (MVP)

| Area | Decision |
|---|---|
| **Doctor model** | Single doctor (Dr. Əhmədov). No multi-doctor / role system. |
| **Auth** | No Supabase Auth in the current build. Confirmation/cancellation use emailed tokens; confirmation is repeatable for booked records. Consultation ownership proof and admin session replacement are P0. See §14.7. |
| **Video** | **LiveKit Cloud** — `<VideoConference />` from `@livekit/components-react`, joined with a server-minted AccessToken (2h TTL). Room name derives from the appointment UUID, so it is unguessable. |
| **Consultation room** | Video + chat + screen share + file transfer, embedded in our page. Patient never leaves kardio.az — `consultationUrl()` never emits a provider URL. |
| **Self-hosting** | Optional future LiveKit hosting decision. Actual hosting, logging and all other processors must be verified; self-hosting alone does not establish legal compliance or eliminate every cross-border transfer. |
| **Recording** | **None** (saves storage; also reduces legal/consent burden). |
| **Payments** | **None in MVP.** Payment can be configured later (fields/flow added when decided). |
| **Booking** | Patient self-books; doctor opens 30-min availability slots in advance. |
| **Slot length** | **30 minutes**, 1 slot = 1 consultation (single doctor → no overlap allowed). |
| **Timezone** | **Azerbaijan time (UTC+4, no DST).** Store UTC, display AZT. |
| **Booking confirmation** | Email double opt-in: `pending` → `booked`. |
| **Cancellation** | Patient: unique single-use `cancel_token` link. Doctor: from admin panel. Either side → the other is emailed. |
| **Reschedule** | Cancel + rebook only; no dedicated reschedule endpoint/token. |
| **Notifications** | **Email only in MVP.** WhatsApp deferred (see §14.8). |
| **Data retention** | No consultation content persisted. Patient contact/history remains; completed appointment rows eligible for purge after one hour if cleanup runs. Cancelled/no-show purge is missing. |
| **Hosting** | Same web/ application and domain routes; separate booking subdomain is not currently required. |

### 14.3 Data model (Supabase / Postgres)

SQL is already in web/supabase/migrations/0001…0005; production application of those migrations was not inspected.

- **`availability_slots`** (persistent, non-personal): `start_at`, `end_at` (UTC), `status`
  (`open` / `held` / `booked`). Exclusion constraint prevents overlapping time ranges across all slot statuses.
- **`appointments`** (completed rows eligible for purge after one hour; other terminal retention incomplete): slot ref, patient email,
  `full_name`, `phone`, `status` (`pending` / `booked` / `completed` / `cancelled` /
  `no_show`), `hold_expires_at`, `cancel_token` (unique, single-use), `video_room` ref,
  timestamps.
- **`patients`** (**persistent — owner decision, 2026-07-17**): `email` (unique, lower-cased),
  `full_name`, `phone` (normalised `+994XXXXXXXXX`), `first_seen`, `last_seen`, `visit_count`.
  Name/phone refresh on each visit (`coalesce`, never overwritten with null).
  Exists so a returning patient is recognisable —
  the appointment rows are purged, so this is the durable record of *who* has been seen and
  *how often*. Contains **no medical data**. Service-role only (RLS on, no policies).
  Supersedes the salted-hash `patient_fingerprints` design (migration `0003`).
  - Deletion right: `DELETE /api/admin/patients` erases a person from the directory.
  - Correction right: `PATCH /api/admin/patients` — the doctor can fix/add name + phone
    (same validation as the public form; empty clears). Email is **not** editable: it is the
    key appointments join on, so changing it would orphan the visit history.
  - Export: `GET /api/admin/patients/export` → XLSX by default, CSV with ?format=csv. Admin-only, no-store. CSV uses **UTF-8 BOM without a sep=, line**; use XLSX where locale separators merge CSV columns. Cells starting with `= + - @` are prefixed with `'`
    (**formula-injection guard** — patients type their own details, and an address like
    `=HYPERLINK(...)@mail.com` passes e-mail validation while executing on open).
    ⚠️ Operationally this file is the **entire patient dataset in one download** — treat it
    as such (no forwarding, no cloud drives).
  - ⚠️ Retaining contact data changes the compliance posture — the privacy policy, consent
    and disclaimer texts were updated to disclose it. Flag for the lawyer review (§14.9).
- **No medical notes.** No chat logs, no files, no recordings are stored — consultation
  content is session-only and never touches the database.
- **RLS:** open slots have a public SELECT policy. Private access is intended through server-side service-role routes. Migration 0005 drops the unused auth.uid() policy and patient_user_id column, but does not revoke the authenticated SELECT grant originally created in 0001. No remaining row policy permits private appointment reads. Do not claim absent table grants; inspect deployed privileges, including PUBLIC EXECUTE on SECURITY DEFINER functions, before production sign-off.
- **`usage_stats`** (non-personal): per-day counters (`booked` / `completed` / `cancelled` /
  `no_show`) that survive the purge, powering the admin dashboard.
- **Cleanup jobs:** (a) release `held` slots whose `hold_expires_at` passed → back to `open`;
  (b) purge completed appointment rows older than one hour (patients entry stays). No cancelled/no-show purge exists. Scheduling and RPC results must be verified.

### 14.4 Booking flow (email double opt-in, also prevents double-booking)

```
open  →  held (patient grabs slot; hold_expires_at ≈ 15 min; confirmation email sent)
              ├─ patient confirms via email link  → booked
              └─ 15 min elapses, no confirm       → auto-released back to open
```

The initial open→held update is conditional and the database has an active-booking uniqueness constraint.
This does not make the full multi-query lifecycle transactional: confirmation, cancellation and expiry
races still need atomic transitions and tests (PROJECT-STATUS P0). Expired holds require cleanup to run.

### 14.5 API routes — implemented

**As built** (routes take ids in the JSON body, not the path, except the token route):

| Route | Verb | Notes |
|---|---|---|
| `/api/availability` | GET, POST | list open slots · doctor opens slots (admin) |
| `/api/appointments` | POST | patient holds a slot → confirmation email. Requires name + mobile + email + consent |
| `/api/appointments/confirm` | POST | email opt-in → `held` → `booked`, mints the room |
| `/api/appointments/cancel` | POST | `cancel_token` (patient) or `appointmentId` (doctor) |
| `/api/appointments/complete` | POST | ends the consultation |
| `/api/consultation/[id]/token` | POST | mints the LiveKit join token — **this is the access gate** (appointment `booked` + inside the join window) |
| `/api/admin/login` | POST | shared password → httpOnly cookie (**demo-grade**) |
| `/api/admin/appointments` | GET | all appointments |
| `/api/admin/appointments/accept` | POST | accept a pending booking without the email |
| `/api/admin/appointments/create` | POST | doctor books a phone-in patient directly (lands `booked`) |
| `/api/admin/stats` | GET | aggregate usage counters |
| `/api/admin/patients` | GET, PATCH, DELETE | directory · correct name/phone · erase |
| `/api/admin/patients/export` | GET | `.xlsx` (default) or `?format=csv` |

- Internal cron (`instrumentation.ts` → `lib/cron.ts`, node-cron): hold-expiry release +
  post-consultation purge. **Email reminders are not implemented.**
- **Not built:** `reschedule` (patient cancels + rebooks instead).

### 14.6 Consultation room

- Browser-based **LiveKit** room embedded in our page (`<VideoConference />`); chat + screen
  share built in. Patients never see a provider URL — `consultationUrl()` always points at
  `/konsultasiya/:id` on our own domain.
- **File sharing** over LiveKit byte streams (in-session only; nothing persisted). There is
  **no `/api/consultation/:id/files` endpoint** — an earlier draft of §14.5 named one; the
  transfer uses LiveKit byte streams/SFU and is not persisted by the app. Do not claim a direct peer-to-peer path or end-to-end encryption without verification.
- Current server token gate checks booked status and join window, but **does not verify separate patient ownership proof**. The page also passes cancel_token to its client. Fix this P0 gap before treating access control as complete. No recording is implemented.
- **Join window (`lib/booking/join-window.ts`):** the room opens **5 min before** the slot
  (`JOIN_EARLY_MINUTES`) and closes **30 min after it ends** (`JOIN_GRACE_MINUTES` + the
  30-min slot), so an overrunning or late call is never locked out. Applies to the **doctor
  too** — a stale tab cannot rejoin yesterday's room.
  - Enforced server-side in `POST /api/consultation/:id/token` (403 `early` / `expired`).
    The UI countdown is a courtesy; the token mint is the actual gate.
  - `ConsultationGate` shows a live countdown and flips into the room by itself — no reload.
    The patient can still cancel from that screen.

### 14.7 Auth (email only)

**As built — Supabase Auth was never used.** The flow needs no accounts, so none were added:

- **Patient:** confirmation/cancellation use emailed tokens — `confirm_token` to complete
  the booking, cancel_token to cancel. Confirmation retries return the existing booking rather than consuming a token once. The consultation UUID is currently used without separate ownership proof. patient_user_id is removed by migration 0005; do not describe it as an always-null current column.
- **Doctor:** a shared `ADMIN_PASSWORD` → httpOnly cookie (`lib/admin-auth.ts`).
  ⚠️ **Demo-grade — replace before real consultation use** (one shared secret, no per-user audit trail,
  no rotation). Supabase Auth with an admin role is the intended production path.
- WhatsApp is **not** used for auth. No SMS, no phone OTP (the mobile we now collect is for
  the doctor to reach the patient, *not* an auth factor).

### 14.8 Notifications

- **MVP: email only**, Nodemailer/SMTP templates for confirmation requests, booked notifications and cancellation. Production provider/delivery were not verified. The helper catches errors and notified flags are set before successful delivery. Reschedule and reminder notification flows are not implemented.
- **Deferred — WhatsApp:** provider setup, verification/templates and current pricing must be checked when requested; no live integration exists.

### 14.9 Compliance — review status

The July legal research was preliminary and is not a current legal opinion. Public legal pages are already accessible as drafts. This audit did not revalidate Azerbaijani telemedicine law, legal registration duties, transfer conditions or response deadlines.

Qualified review must cover patient contact retention, health-data processing in transit, actual Supabase/LiveKit/email providers and regions, applicable consent evidence and retention/deletion rules. Data minimization or self-hosting alone does not establish compliance. Align legal/*.md, web/lib/legal.ts and form behavior before approving real consultation use. See PROJECT-STATUS P0.

### 14.10 Open questions

1. Reliable cleanup scheduler and retention rules (P0, not a minor reminder detail).
2. Production participant/admin authorization and booking transaction approach.
3. Confirm SMTP delivery, database region/grants and legal review.
4. Payments/WhatsApp/reminders/reschedule remain deferred. Same-domain routes already exist.

### 14.11 Next step

Consultation implementation is deferred by owner (2026-10-20). When resumed, address the P0 readiness items in PROJECT-STATUS; schema migrations and routes already exist. Current work starts with stage-3 Yoast/content quality.

---

## 15. Legal & compliance documents (drafts)

Draft patient-facing legal content lives in [`legal/`](./legal/) — **Azerbaijani** (site language),
each marked **DRAFT / requires lawyer review** per §14.9. See [legal/00-README.md](./legal/00-README.md)
for the index and the `[DOLDURULMALI: …]` placeholders (legal entity, VÖEN, address, contacts,
effective date) to fill before publishing.

| Document | File | Where it appears |
|---|---|---|
| Informed consent (telemedicine) | [informed-consent-teletibb.md](./legal/informed-consent-teletibb.md) | Booking form (checkbox + full-text link) |
| Medical disclaimer | [tibbi-bildiris-disclaimer.md](./legal/tibbi-bildiris-disclaimer.md) | All medical pages, consultation room |
| Privacy policy (personal data) | [mexfilik-siyaseti.md](./legal/mexfilik-siyaseti.md) | Footer + booking form |
| Terms of use | [istifade-sertleri.md](./legal/istifade-sertleri.md) | Footer + booking form |
| Cookie policy | [kuki-siyaseti.md](./legal/kuki-siyaseti.md) | Footer + cookie banner |
| Booking & cancellation policy | [randevu-legvetme-siyaseti.md](./legal/randevu-legvetme-siyaseti.md) | Booking form |
| Consent checkbox microcopy | [booking-form-checkboxes.md](./legal/booking-form-checkboxes.md) | Booking form UI |

**Build notes:**
- Booking submit stays disabled until the 3 mandatory consent checkboxes are ticked (§14.4 flow).
- Consent version is stored; no dedicated acceptance timestamp or per-checkbox audit record exists. Completed appointments are eligible for purge one hour later; approval evidence/retention must be reconciled with the legal reviewer.
- Footer links: Privacy · Terms · Cookies · Disclaimer. Cookie banner defaults to
  privacy-preserving (non-essential cookies off until accepted).
- **Live legal routes still display a draft notice. Qualified review is unresolved.** Runtime text comes from web/lib/legal.ts, not legal/*.md; update both in a future implementation/review. No legal approval is asserted here.
