---
name: kardio-medical-editorial
description: Draft or review kardio.az cardiology content with claim-to-source checks, Azerbaijani terminology and a doctor-review handoff. Use for medical article accuracy and editorial review, not individual diagnosis or automatic publication.
---

# Kardio.az medical editorial

Resolve paths from the repository root. Read the supplied article/draft, relevant author information in `web/lib/site.ts`, and applicable disclaimer text. `content-drafts/urek-catismazligi.md` is an example draft, not a verified template or current guideline. Use `legal/00-README.md` only when publication/consent questions arise; legal drafts are not approved legal advice.

## Establish audience and scope

Separate patient education from clinician-facing material under `/hekimler-ucun/`. Default to accurate, plain Azerbaijani; preserve intentionally English/German articles in their own language. Explain technical terms for patients. Do not invent the doctor's experience, procedures, credentials, personal voice claims or endorsements.

## Review claims against evidence

Identify claims that affect diagnosis, urgency, prognosis, medicines, thresholds or treatment choices. Search current primary authoritative sources, such as the relevant cardiology society guideline, official update, original study or health authority. Open and read the supporting material; record publication/update dates and distinguish recommendations from study findings. Verify whether newer guidance supersedes the draft's references. Never use a search snippet as clinical verification or fabricate a citation/DOI.

For each material correction, provide the original claim, proposed wording, supporting source link and an explanation of any uncertainty. Separate functional classes from disease stages, association from causation, population advice from individual indications and benefits from contraindications. Do not add patient-specific doses or treatment plans to a general article incidentally.

When source access is unavailable, mark affected claims unverified and preserve draft status. A language-only edit need not become a complete literature review; do not introduce new medical claims while polishing wording.

## Editorial output

Produce a readable draft or focused edits, source links, unresolved clinical questions and a clear review state. Use author, reviewer, review date and next review fields only when established. Never substitute the generation date for a doctor's review date. Keep treatment decisions individualized and preserve an appropriate medical disclaimer; verify local emergency contact information before adding or changing it.

Coordinate SEO packaging with `seo-post-optimizer` when relevant, keeping keywords subordinate to clarity and clinical accuracy. Recommend visible source citations and accurate metadata/schema without inventing medical approval. Do not imply a schema type guarantees credibility or ranking.

## Publication handoff

Keep substantial clinical drafts marked as needing doctor review until approval is evidenced. A drafting/review request does not authorize CMS publication. If publication is requested, prepare the exact copy and verify required review before the external write; preserve any authorization already given. Do not publish identifiable patient photos or case details without documented applicable consent. New legal conclusions require current authoritative legal sources or a qualified reviewer, not extrapolation from these drafts.

Report what was verified, corrected and left for the doctor. Distinguish editorial readiness, clinical approval and actual publication.
