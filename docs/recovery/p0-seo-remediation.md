# Phase 1 P0 technical SEO remediation

**Branch baseline:** `origin/main` `2fd7a5d818d40e1efe721cbaae855157b5e9920d`  
**Scope:** source, tests and this note only. No production Worker, R2, DNS, Search Console or indexing changes.

This note records the four authorised P0 fixes. It does not replace the read-only closure audit.

## P0-1. Arabic city-specialty cost URLs

**Pattern:** `/ar/costs/india/{city}/{specialty}` — 150 URLs.

**Intended indexability:** noindex. Arabic specialty hubs remain unpublished (`specialtyHub: false`). Arabic city-specialty pages render the generic cost directory, not an Arabic specialty editorial. English indexes the equivalent URL only when a quality specialty page exists. Country, city, national specialty and national procedure Arabic cost pages stay indexable. Non-India cost policy is unchanged.

**Root cause:** `locale-publication.ts` treated Arabic city-specialty cost facets as published, so `sitemap-ar.xml` and hreflang advertised them. `costs/directory.tsx` already rendered `noindex, follow` because specialty editorials load only for English.

**Fix:** mark Arabic city-specialty cost paths `noindex`, which removes them from the Arabic sitemap and hreflang. Pages still render for filtering.

## P0-2. Radiation treatment recommendations

**Examples:** `/doctors/dr-ashok-seth`, `/doctors/dr-aashish-arbat`.

**Root cause:** `DoctorProfileGraph` printed the heading “Related radiation treatments” for every specialty. Related blogs also matched generic tokens such as “surgery”.

**Fix:** specialty-aware heading and procedure list. Radiation oncology profiles keep radiation recommendations. Neurosurgeons keep radiosurgery procedures they perform. Blog matches ignore generic tokens and other-specialty radiation articles unless the doctor performs the named procedure. No doctor-name exclusions. Biographies are unchanged.

## P0-3. Hospital pagination canonical

**URLs:** `/hospitals?page=2` and later hospital directory pages, including Arabic.

**Intended policy:** same as doctor listings and hospital specialty hubs. Page 1 is indexable and self-canonical. Later pages show a different slice, canonicalise to page 1, and use `noindex, follow`. Only a whole page number (`1`, `2`, `10`) is a pagination address. Malformed values, including `2abc`, `1abc`, `0`, negatives, empty strings and non-numeric values, resolve to page 1 so they do not become duplicate page-2 URLs.

**Root cause:** the generic hospital directory ignored `page` in metadata, so page 2 stayed indexable while canonicalising to `/hospitals`.

## P0-4. Hreflang on noindex or non-canonical URLs

**Examples:** `/doctors?page=2`, `/hospitals?page=2`, `/blogs/breast-cancer-follow-up-tests`, `/costs/india/mumbai/radiation-oncology`, `/costs/{slug}` aliases, the 150 Arabic city-specialty URLs.

**Root cause:** `withLocaleMetadata()` suppressed hreflang for unpublished paths, but callers often overwrote `robots` afterwards. English `localePageState` also treated `allowIndex: false` articles as published. Flat cost aliases reused the canonical page’s hreflang block.

**Fix:** drop hreflang whenever rendered robots are noindex or the URL is not the canonical address. Keep reciprocal English/Arabic hreflang on published Pune doctor and hospital pages.

## After a future approved deployment

1. Confirm `/ar/costs/india/mumbai/cardiology` is 200, `noindex, follow`, absent from `sitemap-ar.xml`, and has no hreflang.
2. Confirm `/ar/costs/india/cardiology`, `/ar/costs/india/mumbai` and a national Arabic procedure URL remain indexable and listed.
3. Confirm `/doctors/dr-ashok-seth` no longer contains “Related radiation treatments”, and a radiation oncologist profile still does.
4. Confirm `/hospitals?page=2` is `noindex, follow`, canonical `https://gaf.healthcare/hospitals`, and has no hreflang. Confirm page 1 remains indexable.
5. Confirm `/doctors?page=2` and `/blogs/breast-cancer-follow-up-tests` emit no hreflang.
6. Confirm `/doctors/india/pune` and `/hospitals/india/pune` keep reciprocal EN/AR hreflang.
7. Do not submit URLs or change Search Console until separately authorised.
