---
name: kardio-supabase-booking
description: Implement or debug kardio.az Supabase/PostgreSQL booking logic, RLS, slot contention, patient retention and cleanup migrations. Use for booking data behavior; video transport and SEO are separate workflows.
---

# Kardio.az booking data

Resolve paths from the repository root. Inspect all `web/supabase/migrations/*.sql` in order, `web/lib/booking/service.ts`, `types.ts`, `validate.ts`, `config.ts`, `web/lib/supabase/admin.ts` and affected API routes. Read `PROJECT-PLAN.md` section 14 for decisions, but establish current behavior from code and the target schema.

## Preserve these boundaries

- Single doctor; prevent overlapping slots and more than one active appointment per slot at database level.
- UTC timestamps; display in `Asia/Baku`. Read slot/hold durations from configuration (historically 30/15 minutes).
- Public booking: open → held with pending appointment → booked after email confirmation; expired holds release the slot. Cancellation and completion must not revive a newer reservation.
- Patients use emailed tokens. The current build does not use Supabase Auth for patients; do not introduce `auth.uid()` policies that assume patient accounts exist.
- Public access is limited to available slot data. Appointment, patient and stats access goes through authorized server routes. A service-role key bypasses RLS, so route authorization remains essential.
- Retain patient name, normalized mobile, lowercase email and visit counters/history until deletion is requested. Do not restore the obsolete no-storage/fingerprint design. Store no clinical notes, recordings, chat logs or transferred files.

## Implement changes

Create a forward migration for existing databases; do not rewrite already-applied migrations as the sole upgrade path. Inspect constraints, table grants, policies, function ownership and EXECUTE privileges, including PUBLIC defaults. For SECURITY DEFINER functions use an intentional search path, schema-qualified objects and least necessary access.

Protect state transitions with transactions/RPC or conditional updates whose affected rows are checked. Reconcile failure after reserving a slot and before creating the appointment; avoid rollback that frees another request's booking. Confirmation/cancellation retries must not double-count visits or produce duplicate active appointments. Check email-normalization and patient upsert behavior before changing directory keys.

Keep existing contact correction/deletion and admin export behavior intact. Preserve CSV formula-injection defenses and Unicode support. Do not export real patient records for tests. Model the completed-appointment purge separately from the persistent patient directory; check the SQL's actual grace period rather than assuming immediate deletion.

## Verification

Use local Supabase or an explicitly designated test database with synthetic patients. Never reset or seed a shared/production database incidentally. Verify relevant cases: two simultaneous holds yield one winner; expired hold versus confirmation; repeated confirmation/cancel; non-overlap constraints; anon/authenticated denial on private tables and privileged RPCs; authorized admin operations; cleanup preserves patient directory and stats.

Inspect whether the scheduler actually runs on the hosting environment. `web/lib/cron.ts` currently schedules RPCs in-process; Passenger idle shutdown can interrupt it. Coordinate scheduler changes with `kardio-plesk-deploy` when available.

Report migrations, invariants tested, actual results and unapplied remote work. If no local database is available, prepare SQL and code, report verification limits and do not claim runtime/RLS tests passed.
