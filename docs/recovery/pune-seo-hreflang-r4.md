# R4 — Pune SEO URL / hreflang acceptance

Branch tip documents the fix for reciprocal EN↔AR hreflang on Pune city facets. **Git only. No production deploy / R2 write.**

## Root cause

`canonicalFacetPath` for non-English locales always finished with `prettyCatalogPath(...)`, which emits taxonomy Title Case (`/doctors/India/Pune`). Public routes and `localePath()` use lowercase (`/doctors/india/pune`).

When the facet had **not** walked to a parent duplicate, that casing reformatting still made `canonicalFacetPath(path) !== path`. `publishedLocalesForPath` then omitted `ar`, so English hreflang dropped Arabic and Arabic pages emitted an empty language set — even though both locales publish the city facet.

Directory metadata often passes Title Case via `doctorsPath()` / `hospitalsPath()`, which masked the bug on some call paths. Public lowercase URLs (sitemaps, redirects, R3 probes) still hit it.

## Fix

In `src/lib/i18n/facet-canonical.ts`: only replace the path when the parent-walk actually consolidates to a different facet. Casing-only differences keep the request path (self-canonical).

No catalogue overlays, English ginger data, or R7 shared diffs were changed.

## Before → after (city facets)

### `/doctors/india/pune`

| | Before | After |
| --- | --- | --- |
| `canonicalFacetPath(..., "ar")` | `/doctors/India/Pune` | `/doctors/india/pune` |
| `publishedLocalesForPath` | `["en"]` | `["en","ar"]` |
| EN `alternates.languages` | en + x-default only | en, ar, x-default |
| AR `alternates.languages` | `{}` | en, ar, x-default |
| EN/AR canonical absolute | `https://gaf.healthcare[/ar]/doctors/india/pune` | unchanged form; AR now self-canonical in-language-set |

### `/hospitals/india/pune`

Same pattern as doctors (AR restored to reciprocal hreflang).

Title Case internal keys (`/doctors/India/Pune`) already had reciprocal hreflang; they remain self-canonical.

## Acceptance summary

| Surface | Result |
| --- | --- |
| City facets EN+AR published | pass |
| City facets reciprocal hreflang (public + Title Case) | pass |
| 202 Pune doctor profiles EN+AR + hreflang | pass |
| 7 Pune hospital profiles EN+AR + hreflang | pass |
| EN/AR sitemaps include city facets + 202/7 profiles | pass |
| Sitemap URLs match public lowercase canonicals | pass |

Machine-readable twin: `docs/recovery/pune-seo-hreflang-r4.json`.

## Out of scope / deferred

- Production deploy / R2 sync
- R7 shared-record overlay diffs (16)
- Broad routing or locale-publication redesign
