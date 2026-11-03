---
name: kardio-livekit-consultation
description: Implement or troubleshoot kardio.az LiveKit consultation rooms, server-minted tokens, join windows and session-only sharing. Use for video consultation behavior, not unrelated booking or CMS changes.
---

# Kardio.az LiveKit consultation

Resolve paths from the repository root. Read `web/lib/video.ts`, `web/lib/booking/join-window.ts`, `web/app/api/consultation/[id]/token/route.ts` and the components/pages under the consultation route. Locate current LiveKit client components and byte-stream file handling with a repository search.

## Product constraints

LiveKit is the chosen provider; Daily/Jitsi references in older drafts are stale. Keep video, chat, screen sharing and file transfers inside the site's consultation page. Do not enable recording, persist session content or add clinical records. Self-hosting is a future option, not evidence that the current service is self-hosted or that cross-border processing is absent.

## Access and tokens

The server must enforce a booked appointment, intended participant authorization and the configured join window. Inspect the actual proof of patient identity: an appointment UUID or unguessable room name is not by itself proof of ownership. Existing code may lack this check; identify the gap rather than describing intended policy as implemented. Apply only the fix within the requested scope.

Use shared join-window logic for server and UI; the countdown does not authorize entry. Historically entry opens 5 minutes before a 30-minute slot and closes 30 minutes after its end, inclusive at exact boundaries as implemented. Read current constants before editing. Apply the window to doctor and patient unless the user requests a deliberate change.

Mint room-scoped, expiring JWTs only on the server. Keep API secrets server-only; avoid logging JWTs or emailed access tokens. Doctor authorization must come from the existing verified admin mechanism, never a request-supplied role. Inspect current SDK grants and TTL; do not assume moderator or waiting-room behavior. Recheck appointment state at token mint. Token issuance expiry and disconnecting already connected participants are separate concerns; establish required end-of-consultation behavior explicitly in the implementation.

## Session behavior

Use distinct participant identities to avoid tab collisions while preserving intended participant limits. Handle permission denial, missing devices, configuration failure, disconnect/reconnect and expired access with clear Azerbaijani UI. Clean up listeners, tracks and room connections on exit. Inspect SDK version and official documentation when changing SDK-specific APIs.

File sharing stays in-session through the existing stream mechanism; do not add database/object-storage uploads by default. Validate size/type limits, render names safely and release object URLs. Do not promise end-to-end encryption or peer-to-peer routing without verifying the configured transport and encryption.

## Verification and reporting

Use a local/test appointment and two isolated browser sessions. Check early/open/expired boundaries, unauthorized identity, cancelled/completed appointment, wrong room grant, doctor access, device denial, reconnect and file transfer. Mock tokens for local UI tests when real infrastructure is unavailable, and distinguish mocks from a real two-party media check. Never test by joining a real patient's room.

Return changed behavior, checks performed, configuration still needed and any access-control limitation found. Do not call successful token mint a successful video call.
