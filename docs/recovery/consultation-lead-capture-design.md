# Consultation and lead capture: technical design and secret requirements

Status: design only. Nothing here has been implemented, no secret has been
set, and no Worker, R2 or DNS change has been made. Implementation is
deferred until the owner approves this design and supplies the secrets
through the channels described below.

Source reviewed: PR #65 (`cursor/priority-b-consult-lead-capture-6064`),
`src/lib/consult-store.ts`, `src/app/api/consult/route.ts`,
`src/worker/runtime.ts`, and the production Worker's binding list read with
the read-only audit token (names and types only, never values).

## 1. What exists today

- On `main`, `/api/consult` returns synthetic `VEL-*` references and persists
  nothing. Internal consultation links are rewritten to WhatsApp by
  `LocaleLink` and `MarkdownBody`, so the form is effectively unreachable.
- `/ar/consult` is marked "missing" in locale publication.
- Production Worker `gaf-healthcare-production` bindings (2026-12-14):
  `CLOUDFLARE_PURGE_TOKEN` (secret), `CMS_PASSWORD` (secret), `CONTENT`,
  `STATIC`, `NEXT_INC_CACHE_R2_BUCKET`, `ASSETS`, `WORKER_SELF_REFERENCE`,
  plus plain `GAF_STORAGE` and `NEXT_INC_CACHE_R2_PREFIX`. **None of the
  `CONSULT_*` variables, `RESEND_API_KEY` or `CMS_SESSION_SECRET` exist.**

## 2. Proposed architecture (from PR #65, with changes)

Browser form (EN and AR) posts `multipart/form-data` to `/api/consult`.

1. Validate fields; reject honeypot hits and sub-threshold fill time.
2. Rate-limit by client IP.
3. Validate up to 3 report files (PDF/JPEG/PNG/WebP, magic-byte checked, 5 MB
   each, 12 MB total).
4. Encrypt each report and the lead record with AES-256-GCM and write them to
   the `STATIC` bucket under `private/consult-leads/` and
   `private/consult-reports/`. Return a `GAF-*` reference only after the writes
   succeed; return 503 otherwise, never a synthetic id.
5. Notify the coordinator: webhook and/or email, containing no patient
   contact details (treatment, hospital, timeline, country, attachment count,
   reference). Fall back to the CMS inbox at `/cms/leads`.
6. Coordinators read leads and download reports through the authenticated CMS
   routes; `/private/*` is blocked at the Worker edge.
7. GA4 receives only an allow-listed set of non-PII parameters.

## 3. Exact secrets and variables required

| Name | Kind | Required | Format and purpose | Currently set |
| --- | --- | --- | --- | --- |
| `CONSULT_ENCRYPTION_KEY` | Worker secret | **Yes** | At least 32 random bytes, base64 (`openssl rand -base64 32`). Key for AES-256-GCM at rest. Must be kept in the owner's password manager: losing it makes every stored lead and report unreadable. | No |
| `CONSULT_NOTIFY_EMAIL` | Worker variable | One of email or webhook | Coordinator inbox that receives "new lead" notices. | No |
| `RESEND_API_KEY` | Worker secret | With email | Resend API key with send-only scope; sending domain verified in Resend. | No |
| `CONSULT_FROM_EMAIL` | Worker variable | Optional | Verified sender, e.g. `GAF Healthcare Desk <care@gaf.healthcare>` (this is the code default). | No |
| `CONSULT_WEBHOOK_URL` | Worker secret | One of email or webhook | HTTPS URL of the coordinator workflow (Slack/Make/Zapier/CRM). Treat as a secret because the token is part of the URL. | No |
| `CMS_PASSWORD` | Worker secret | Already present | Protects `/cms/leads` and the report download route. | Yes |

If neither email nor webhook is configured the lead is saved and shown in the
CMS inbox only; nobody is alerted. At least one channel should be configured.

Where they are set (owner action, never via chat or the repository):
`npx wrangler secret put <NAME> -c wrangler.production.jsonc` for secrets, and
`vars` in `wrangler.production.jsonc` for the two non-secret variables.
Secrets persist across `wrangler deploy`. Use separate values for staging.

## 4. Changes required to PR #65 before it is acceptable

1. **Fail closed on the key.** The code falls back from `CONSULT_ENCRYPTION_KEY`
   to `CMS_SESSION_SECRET` to `CMS_PASSWORD`. In production only `CMS_PASSWORD`
   exists, so a deploy without the new secret would silently encrypt patient
   records with a key derived from the CMS login password, and rotating that
   password would destroy access to every lead. Remove the fallbacks in the
   Worker path; return 503 from `/api/consult` when the key is absent.
2. **Key derivation and rotation.** The key is `SHA-256("gaf-consult-at-rest:" + secret)`
   and the envelope carries no key id. Acceptable for a random 32-byte key,
   not for a password. Add a `kid` to the envelope and accept
   `CONSULT_ENCRYPTION_KEY_PREVIOUS` for decryption so the key can be rotated.
3. **`seed-r2.mjs --remote` will abort.** It refuses buckets holding keys
   outside its plan, except `incremental-cache/` and `cms-auth/`
   (`RUNTIME_KEY_PREFIXES`). `private/` must be added, otherwise the first
   lead blocks every future seed. The drift monitor only reads `uploads/`, so
   it is unaffected.
4. **Retention is not enforced.** `retentionIso` stamps a 90-day expiry but
   nothing deletes expired objects (`purgeLead` only runs on a failed write).
   Enforce it with an R2 lifecycle rule on the `private/` prefix (a
   Cloudflare configuration change that needs separate approval) or a
   scheduled sweeper. The owner must confirm the retention period.
5. **Rate limiting is per isolate.** The in-memory limiter does not hold across
   Worker isolates. Add a Cloudflare rate-limiting rule on `POST /api/consult`
   (dashboard rule, separate approval) and optionally Turnstile (site key
   plus `TURNSTILE_SECRET_KEY`; not required for launch).
6. **Split the PR.** #65 mixes persistence with 40 UI and i18n files. Land in
   two steps: (a) store, route, CMS inbox, runtime wiring and tests, shipping
   with the form unreachable; (b) routing restore (remove the WhatsApp
   rewrite, publish `/ar/consult`, analytics) only after (a) is verified in
   staging with real secrets. This avoids ever exposing a working-looking form
   that cannot persist.

## 5. Verification plan

- Unit/server tests from #65 plus new ones: 503 when the key is absent, no
  fallback to `CMS_PASSWORD`, envelope round-trip with `kid`, `private/` is
  ignored by seed-r2.
- Staging with staging-only secrets: submit EN and AR forms with and without
  files, confirm encrypted objects in the staging bucket (not readable as
  plaintext), CMS inbox display and report download, `/private/*` returns 404,
  notification arrives, dedupe and rate-limit responses.
- Production: same checks after step 6(b), with a test lead that is then
  deleted through the CMS.

## 6. Rollback

Routing PR (6b) reverts independently. The stored leads stay encrypted in R2;
they remain readable as long as the key is kept. Never delete the key while
leads exist.

## 7. Decisions needed from the owner

- Coordinator email address and/or webhook destination.
- Resend account and verified sending domain (or choose webhook only).
- Retention period and whether R2 lifecycle deletion is approved.
- Who holds the encryption key backup.
- Whether Turnstile is wanted at launch.
- Privacy notice URL and consent copy (EN and AR) before any form is exposed.
- Which data-protection regimes apply and who is the controller.
- How data-subject deletion and access requests will be fulfilled.
- Whether CMS auth stays on a shared password or moves to named accounts.
- R2 jurisdiction / data location for `private/consult-*`.
- Whether malware scanning is required before encrypted storage.
- Who receives operational alerts when consult writes or notifications fail.

## 8. Privacy notice (missing today)

Production has no working privacy notice. `/privacy-policy` returns 404 and
`/terms-and-conditions` is already a legacy 410. Collecting names, contact
details, medical history and uploaded reports without a published notice is
not acceptable.

Before step 6(b) restores a reachable form:

1. Publish an EN (and AR) privacy notice that names the controller, the
   categories of data collected by `/api/consult`, the purposes, the
   retention period, the processors (Resend, webhook destination, Cloudflare),
   international transfer language, and how to request access or deletion.
2. Link that notice from the consult form, the site footer and the confirmation
   page. Do not ship the form while the notice URL 404s.
3. Keep the notice out of the legacy 410 set so it cannot be retired by
   accident.

This is a content and legal prerequisite, not part of the Worker code in #65.

## 9. Compliance framing (DPDP Act / GDPR)

The design must state which regimes apply before implementation starts:

- **India's DPDP Act** is the baseline for an India-facing medical facilitation
  service. Confirm whether GAF is the data fiduciary for consult leads, and
  record the lawful basis (consent and/or legitimate use for arranging care).
- **GDPR** (and UK GDPR) may also apply when the patient is in the EEA/UK.
  If so, name the lawful basis, the transfer mechanism into India/Cloudflare,
  and the representative if required.
- Processor terms are required with Resend and with any webhook/CRM vendor
  before those channels go live.
- Marketing use of lead data is out of scope for v1. The notify payload must
  stay non-PII as section 2 already requires; do not add newsletter opt-ins to
  this form without a separate design.

Owner must confirm the regimes in scope. This document does not invent a
legal opinion.

## 10. Consent

- The form needs an explicit, unticked consent control that references the
  privacy notice and states that medical records are being submitted for care
  coordination.
- Consent text must exist in every published locale of the form (EN and AR at
  launch).
- Store a consent artefact with the lead: notice version or URL, locale,
  timestamp, and the boolean outcome. Without that, deletion and audit
  requests cannot be answered.
- Honeypot and minimum-fill-time checks are abuse controls, not consent.

## 11. Deletion and access requests

Retention stamping alone is not enough (see section 4 item 4).

- Define a request channel (email to the coordinator, or a CMS action) for
  access, correction and erasure.
- Erasure must delete the encrypted lead record and every encrypted report
  object under `private/consult-reports/` for that reference, then confirm to
  the requester. Soft-delete flags are not enough if the ciphertext remains.
- Access / export: decrypt under the CMS path, deliver through an
  authenticated channel, and log the download.
- When the encryption key is rotated, erasure and access must still work with
  `CONSULT_ENCRYPTION_KEY_PREVIOUS` (section 4 item 2).
- Lifecycle deletion and manual erasure can coexist; lifecycle is the backstop,
  manual erasure is the data-subject path.

## 12. Access control for coordinators

Today `/cms` is gated by a single shared `CMS_PASSWORD`. That is too coarse
for patient reports:

- Shared passwords cannot attribute who viewed or downloaded a lead.
- Password rotation (already a risk if it were ever used as an encryption
  fallback) also kicks every coordinator out together.
- Before production lead capture goes live, either (a) move CMS auth to named
  accounts with an audit log of lead list/detail/download events, or (b)
  accept in writing that the shared password plus IP allow-listing and a
  short rotation policy is temporary, with a dated plan to replace it.
- `/private/*` must remain blocked at the Worker edge regardless of CMS auth
  strength (already in section 2).

## 13. Data location

- Confirm which Cloudflare jurisdiction the `STATIC` bucket uses for
  `private/consult-leads/` and `private/consult-reports/`.
- If a specific region is required (for example India or EU), say so before
  the first write; moving objects later is a migration project.
- Document that ciphertext still counts as personal data under DPDP/GDPR, so
  location obligations apply even though the objects are AES-GCM encrypted.
- Staging must use a separate bucket or prefix so production patient data is
  never used for testing.

## 14. Malware scanning of uploads

Magic-byte and size checks (section 2) stop casual mistypes; they do not stop
malware. Uploaded PDFs and images are opened by coordinators.

Before production:

- Decide whether files are scanned **before** encryption (Cloudflare
  content-scanning, an AV worker, or a third-party scanner) and quarantine
  failures so they never enter `private/consult-reports/`.
- If scanning is deferred, say so explicitly and keep the risk on the owner
  decision list; coordinators must open files on isolated machines.
- Never serve uploaded bytes through a public URL; downloads stay on the
  authenticated CMS route after decryption.

## 15. Operational alerting

Saving a lead without telling anyone, or failing a write without paging, both
hurt patients.

- Alert when `/api/consult` returns 5xx above a threshold, when R2 writes fail,
  when notification email/webhook delivery fails, and when encryption-key or
  binding configuration is missing at runtime (the fail-closed 503 path).
- Prefer an existing owner-operated channel (email, Slack webhook, or
  Cloudflare notifications). Do not invent a new pager in v1.
- CMS inbox alone is not alerting: someone has to look. Pair inbox with at
  least one push channel from section 3.
- Include a monthly test lead in staging that exercises write, notify, CMS
  read and delete, so silent breakage is noticed.
