# Bhalgat Arabic overlay hygiene (post-R3)

Separate from R3. Corrects the single confirmed Arabic Cyrillic corruption from `docs/recovery/arabic-cyrillic-audit.md`.

## Scope

Slug: `dr-bhushan-s-bhalgat` in `content/ar/catalog-cms.json`

| Field | Before | After |
| --- | --- | --- |
| `name` | `د. بوشان س بهالгат` (Cyrillic `гат`) | `د. بهوشان س بهالغات` |
| `imageAlt` | same corrupt name substring | same corrected name substring |
| `bio` | same corrupt name substring | same corrected name substring |

Source of truth: `src/data/surgical-oncologist-names-ar.json` / project `transliterateToken` + `arabicName` (Bhushan→بهوشان, Bhalgat→بهالغات).

## Explicitly unchanged

- All other overlay fields for this doctor
- All other doctor/hospital overlays
- English catalogue
- Name maps (already corrected in R3)
- Production R2 / deploy / DNS / secrets
- R4 city-facet hreflang issue
