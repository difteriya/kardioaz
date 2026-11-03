---
name: kardio-transactional-email
description: Implement or diagnose kardio.az booking confirmation and cancellation emails, SMTP delivery and notification retries. Use for transactional booking mail, not newsletters, marketing or unsolicited patient messages.
---

# Kardio.az transactional email

Resolve paths from the repository root. Read `web/lib/email.ts`, notification call sites in `web/lib/booking/service.ts`, booking confirmation/cancellation routes and `web/lib/booking/config.ts`. Check `web/supabase/config.toml` for the actual local mail capture ports rather than trusting old Mailpit/Inbucket labels.

## Current behavior to inspect

Nodemailer handles email; SMTP_* variables select the provider, DOCTOR_EMAIL selects doctor copies, and NEXT_PUBLIC_APP_URL builds links. Missing configuration falls back to local SMTP. The current send helper catches failures, so an HTTP success or booked record does not prove a message was delivered. Do not claim reminders or rescheduling notifications exist merely because the plan mentions them.

## Message and workflow rules

- Keep patient-facing copy in Azerbaijani, with appointment times formatted through the shared Asia/Baku helper.
- Preserve the pending hold and emailed confirmation flow; do not book automatically to hide a delivery failure.
- Build confirmation/cancellation links from the trusted configured origin and existing token contract. Do not log full tokenized URLs or expose tokens in analytics.
- Escape interpolated patient-controlled text and attributes. Keep health details and consultation content out of mail; include only necessary appointment information.
- Check provider TLS settings against its actual port/protocol. Configure SPF/DKIM/DMARC based on the selected provider's official guidance and current DNS; do not invent records or overwrite unrelated mail settings.
- Authenticate the sender domain and distinguish a successful SMTP handoff from inbox delivery, bounce and spam placement.

When implementing retries, persist a minimal delivery state or outbox keyed by booking and message type so confirmation/cancellation retries do not spam recipients. Reconcile ambiguous SMTP outcomes; use bounded retry/backoff and avoid retrying permanent failures. Keep the hold-expiry period and token validity in mind when retrying confirmation mail. Do not include patient records or mail bodies in error logs.

Editing templates or configuring SMTP does not authorize contacting real patients. Use local mail capture or an explicitly approved test recipient. If real messages are already authorized, send only the intended message and avoid duplicate delivery on retries.

## Verification

Exercise confirmation request, booked notification and cancellation to patient/doctor as relevant. Verify Unicode, time zone, configured production origin, token expiry/reuse, escaped values and provider failure. Check resulting database state as well as captured mail. For deliverability work, verify the actual provider response and authorized test inbox; do not mark delivery proven from a swallowed exception.

Report which notifications exist, what changed, capture/handoff/inbox evidence and configuration still missing. Keep any secrets and real recipient details out of reusable artifacts.
