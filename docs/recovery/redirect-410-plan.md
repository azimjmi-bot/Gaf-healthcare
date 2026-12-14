# Retired URLs: 410 where confirmed, redirects where verified

Policy (owner decision 6): prefer 410 for confirmed retired legacy URLs. Do not
apply broad 410 rules to potentially valuable URLs without checking historical
traffic and existing redirects.

## Shipped in this PR (exact paths only)

1. **40 exact-path 410s** (`LEGACY_GONE_EXACT_PATHS` in `src/lib/legacy-urls.ts`):
   22 retired `/doctors/*` and 18 retired `/hospitals/*` slugs from the approved
   Batch J/K retirements (2026-11-21), carried over unchanged from the release
   branch. Evidence for "confirmed retired":
   - each appears in the earlier Phase 1 404 classification
     (`docs/seo-recovery/phase1/04-404-classification-report.md` on the release
     branch; 31 of the 40 are in the 1,000-row GSC 404 export);
   - none exists in the current catalogue (`src/data/ginger-catalog.json`), which
     a new test enforces so a future catalogue addition cannot be 410'd;
   - production returned 404 for all 40 on 2026-12-14, so there is no live page
     or redirect to break; moving 404 to 410 is a pure status change.
2. **5 exact 308 redirects** with verified live successors: `dr-meet-kumar`,
   `dr-mohd-qaleem`, `dr-vineet-goel` (to their `-1` profiles),
   `wockhardt-hospital-mumbai` (to `wockhardt-hospital`) and nested
   `/treatments/cardiology/pacemaker-implantation` (to the flat
   `pacemaker-implantation-in-india`). All targets return 200.
3. Existing `main` redirects are unchanged, including the three treatment
   remaps main has and the release branch lacks (`bone-marrow-transplant`,
   `prostate-cancer-treatment`, `rhinoplasty`).

## Deliberately not done

| Item | Why it waits |
| --- | --- |
| Broad 410 for unknown `/doctor`, `/hospital`, `/blog` slugs (release `legacy-entity.ts`) | It would 410 every unknown slug, including ones that may have traffic or backlinks. Main currently 308s `/doctor/*`, `/hospital/*`, `/blog/*` to the hubs, which is safe. Needs Search Console traffic and Links data first. |
| Known `/blog/<slug>` to `/blogs/<slug>` deep redirects | Correct and valuable, but depends on the blog reconciliation PR (#77) so the 29 restored articles exist. Port `legacy-entity.ts` with unknown slugs still going to the hub (308), not 410. |
| 666 remaining legacy 404 candidates | Release analysis marked `verified_safe_410 = 0`; needs GSC Links and 16-month Performance exports. |
| 12 nested treatment `CANDIDATE` redirects (10 with a live target, 2 whose Arabic target is 404) | Need clinical and intent sign-off; never redirect the 2 with a 404 target. |
| `/ru`, `/fr`, `/sw` unpublished locale URLs | Keep 404; never cross-language redirect; explicit 410 only after the 11 RU URLs with 10+ 28-day impressions are reviewed. |
| `/ireland` (85 28-day impressions) and 24 other unknowns | Owner data required. |

## What the owner can supply to unlock the rest

Search Console exports (Links, Indexing, 16-month Performance) for the legacy
URL list in `docs/seo-recovery/unmatched-old-urls.csv`. With those, further 410
and redirect batches can be added as small exact-path PRs like this one.
