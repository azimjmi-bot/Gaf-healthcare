# Arabic content Cyrillic audit (pre-merge PR #87)

Read-only audit. **No automatic replacements.** English content, production R2, Cloudflare, DNS, secrets, and deploy settings were not changed. Catalogue overlays were not rewritten.

- Branch: `cursor/pune-ar-catalog-r3-a1a9`
- Machine-readable twin: `docs/recovery/arabic-cyrillic-audit.json`

## Ranges scanned

- U+0400–U+04FF (Cyrillic)
- U+0500–U+052F (Cyrillic Supplement)
- U+2DE0–U+2DFF (Cyrillic Extended-A)
- U+A640–U+A69F (Cyrillic Extended-B)
- U+1C80–U+1C8F (Cyrillic Extended-C)

## Scope (172 files)

| Category | Files |
| --- | ---: |
| Arabic doctor/hospital catalogue overlays (`content/ar/catalog-cms.json`) | 1 |
| Arabic name maps | 4 |
| Arabic CMS + treatments + articles | 132 |
| Taxonomy / city / specialty label modules (incl. multi-locale) | 5 |
| Other Arabic i18n / translation modules (incl. multi-locale) | 30 |

## Totals

| Metric | Count |
| --- | ---: |
| Files scanned | **172** |
| Files containing any Cyrillic | **3** |
| Raw Cyrillic character occurrences (all scanned surfaces) | **1550** |
| Unique affected records (all scanned surfaces) | **84** |
| Confirmed accidental corruption (Arabic surfaces) | **1** |
| Uncertain cases | **0** |
| Legitimate Russian locale strings (not Arabic corruption) | **83** |

### Arabic-surface Cyrillic only

| Metric | Count |
| --- | ---: |
| Unique corrupted Arabic records | **1** (`dr-bhushan-s-bhalgat`) |
| Cyrillic runs in Arabic content | **3** (name, imageAlt, bio) |
| Cyrillic character occurrences in Arabic content | **9** (3× `гат`) |

## Confirmed accidental corruption

### `dr-bhushan-s-bhalgat` — `content/ar/catalog-cms.json`

Keyboard-layout corruption: Latin-looking `gat` typed as Cyrillic `гат` inside Arabic name text. The Arabic name map was already corrected in R3; this overlay was intentionally left unchanged.

| Field | Cyrillic run | Codepoints | Surrounding text |
| --- | --- | --- | --- |
| `doctorOverrides.dr-bhushan-s-bhalgat.name` | `гат` | U+0433 U+0430 U+0442 | `د. بوشان س بهالгат` |
| `doctorOverrides.dr-bhushan-s-bhalgat.imageAlt` | `гат` | U+0433 U+0430 U+0442 | `د. بوشان س بهالгат، استشاري أول في جراحة الأورام…` |
| `doctorOverrides.dr-bhushan-s-bhalgat.bio` | `гат` | U+0433 U+0430 U+0442 | `…ملف د. بوشان س بهالгат في مستشفى ساهيادري…` |

Classification: **confirmed accidental corruption** (Cyrillic embedded in Arabic-script catalogue copy).

## Clean Arabic surfaces (0 Cyrillic)

- All Arabic name maps (including post-fix `surgical-oncologist-names-ar.json`)
- `content/ar/cms.json`
- All `content/ar/treatments/*`
- All `content/ar/articles/*`
- `src/lib/i18n/taxonomy-ar.ts`
- `src/lib/i18n/catalogs/ar.ts`
- All other `*-ar.ts` / `faqs-ar.ts` / Arabic directory copy modules in scope (no Cyrillic hits outside intentional `ru:` blocks in shared multi-locale files)

## Legitimate Russian locale (not Arabic corruption)

Cyrillic in these multi-locale modules sits inside intentional `ru:` objects and is expected Russian UI/taxonomy copy, not keyboard corruption of Arabic:

- `src/lib/i18n/taxonomy-labels.ts` (`ru:` city/specialty labels)
- `src/lib/i18n/treatment-ui.ts` (`ru:` treatment UI strings)

**83** unique line/record groupings; **1541** raw character occurrences. Do not “fix” these as part of Arabic hygiene.

## Uncertain cases

**None.** After separating intentional `ru:` catalogs, every remaining Cyrillic hit on Arabic surfaces is the Bhalgat overlay case above.

## Recommended corrections (separate; not applied)

Do **not** apply in this audit commit. Suggested follow-up (R4 / overlay hygiene), using the project transliterator already used for the name map:

| Record | File | Action |
| --- | --- | --- |
| `dr-bhushan-s-bhalgat` | `content/ar/catalog-cms.json` | In `name`, `imageAlt`, and `bio`, replace corrupted form with name-map value `د. بهوشان س بهالغات` (from `transliterateToken` / `arabicName`: Bhushan→بهوشان, Bhalgat→بهالغات). This both removes Cyrillic `гат` and aligns `بوشان`→`بهوشان`. |

Notes:

- Name map is already correct; overlay still drifts until this follow-up.
- Do not invent other overlay rewrites from this audit.
- R3 city-facet hreflang casing remains a separate R4 SEO acceptance item.

## Explicit non-actions

- No overlay rewrite in this pass
- No English content changes
- No production R2 / Cloudflare / DNS / secrets / deploy
- PR #87 left unmerged pending owner review of this report
