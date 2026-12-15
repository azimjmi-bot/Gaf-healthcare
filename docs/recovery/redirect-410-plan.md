# Retired URLs: verified 308s now; Batch J/K 410s held

Policy (owner decision 6): prefer 410 for confirmed retired legacy URLs only
after checking historical traffic and existing redirects.

**This PR ships only the five verified 308 redirects.** All 33 proposed Batch
J/K 410s and the seven identity/facility holds remain **out of code** until
the owner reviews the evidence table below.

## Shipped: five exact 308 redirects (`legacy-redirects.mjs`)

| Path | Current production status | Destination | Recommendation | Reason |
| --- | --- | --- | --- | --- |
| `/doctors/dr-meet-kumar` | 404 | `/doctors/dr-meet-kumar-1` | approve 308 | Successor verified; target 200 |
| `/doctors/dr-mohd-qaleem` | 404 | `/doctors/dr-mohd-qaleem-1` | approve 308 | Successor verified; target 200 |
| `/doctors/dr-vineet-goel` | 404 | `/doctors/dr-vineet-goel-1` | approve 308 | Successor verified; target 200 |
| `/hospitals/wockhardt-hospital-mumbai` | 404 | `/hospitals/wockhardt-hospital` | approve 308 | Successor verified; target 200 |
| `/treatments/cardiology/pacemaker-implantation` | 404 | `/treatments/pacemaker-implantation-in-india` | approve 308 | Successor verified; target 200 |

Existing `main` redirects are unchanged (including treatment remaps for
`bone-marrow-transplant`, `prostate-cancer-treatment`, `rhinoplasty`).

## Held: thirty-three proposed 410s (not in `LEGACY_GONE_EXACT_PATHS`)

Production currently returns **404** for each. Moving them to 410 needs owner
sign-off after traffic/backlink review.

### Evidence availability

| Source | What it contains for these 33 | Impression / click / backlink counts |
| --- | --- | --- |
| Live production (2026-12-14/15 read-only) | HTTP **404** for all 33 | n/a |
| `docs/seo-recovery/url-level-action-plan.csv` (SEO recovery branch) | All 33 classified `RETIRE_410` / `legacy_doctor_410` or hospital equivalent; planned action “Keep permanent 410” | **None** — no impressions, clicks or link columns |
| `docs/seo-recovery/unmatched-old-urls.csv` (main) | 12 of 33 listed as “No exact or mechanical equivalent… Do not invent a redirect.” | **None** |
| Phase 1 impact report | Notes Batch J/K 410 as a class; one example URL (`dr-omar-maqbool`) | **No per-URL GSC Performance or Links export in the repository** |
| GSC Links / 16-month Performance exports | Required by the earlier recovery plan to unlock further 410s | **Not present in this repository** |

### URL-by-URL evidence table (33)

| Path | Live status now | Catalogue match | In unmatched-old-urls | ULAP bucket / action | Historical traffic / backlinks in repo | Recommendation |
| --- | --- | --- | --- | --- | --- | --- |
| `/doctors/dr-dhruv-zutshi` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-gazi-osman` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-imran-khan-fortis` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-khaled-omar` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-nandini-baruah` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-neel-shah` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-omar-maqbool` | 404 | none | no | RETIRE_410 | **not available** (cited as Batch J/K example in Phase 1) | hold 410 |
| `/doctors/dr-pawanindra-lal` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-prafulla-kumar-singh` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-prem-kumar-arora` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-rakesh-kumar-general-surgery` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-roopesh-khanna-j` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-sachin-mittal` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-shaik-javed-hussain` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-sriharish-vankayalapati` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-subramanian-iyer` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-suman-lal` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-vikas-choudhary` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/doctors/dr-yugal-kishore-mishra` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/best-hospitals-for-knee-replacement-in-india` | 404 | none (listicle) | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/best-hospitals-for-tavi-procedure-in-india-for-international-patients` | 404 | none (listicle) | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/burjeel-hospital-advanced-surgery-dubai` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/fortis-escorts-hospital-faridabad` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/fortis-memorial-research-institute-gurgaon` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/hcg-cancer-centre-bangalore` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/kings-college-hospital-dubai` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/kokilaben-dhirubhai-ambani-hospital-mumbai` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/manipal-hospitals-bengaluru` | 404 | none | yes | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/manipal-hospitals-dwarka-delhi` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/medanta-the-medicity` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/metro-hospital-heart-institute-noida-sector-12` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/shalby-hospital-jaipur` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |
| `/hospitals/sims-hospital-vadapalani-chennai` | 404 | none | no | RETIRE_410 | **not available** | hold 410 |

To unlock these 410s, supply Search Console **Links** and **16-month Performance**
exports for the paths above (or confirm zero meaningful traffic/backlinks).

## Held: seven identity / facility questions (unresolved)

Still **404**. Do not 410 or 308 until identity/facility is verified.

| Path | Candidate destination | Open question |
| --- | --- | --- |
| `/doctors/dr-krishna-s-iyer` | `/doctors/dr-krishna-subramony-iyer` | Same person? |
| `/doctors/dr-rahul-jain-plastic-surgeon` | `/doctors/dr-rahul-jain` | Same person? |
| `/doctors/dr-shiv-choudhary` | `/doctors/dr-shiv-kumar-choudhary` | Same person? |
| `/hospitals/apollo-hospitals-jubilee-hills-hyderabad` | `/hospitals/apollo-hospital-jubilee-hills-hyderabad` | Same facility (hospitals vs hospital)? |
| `/hospitals/apollo-hospitals-new-delhi` | `/hospitals/apollo-delhi` | Same as Indraprastha Apollo? |
| `/hospitals/fortis-escorts-heart-institute-new-delhi` | `/hospitals/fortis-escorts-heart-institute` | Same facility minus city suffix? |
| `/hospitals/gleneagles-global-hospitals-mumbai` | `/hospitals/gleneagles-hospital-mumbai` | Same brand/city facility? |

## Deliberately not done

Broad unknown-slug 410s, blog deep redirects, nested treatment candidates,
unpublished locales, and `/ireland` remain out of scope (see earlier recovery
notes). Existing WordPress/system 410 rules in `legacy-urls.ts` are unchanged.
