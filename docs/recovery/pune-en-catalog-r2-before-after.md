# R2: English Pune catalogue restore — before/after

**Docs + English catalogue/images only.** No `content/ar/catalog-cms.json` changes, no production R2 writes, no deploy.

Baseline main: `75b72e8` (post-#85).

## Counts

| Metric | Before | After |
| --- | ---: | ---: |
| Doctors | 2400 | **2602** |
| Hospitals | 42 | **49** |
| Pune doctors | 0 | **202** |
| Pune hospitals | 0 | **7** |
| Pune doctor images copied | 0 | **185** |
| Intentional empty image fields | — | **17** |

## Integrity

- Preserved all main doctors byte-identical: **True**
- Preserved all main hospitals byte-identical (incl. Bloom IVF bio): **True**
- Zero duplicate slugs (enforced in restore + tests).
- `content/ar/catalog-cms.json` sha256 unchanged on this branch: `040e4ae0919537b71986cdf353432c2d3ade6fc6869106a89ad74ff4f3c2fb6f`

## Added hospitals

- `lokmanya-hospital-chinchwad`
- `lokmanya-hospital-nigdi`
- `lokmanya-hospital-sb-road`
- `manipal-hospitals-baner`
- `sahyadri-super-speciality-hospital-deccan-gymkhana`
- `sahyadri-super-speciality-hospital-hadapsar`
- `sahyadri-super-speciality-hospital-nagar-road`

## Doctors without images (17, intentional)

- `dr-amit-bhatt`
- `dr-amit-pande`
- `dr-borde-mandar-deepak`
- `dr-chandrakant-upadhyay`
- `dr-chetan-padghan`
- `dr-gajanan-chaudhari`
- `dr-jignesh-taswala`
- `dr-mamta-parade`
- `dr-pranav-more`
- `dr-prashant-chandrakant-mundhe`
- `dr-rahul-prakash-wagh`
- `dr-reshma-kshirsagar`
- `dr-satish-sawant`
- `dr-shardul-soman`
- `dr-shivani-baheti`
- `dr-shivprakash-mehta`
- `dr-yash-surendrakumar-mankoskar`

## Source

Records and images taken from `release/stage4-rsc-prod` **by slug copy only** — the release branch was not merged.

