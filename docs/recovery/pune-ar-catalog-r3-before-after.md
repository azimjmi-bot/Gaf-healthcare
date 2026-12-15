# R3: Arabic catalogue preservation & Pune overlay restore — before/after

**Git-only.** No production R2 writes, deploy, DNS, Cloudflare, or secret changes.

Baseline main: `e78622d`.

## Counts

| Metric | Before | After |
| --- | ---: | ---: |
| `doctorOverrides` | 2400 | **2602** |
| `hospitalOverrides` | 42 | **49** |
| Pune doctor overlays | 0 | **202** |
| Pune hospital overlays | 0 | **7** |
| English doctors / hospitals | 2602 / 49 | unchanged |

## Hashes

- Before Git AR catalog sha256: `040e4ae0919537b71986cdf353432c2d3ade6fc6869106a89ad74ff4f3c2fb6f`
- After Git AR catalog sha256: `006a8eb6ac73e0aa673f9c45de0a169584cf61b28b5bb2eb1841f4596f831d3c`
- Production R2 AR catalog sha256 (read-only source for missing keys): `9e94fb6ad6e483b2ad78612581e970336e3c5d7fcfd48aba52fb6d2ab43e80e2`

## Method

- Started from main `content/ar/catalog-cms.json`.
- Copied **only missing** doctor/hospital overlay keys from production R2 (the 202+7 Pune set).
- Left every pre-existing main overlay value byte-identical (including the **16** shared diffs deferred to R7).
- Did not invent translations; did not merge `release/stage4-rsc-prod`.
- Appended release-only keys to Arabic name maps without overwriting existing entries.

## Name maps

| File | Before | After | Added |
| --- | ---: | ---: | ---: |
| `src/data/hospital-names-ar.json` | 42 | 49 | 7 |
| `src/data/medical-oncologist-names-ar.json` | 86 | 96 | 10 |
| `src/data/surgical-oncologist-names-ar.json` | 130 | 142 | 12 |

## R7 deferred (unchanged here)

Shared doctor overlay value diffs vs R2: **16**

- `dr-abhilash-bhaskaran`
- `dr-adhishwar-sharma`
- `dr-anisha-maydeo`
- `dr-banka-sreevidya`
- `dr-chirag-desai`
- `dr-dakshayani-d`
- `dr-hima-deepthi-v`
- `dr-jasmin-rath`
- `dr-mahesh-koregol`
- `dr-mohit-jain-1`
- `dr-padmapriya-vivek`
- `dr-raghavendra-b-r`
- `dr-rajani-c`
- `dr-sameera-reddy-vakati`
- `dr-shailesh-kokal`
- `dr-sunitha-ilinani`

Known open quality notes:

- `dr-adhishwar-sharma`: proceduresExpertise empty on R2 vs generic item on Git — deferred
- `dr-mahesh-koregol`: city/experience wording — deferred

## Restored hospital slugs

- `lokmanya-hospital-chinchwad`
- `lokmanya-hospital-nigdi`
- `lokmanya-hospital-sb-road`
- `manipal-hospitals-baner`
- `sahyadri-super-speciality-hospital-deccan-gymkhana`
- `sahyadri-super-speciality-hospital-hadapsar`
- `sahyadri-super-speciality-hospital-nagar-road`

Full restored doctor slug list: `docs/recovery/pune-ar-catalog-r3-before-after.json` → `after.restored_doctor_slugs`.

## Supporting taxonomy (not English catalogue rows)

R2 restored ginger rows with `city: "Pune"`. `buildHospital` requires `Pune` in `CITIES`. R3 adds:

- `src/lib/taxonomy.ts`: `{ name: "Pune", slug: "pune", countrySlug: "india" }`
- `src/lib/i18n/taxonomy-ar.ts`: `Pune: "بونه"`

## Route / sitemap / hreflang validation (local, no deploy)

| Check | Result |
| --- | --- |
| `doctorsForLocale("ar")` / hospitals | 2602 / 49 |
| Pune profile routes EN+AR | `published` for all 202+7 |
| Pune city facets EN+AR | `published` |
| Profile hreflang | includes `en` and `ar` |
| City-facet hreflang | AR may be omitted when `canonicalFacetPath` rewrites casing; documented, not changed |
| AR sitemap Pune doctors/hospitals | **202/202** and **7/7** |
| AR sitemap city facets | present |

## Production

No R2 writes; version stamp remains `07c4130` (verified read-only at branch start).

## Name-map correction (pre-final-review)

- Fixed `src/data/surgical-oncologist-names-ar.json` → `dr-bhushan-s-bhalgat`
- Before (mixed Cyrillic): `د. بوشان س بهالгат` (U+0433 U+0430 U+0442)
- After (project `transliterateToken` / `arabicName` convention): `د. بهوشان س بهالغات`
- Scan of all newly added hospital / medical-oncology / surgical-oncology Arabic name-map values (29 added): **no remaining Latin or Cyrillic exceptions**
- Catalogue overlay for the same slug still contains Cyrillic — **reported, not changed** (overlays untouched this pass). Evidence: `docs/recovery/pune-ar-catalog-r3-name-map-review.json`

## R4 SEO acceptance item (explicit)

- **City-facet hreflang casing:** `/doctors/india/pune` and `/hospitals/india/pune` are `published` in AR, but `publishedLocalesForPath` may omit `ar` when `canonicalFacetPath` rewrites casing (e.g. `/doctors/India/Pune`). R4 must treat reciprocal EN↔AR hreflang for Pune city facets as an acceptance check and fix or formally accept the canonicalisation behaviour.

## Repository-wide Arabic Cyrillic audit (read-only)

- Full report: `docs/recovery/arabic-cyrillic-audit.md` (+ `.json`)
- **172** files scanned; **1** confirmed Arabic corruption record (`dr-bhushan-s-bhalgat` overlay `name` / `imageAlt` / `bio`)
- Arabic name maps, treatments, articles, taxonomy-ar, and other Arabic CMS surfaces: **clean**
- Intentional Russian `ru:` locale strings in shared modules are classified separately (not corruption)
- Recommended overlay correction documented but **not applied** in R3
