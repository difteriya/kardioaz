---
name: seo-post-optimizer
description: Optimize one kardio.az article or page, or prepare a topic brief, with Azerbaijani keyword variants, Yoast metadata, internal links, schema and medical credibility checks. Use for per-post SEO requests, not a whole-site audit.
---

# Kardio.az SEO post optimizer

Adapted from `.claude/skills/seo-post-optimizer/SKILL.md` for Codex. Resolve repository paths from the project root; this skill is in `.agents/skills/seo-post-optimizer`.

## Inputs and evidence

Accept pasted copy, a local draft, a public page or a WordPress REST URL. Read the supplied content with available file, web or connected tools; do not assume Claude-specific WebFetch exists. If only a topic is supplied, produce a brief and outline. If access fails, identify what was unavailable and work from supplied material without inventing an audit.

Read `CLAUDE.md` for context. For implementation inspect `web/lib/content/wordpress.ts`, `web/lib/site.ts`, `web/lib/schema.ts` and the relevant page template. Prefer current code and dated decisions over stale planning status. Use GSC tools only when exposed and accessible; `GSC-MCP.md` documents a setup, not proof of a connected session.

## Language and search intent

- Default to natural Azerbaijani. Preserve intentionally English/German posts in their own language; do not add translated duplicates or hreflang automatically.
- List proper and ASCII variants: `ə→e, ü→u, ç→c, ş→s, ğ→g, ö→o, ı→i, İ→i`. Include `Kənan Əhmədov / Kenan Ehmedov` where relevant.
- Keep visible copy correctly spelled. Do not distort headings or descriptive alt text to insert ASCII keywords. Treat variant demand as a research question, using GSC evidence where available rather than asserting how Google matches letters.
- Select a primary intent and keyword, then useful secondary terms. Distinguish measured search data from hypotheses; never invent volume or rankings.
- Use ASCII slugs for new content. For live URLs, show the existing URL, proposed target and redirect requirement; preserve category prefixes. Do not change a live slug from an optimization-only request.

## Medical review

Check named author and verified credentials, sources, review date, limitations and the medical disclaimer. Never invent doctor approval, credentials, references or review dates. For medical claims, verify current authoritative guidelines using official societies, journals or health authorities and link the supporting source. Mark unresolved claims for doctor review; do not convert a draft into approved clinical advice. For substantial medical revisions use the companion `kardio-medical-editorial` skill when available.

## Deliverable

Provide the parts relevant to the request:

1. Primary and secondary keywords, proper/ASCII pairs, search intent and evidence.
2. Title tag and meta description. Use roughly 60/155 characters as editorial targets, not guaranteed Google display limits; report lengths when useful.
3. Existing/proposed slug and canonical; migration implications if changed.
4. H1/H2/H3 improvements and concise body edits, avoiding forced keyword repetition.
5. Verified internal link targets with descriptive anchors. Label unverified suggestions.
6. Image-specific descriptive alt text; decorative images receive empty alt.
7. JSON-LD proposal consistent with visible content and existing schema IDs: MedicalWebPage, author/Physician and breadcrumbs as applicable. FAQ markup only for visible questions and answers; do not promise rich results.
8. Credibility gaps, medical review needs and a prioritized change list.

## Applying changes

Follow the user's requested mode: advice, local draft, code change or authorized CMS update. For CMS changes inspect `migration/optimize-post.mjs`, `migration/publish-post.mjs` and `migration/README.md` before use; scripts can write remotely. Use the configured CMS host, not a hardcoded guess. The Plesk setup may require `X-WP-Auth`; never print credentials. Snapshot targeted fields and update only the requested post/fields. Read back saved data and verify rendered metadata/cache refresh when authorized. Distinguish saved draft, published content and deployed frontend.

Do not insert JSON-LD twice through both Yoast and Next.js. Report actual changes and checks, with missing access or medical approval stated plainly.
