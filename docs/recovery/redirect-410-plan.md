# Retired URLs: 410 where confirmed, redirects where verified

Policy (owner decision 6): prefer 410 for confirmed retired legacy URLs. Do not
apply broad 410 rules to potentially valuable URLs without checking historical
traffic and existing redirects.

**Merge hold:** do not merge this PR until the owner has reviewed (a) the five
308 redirects, (b) the 33 proposed 410s, and (c) the seven held URLs below.

## Shipped in this PR (exact paths only)

1. **33 proposed exact-path 410s** (`LEGACY_GONE_EXACT_PATHS` in
   `src/lib/legacy-urls.ts`): retired `/doctors/*` and `/hospitals/*` slugs from
   Batch J/K (2026-11-21) that have **no** plausible live catalogue successor.
   Evidence for "confirmed retired":
   - each appears in the earlier Phase 1 404 classification
     (`docs/seo-recovery/phase1/04-404-classification-report.md` on the release
     branch; most are also in the 1,000-row GSC 404 export);
   - none exists in the current catalogue (`src/data/ginger-catalog.json`), which
     a test enforces so a future catalogue addition cannot be 410'd;
   - production returned 404 for all of them on 2026-12-14, so there is no live
     page or redirect to break; moving 404 to 410 is a pure status change.
2. **5 exact 308 redirects** with verified live successors (kept):
   `dr-meet-kumar`, `dr-mohd-qaleem`, `dr-vineet-goel` (to their `-1` profiles),
   `wockhardt-hospital-mumbai` (to `wockhardt-hospital`) and nested
   `/treatments/cardiology/pacemaker-implantation` (to the flat
   `pacemaker-implantation-in-india`). All targets return 200.
3. Existing `main` redirects are unchanged, including the three treatment
   remaps main has and the release branch lacks (`bone-marrow-transplant`,
   `prostate-cancer-treatment`, `rhinoplasty`).

## Seven held URLs (not in code)

These stay **404** until the owner chooses **410** or **308**. They were in the
original Batch J/K 410 list but each has a plausible live catalogue successor.
A 410 would discard equity if the successor is the same entity.

| Path | Current status | Proposed action | Candidate destination | Reason held |
| --- | --- | --- | --- | --- |
| `/doctors/dr-krishna-s-iyer` | 404 | hold (410 vs 308) | `/doctors/dr-krishna-subramony-iyer` | Same surname and "S" initial; owner must confirm identity |
| `/doctors/dr-rahul-jain-plastic-surgeon` | 404 | hold (410 vs 308) | `/doctors/dr-rahul-jain` | Catalogue lists plastic/aesthetic surgery; owner must confirm identity |
| `/doctors/dr-shiv-choudhary` | 404 | hold (410 vs 308) | `/doctors/dr-shiv-kumar-choudhary` | Same first name and surname; owner must confirm identity |
| `/hospitals/apollo-hospitals-jubilee-hills-hyderabad` | 404 | hold (410 vs 308) | `/hospitals/apollo-hospital-jubilee-hills-hyderabad` | Same facility name; slug differs only in hospitals/hospital |
| `/hospitals/apollo-hospitals-new-delhi` | 404 | hold (410 vs 308) | `/hospitals/apollo-delhi` | Likely Indraprastha Apollo; owner must confirm same facility |
| `/hospitals/fortis-escorts-heart-institute-new-delhi` | 404 | hold (410 vs 308) | `/hospitals/fortis-escorts-heart-institute` | Same name minus city suffix |
| `/hospitals/gleneagles-global-hospitals-mumbai` | 404 | hold (410 vs 308) | `/hospitals/gleneagles-hospital-mumbai` | Same brand and city |

## Full URL-by-URL table

Columns: kind, path, current production status, proposed destination or removal,
recommendation, reason.

### Five approved 308 redirects (in `legacy-redirects.mjs`)

| Path | Current | Proposed destination | Recommendation | Reason |
| --- | --- | --- | --- | --- |
| `/doctors/dr-meet-kumar` | 404 | `/doctors/dr-meet-kumar-1` | approve 308 | Successor verified; target 200 |
| `/doctors/dr-mohd-qaleem` | 404 | `/doctors/dr-mohd-qaleem-1` | approve 308 | Successor verified; target 200 |
| `/doctors/dr-vineet-goel` | 404 | `/doctors/dr-vineet-goel-1` | approve 308 | Successor verified; target 200 |
| `/hospitals/wockhardt-hospital-mumbai` | 404 | `/hospitals/wockhardt-hospital` | approve 308 | Successor verified; target 200 |
| `/treatments/cardiology/pacemaker-implantation` | 404 | `/treatments/pacemaker-implantation-in-india` | approve 308 | Successor verified; target 200 |

### Thirty-three proposed 410s (in `LEGACY_GONE_EXACT_PATHS`)

| Path | Current | Proposed | Recommendation | Reason |
| --- | --- | --- | --- | --- |
| `/doctors/dr-dhruv-zutshi` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-gazi-osman` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-imran-khan-fortis` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-khaled-omar` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-nandini-baruah` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-neel-shah` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-omar-maqbool` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-pawanindra-lal` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-prafulla-kumar-singh` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-prem-kumar-arora` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-rakesh-kumar-general-surgery` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-roopesh-khanna-j` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-sachin-mittal` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-shaik-javed-hussain` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-sriharish-vankayalapati` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-subramanian-iyer` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-suman-lal` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-vikas-choudhary` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/doctors/dr-yugal-kishore-mishra` | 404 | remove (410) | approve 410 | No catalogue match; Batch J/K RETIRE_410 |
| `/hospitals/best-hospitals-for-knee-replacement-in-india` | 404 | remove (410) | approve 410 | Listicle slug; no catalogue entity |
| `/hospitals/best-hospitals-for-tavi-procedure-in-india-for-international-patients` | 404 | remove (410) | approve 410 | Listicle slug; no catalogue entity |
| `/hospitals/burjeel-hospital-advanced-surgery-dubai` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/fortis-escorts-hospital-faridabad` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/fortis-memorial-research-institute-gurgaon` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/hcg-cancer-centre-bangalore` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/kings-college-hospital-dubai` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/kokilaben-dhirubhai-ambani-hospital-mumbai` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/manipal-hospitals-bengaluru` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/manipal-hospitals-dwarka-delhi` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/medanta-the-medicity` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/metro-hospital-heart-institute-noida-sector-12` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/shalby-hospital-jaipur` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |
| `/hospitals/sims-hospital-vadapalani-chennai` | 404 | remove (410) | approve 410 | No live same-facility entry; backlink risk unknown |

### Seven held URLs (not shipped)

See the table in the previous section. They remain 404 until the owner decides.

**GSC Links / backlink data** for these URLs is not in the repository. Decisions
that depend on inbound links need an export from Search Console.

## Deliberately not done

| Item | Why it waits |
| --- | --- |
| Broad 410 for unknown `/doctor`, `/hospital`, `/blog` slugs (release `legacy-entity.ts`) | It would 410 every unknown slug, including ones that may have traffic or backlinks. Main currently 308s `/doctor/*`, `/hospital/*`, `/blog/*` to the hubs, which is safe. Needs Search Console traffic and Links data first. |
| Known `/blog/<slug>` to `/blogs/<slug>` deep redirects | Correct and valuable; blog reconciliation (#77) is merged. Port `legacy-entity.ts` with unknown slugs still going to the hub (308), not 410 — separate PR. |
| 666 remaining legacy 404 candidates | Release analysis marked `verified_safe_410 = 0`; needs GSC Links and 16-month Performance exports. |
| 12 nested treatment `CANDIDATE` redirects (10 with a live target, 2 whose Arabic target is 404) | Need clinical and intent sign-off; never redirect the 2 with a 404 target. |
| `/ru`, `/fr`, `/sw` unpublished locale URLs | Keep 404; never cross-language redirect; explicit 410 only after the 11 RU URLs with 10+ 28-day impressions are reviewed. |
| `/ireland` (85 28-day impressions) and 24 other unknowns | Owner data required. |

## What the owner can supply to unlock the rest

Search Console exports (Links, Indexing, 16-month Performance) for the legacy
URL list in `docs/seo-recovery/unmatched-old-urls.csv`. With those, further 410
and redirect batches can be added as small exact-path PRs like this one.
 Decisions on the seven held URLs above can land as a follow-up one-line change
 either into `LEGACY_GONE_EXACT_PATHS` or into `legacy-redirects.mjs`.
