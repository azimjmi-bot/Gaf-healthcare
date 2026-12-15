# IVF hub feature image: licensing and suitability

Applies to PR #79 (`ivf-treatment-in-india`).

## What the temporary image is

- Path in PR: `/uploads/treatments/ivf-treatment-in-india.webp`
- Byte-identical to `/uploads/articles/young-women-fertility-visual.webp`
- CMS media record (main `content/cms.json`):
  - `id`: `media_breast-cancer-in-young-women-treatment-india_young_women_fertility_visual_webp`
  - `alt`: “Fertility-preservation consult before breast cancer treatment”
  - `addedAt`: `2026-09-28T01:30:00.000Z`
  - **No** `license`, `credit`, `source`, `attribution`, or rights fields

## Licensing

- The file entered Git via the blog/R2 content reconciliation (#77) as site media
  already served from production uploads.
- The CMS schema for this object does **not** record a stock-licence, photographer
  credit, or generative-AI disclosure.
- For merge review: treat it as **existing GAF site media reused by copy**, not as
  a newly licensed asset. If a stricter rights audit is required before any
  public reuse beyond the original young-women breast-cancer article, hold the
  feature image and ship the page without a hero until a cleared asset exists.

## Suitability for the IVF treatment hub

- The photograph shows a clinician and patient reviewing a reproductive-anatomy
  diagram in a consult setting.
- Original editorial context is **breast-cancer fertility preservation**, not an
  IVF stimulation → retrieval → lab fertilisation → transfer pathway.
- Alt text on the IVF hub was updated to describe the consult photo accurately,
  but the asset is still a **temporary stand-in**. It is not an IVF-cycle
  illustration and should not be treated as clinical pathway education art.

## Follow-up (separate from #79)

Prepare a proper IVF-cycle educational illustration (stimulation, egg retrieval,
laboratory fertilisation, embryo transfer) and matching pathway/recovery diagrams
under `public/uploads/treatments/` (or `public/images/cost/infertility-ivf/` if
cost pages need the same set). Do **not** invent medical claims in captions.
Track as a separate content/design task after #79 merges; not blocking the hub
slug itself if the owner accepts a temporary consult photo or an empty hero.
