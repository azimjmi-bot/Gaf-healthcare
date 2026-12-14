# Plan: publish 16 improved Arabic doctor overlays to production R2

Status: plan only. Nothing in this document has been run against production.
Writing to production R2 needs separate, explicit owner approval.

## Why a merge, not a copy

`content/ar/catalog-cms.json` in production R2 (`gaf-content-production`) is
**not** a subset of the copy in Git. Snapshot taken 2026-12-14 with the
read-only audit token:

| Section | In R2 only | In Git (main) only | Same key, different value |
| --- | --- | --- | --- |
| `doctorOverrides` | 202 | 0 | 16 |
| `hospitalOverrides` | 7 | 0 | 0 |
| `treatmentOverrides` | 0 | 0 | 0 |

R2's object was last written 2026-11-22 (etag `c2d669781bc4cf1aa2314e3706699d75`,
9,327,587 bytes, sha256 `9e94fb6ad6e483b2ad78612581e970336e3c5d7fcfd48aba52fb6d2ab43e80e2`).
The 202 doctor and 7 hospital overlays are the Pune catalogue, which exists in
R2 and on the release branch but not on `main`. Uploading Git's file as it is
would delete them. The update must therefore start from the live R2 object and
replace only the 16 entries.

## The 16 doctors

The owner decision treats Git's versions as the improved ones. R2's older value
differs in these ways (2 clear defects, the rest are wording changes that the
owner has already judged):

| Doctor slug | Fields that differ | What R2 has instead |
| --- | --- | --- |
| `dr-abhilash-bhaskaran` | `imageAlt` | city inserted into the alt text |
| `dr-adhishwar-sharma` | `proceduresExpertise` | **empty list** (Git: `["الجراحة التجميلية"]`) |
| `dr-anisha-maydeo` | `bio`, `imageAlt` | city added; alt text repeats "مومباي" twice |
| `dr-banka-sreevidya` | `bio`, `imageAlt` | city inserted |
| `dr-chirag-desai` | `bio`, `imageAlt` | city inserted |
| `dr-dakshayani-d` | `bio`, `imageAlt` | city inserted |
| `dr-hima-deepthi-v` | `bio`, `imageAlt` | city inserted |
| `dr-jasmin-rath` | `bio`, `imageAlt` | city inserted |
| `dr-mahesh-koregol` | `bio` | appended sentence names **Pune**; his hospital is Nova IVF, Delhi NCR |
| `dr-mohit-jain-1` | `bio`, `imageAlt` | city inserted |
| `dr-padmapriya-vivek` | `bio`, `imageAlt` | city inserted |
| `dr-raghavendra-b-r` | `bio`, `imageAlt` | city inserted |
| `dr-rajani-c` | `bio`, `imageAlt` | city inserted |
| `dr-sameera-reddy-vakati` | `bio`, `imageAlt` | city inserted |
| `dr-shailesh-kokal` | `bio`, `imageAlt` | city inserted |
| `dr-sunitha-ilinani` | `imageAlt` | city inserted, repeated |

Most of these are small. The two that matter are `dr-adhishwar-sharma` (R2 lost
a data field) and `dr-mahesh-koregol` (R2 states the wrong city). Owner review
of those two is recommended before approval.

## Procedure (run only after approval)

Use a new, dated stamp for every step so each action is traceable. Example
below uses `STAMP=ar-overlays-16-20261215` and `SHA=$(git rev-parse --short HEAD)`
of the merge commit.

1. **Preconditions (read-only).** Confirm R2's object still has etag
   `c2d669781bc4cf1aa2314e3706699d75`. If it changed (a CMS save wrote to it),
   stop and re-plan; do not overwrite someone else's edit.
2. **Back up.** Download the live object with the audit token and keep it
   outside both buckets (for example a private GitHub release asset or the
   owner's storage), named `catalog-cms.ar.<etag>.json`, with its sha256 in the
   change record. Do not store backups under a key in the content or static
   buckets: `seed-r2.mjs --remote` aborts on unexpected keys, and the Worker
   treats the content tree as editorial data.
3. **Build the candidate offline.** Take the live object, replace exactly the 16
   `doctorOverrides` entries above with Git's values, change nothing else.
   Serialize as `JSON.stringify(value, null, 2)` plus a trailing newline, which
   is how Git holds the file. Byte identity with R2 is not required; the Worker
   parses it.
4. **Dry-run diff.** Compare parsed JSON of live versus candidate. Required
   result: exactly 16 changed `doctorOverrides` keys, 0 added, 0 removed, every
   other section deep-equal. Attach the diff to the approval request.
5. **Write.** With the production-scoped write token, from a machine that has
   it:
   `npx wrangler r2 object put gaf-content-production/content/ar/catalog-cms.json --file candidate.json --content-type "application/json; charset=utf-8" --remote -c wrangler.production.jsonc`
6. **Stamp.** Rewrite `content/.version.json` so isolates re-hydrate the `ar`
   group within about one second (see `docs/content-storage.md`, section 3.5).
   Change only the `ar` stamp; keep `en` as it is:
   `{"groups":{"en":"07c4130","ar":"<SHA>"},"updatedAt":"<SHA>"}`.
   Do not use `cf:stamp:prod-version` blindly: it writes both groups.
7. **Verify.** Re-download the object and confirm it equals the candidate.
   Fetch the Arabic doctor pages for the 16 slugs and for three Pune doctors
   (R2-only) to confirm the Pune overlays still render.
8. **Roll back if anything is off.** Put the step 2 backup back with the same
   command, restore the previous `.version.json` stamp, re-verify. The backup
   plus the recorded etag make this a two-command action.

## What this plan does not do

- No deploy, Worker rollback, secret, or DNS change.
- No change to the 202 Pune doctor overlays or 7 Pune hospital overlays.
- No bulk copy of Git's catalogue file into R2.

## Follow-up

The Git-side counterpart (adding the 202 and 7 R2-only overlays to
`content/ar/catalog-cms.json` so Git is a superset again) is part of the
Pune catalogue restore, and is what the drift monitor reports as
"other content files that differ from R2" for this file.
