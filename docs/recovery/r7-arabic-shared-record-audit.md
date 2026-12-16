# R7 — Arabic shared-record audit (16 deferred doctors)

**Status: implementation approved — Git locked; catalogue unchanged; R2 not written.**

## PR lineage

| Role | PR | Status | Where |
| --- | --- | --- | --- |
| Original 16-record audit findings | **#91** | Merged into `main` | Merge commit `ae17a86b7d3556c7d537733c3b2a19ee8e028c95`. Audit commit was `9a2e61f` on `cursor/r7-arabic-shared-audit-a1a9`. |
| Implementation status and regression tests | **#92** | Open; targets `main` | `cursor/r7-arabic-shared-impl-a1a9`. Current base is `main` @ `ae17a86b7d3556c7d537733c3b2a19ee8e028c95`. Head before this documentation correction: `d52bf8ce7ac3a7fab8137dd0eee184bbd83216f6`. |

- **PR #91** introduced the original audit findings and is merged into `main`.
- **PR #92** remains open, targets `main`, and carries the implementation status plus regression tests.
- Historically, #92 was stacked on #91 @ `9a2e61f`. That is no longer the base.

## Implementation status (post-approval)

**Owner approved limited corrections.** Git Arabic values for 27 fields / 15 records are locked by `docs/recovery/r7-arabic-shared-impl-before-after.*` and `src/lib/r7-arabic-shared-impl.test.ts` on **PR #92** / `cursor/r7-arabic-shared-impl-a1a9`.

- Catalogue file **not mutated** (already matched approved after-values); sha256 remains `b650eedc89c5222033bfaa8f844cc4a46a929871afc87b3b8b594fc639ee52c4`.
- `dr-adhishwar-sharma`: **deferred, overlay untouched**.
- `dr-mahesh-koregol`: **partial** — Git `bio` locked (no R2 Pune suffix); Bengaluru vs Delhi NCR and 18 vs 19 narrative **still deferred**.
- Production R2 **not** written; merge / deploy **not** authorized.

- Current document location: open **PR #92** (`cursor/r7-arabic-shared-impl-a1a9`), which targets `main`.
- Original findings source: merged **PR #91** (audit commit `9a2e61f`, now on `main` via `ae17a86b7d3556c7d537733c3b2a19ee8e028c95`).
- Machine-readable twin: `docs/recovery/r7-arabic-shared-record-audit.json`

## Sources (evidence)

| Source | Path / access | Notes |
| --- | --- | --- |
| English Git | `src/data/ginger-catalog.json` | Authoritative identity: city, hospital, experience, procedures |
| Arabic Git overlay | `content/ar/catalog-cms.json` | Current main after R3/R4/hygiene |
| Production R2 Arabic | `gaf-content-production` / `content/ar/catalog-cms.json` | **Read-only** audit GET; sha256 `9e94fb6ad6e483b2ad78612581e970336e3c5d7fcfd48aba52fb6d2ab43e80e2` |
| Production stamp | `content/.version.json` | Still `{"groups":{"en":"07c4130","ar":"07c4130"},"updatedAt":"07c4130"}` |
| Prior plan notes | `docs/recovery/arabic-doctor-overlay-update-plan.md` | Cross-checked; not treated as automatic truth |

Compared fields where present: name, title, qualifications, experience, languages, imageAlt, bio, proceduresExpertise, specializations, education, affiliations, memberships, awards, research, status.

## Totals

| Action | Count |
| --- | ---: |
| Recommend **correct** (Git wording for city-duplication diffs) | **14** |
| Recommend **defer** (need medical/editorial evidence) | **1** (`dr-adhishwar-sharma`) |
| Recommend **correct partial, defer remainder** | **1** (`dr-mahesh-koregol`) |
| Need clarification before full close | **2** |

## Pattern A — redundant city insertion (14 records)

R2 Arabic inserts a repeated city into `imageAlt` and/or a short city phrase into `bio`. Git removes the duplication without changing clinical claims.

**Classification:** harmless wording variation (duplicate city / directory phrasing).  
**Recommended action:** **correct** — for differing fields only, prefer current Git Arabic overlay values.  
**Risk:** low.  
**Do not change:** name, title, qualifications, experience, proceduresExpertise, specializations, or any non-differing field.

| # | Slug | EN city / hospital | Differing fields | R2 defect (evidence) |
| ---: | --- | --- | --- | --- |
| 1 | `dr-abhilash-bhaskaran` | Chennai / Gleneagles HealthCity Chennai | `imageAlt` | R2 appends `، تشيناي` after hospital already naming Chennai |
| 3 | `dr-anisha-maydeo` | Mumbai / Gleneagles Hospital, Mumbai | `imageAlt`, `bio` | R2 `مومباي، مومباي` in alt; bio inserts `مدينة مومباي و` |
| 4 | `dr-banka-sreevidya` | Bengaluru / Medicover Hospital, Bengaluru | `imageAlt`, `bio` | R2 repeats `بنغالور` in alt; bio inserts `بنغالور، ` |
| 5 | `dr-chirag-desai` | Mumbai / Wockhardt Hospital, Mumbai | `imageAlt`, `bio` | R2 repeats Mumbai in alt; bio inserts ` بمدينة مومباي` |
| 6 | `dr-dakshayani-d` | Chennai / MGM Healthcare, Chennai | `imageAlt`, `bio` | R2 repeats Chennai in alt; bio inserts `مدينة تشيناي و` |
| 7 | `dr-hima-deepthi-v` | Hyderabad / Nova IVF Banjara Hills | `imageAlt`, `bio` | R2 repeats Hyderabad in alt; bio inserts ` بمدينة حيدر آباد` |
| 8 | `dr-jasmin-rath` | Hyderabad / Apollo Jubilee Hills | `imageAlt`, `bio` | R2 repeats Hyderabad in alt; bio inserts `حيدر آباد، ` |
| 10 | `dr-mohit-jain-1` | Mumbai / Wockhardt Hospital, Mumbai | `imageAlt`, `bio` | R2 repeats Mumbai in alt; bio inserts `مدينة مومباي و` |
| 11 | `dr-padmapriya-vivek` | Chennai / Gleneagles HealthCity Chennai | `imageAlt`, `bio` | R2 repeats Chennai in alt; bio inserts `تشيناي، ` |
| 12 | `dr-raghavendra-b-r` | Bengaluru / Gleneagles Hospitals, Bengaluru | `imageAlt`, `bio` | R2 repeats Bengaluru in alt; bio inserts `بنغالور، ` |
| 13 | `dr-rajani-c` | Chennai / MGM Healthcare, Chennai | `imageAlt`, `bio` | R2 repeats Chennai in alt; bio inserts `تشيناي، ` |
| 14 | `dr-sameera-reddy-vakati` | Bengaluru / Medicover Hospital, Bengaluru | `imageAlt`, `bio` | R2 repeats Bengaluru in alt; bio inserts `بنغالور، ` |
| 15 | `dr-shailesh-kokal` | Mumbai / Wockhardt Hospital, Mumbai | `imageAlt`, `bio` | R2 repeats Mumbai in alt; bio inserts `مومباي، ` |
| 16 | `dr-sunitha-ilinani` | Hyderabad / Apollo Jubilee Hills | `imageAlt` | R2 repeats `حيدر آباد` in alt |

Exact before/after strings for each field are in the JSON audit under `records[].field_diffs`.

## Pattern B — special cases

### 2. `dr-adhishwar-sharma` — **defer**

| | Value |
| --- | --- |
| EN | Cosmetic Surgery, Fortis Escorts Heart Institute, Delhi NCR, 28+ years; **12** English procedures (hand reconstruction, free flap, skin grafting, etc.) |
| Git AR `proceduresExpertise` | `["الجراحة التجميلية"]` (one generic item) |
| R2 AR `proceduresExpertise` | `[]` (empty) |
| Other overlay fields | **identical** between Git and R2 |

**Classification:** missing information + insufficient evidence to invent Arabic procedure names.  
**Recommended action:** **defer** (default option A).  
**Exact field if later approved:** `proceduresExpertise` only.  
**Do not:** invent Arabic translations of the 12 English procedures without a qualified medical reviewer.

Options for owner approval later:

- **A (recommended):** hold until Arabic medical review of the English procedure list.
- **B:** interim fill with Git’s generic `["الجراحة التجميلية"]`.
- **C:** retain R2 empty list.

### 9. `dr-mahesh-koregol` — **correct partial, defer remainder**

#### Evidence

| Fact | Evidence |
| --- | --- |
| EN city / hospital | `Delhi NCR` / `Nova IVF Fertility Center` (`ginger-catalog.json`) |
| EN experience | `19+ Years Experience` |
| Git+R2 `experience` field | both `19+ سنة خبرة` (matches EN field) |
| Git+R2 `title` | includes `بنغالورو` (conflicts with EN Delhi NCR) |
| Git+R2 `imageAlt` | same string; mentions `بنغالورو` and `دلهي إن سي آر` together |
| Git `bio` | Nova IVF in **بنغالورو**; **18** years in narrative |
| R2 `bio` | **same stem as Git**, plus appended directory boilerplate placing the file under **الهند / بونه** |

#### Differing field Git vs R2

Only `bio`: R2 adds the Pune placement suffix. Removing that suffix (= Git bio) is supported by English hospital city **Delhi NCR** (not Pune) and by the prior recovery note.

#### Recommended actions

1. **Safe to correct when implementation is approved:** `bio` → Git value (drop R2 Pune append only). Classification of that delta: factual conflict (wrong city bucket in R2 boilerplate).
2. **Defer (insufficient evidence to auto-rewrite Arabic narrative):** aligning bio/title/imageAlt city (Bengaluru → Delhi NCR) and narrative years (18 → 19) needs an Arabic editorial rewrite against English. Do **not** guess.
3. **Do not invent** new Arabic credentials or procedure claims beyond what both overlays already share.

**Clarification needed:** owner/editor confirmation of preferred Arabic city wording and years in bio/title/imageAlt before those strings are rewritten.

## Unrelated findings (documented, not in R7 correction scope)

- `dr-abhilash-bhaskaran` overlay `name` still contains Latin (`د. Abhilash Bhaskaran`) in **both** Git and R2 — not a Git↔R2 diff; separate hygiene if desired.
- Several overlays keep Latin qualification tokens (`MBBS`, `MS`, …) in Arabic fields identically on Git and R2 — out of scope for these 16 diffs.
- No name-map entries exist for these 16 slugs under `src/data/*names-ar*`.

## Proposed implementation set (after approval only)

| Bucket | Slugs | Fields |
| --- | --- | --- |
| Correct now | 14 city-insertion records above | only listed differing fields → Git values |
| Partial | `dr-mahesh-koregol` | `bio` → Git (remove Pune suffix); defer city/years rewrite |
| Defer entirely | `dr-adhishwar-sharma` | wait for procedure-list decision |

## Explicit non-actions in this PR

- No edits to any of the 16 Arabic overlays
- No English catalogue changes
- No Pune count / R3 / R4 regressions
- No production R2 write or deploy
- No DNS / Cloudflare / secret changes

Any further corrections outside the approved 27 fields remain subject to owner review and approval.
