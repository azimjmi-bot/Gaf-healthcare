import { breastConservingSurgery } from "./breast-conserving-surgery-lumpectomy";
import { breastReconstruction } from "./breast-reconstruction";
import { colectomy } from "./colectomy";
import { esophagectomy } from "./esophagectomy";
import { gastrectomy } from "./gastrectomy";
import { liverResection } from "./liver-resection-hepatectomy";
import { mastectomy } from "./mastectomy";
import { nippleSparingMastectomy } from "./nipple-sparing-mastectomy";
import { oncoplasticBreastSurgery } from "./oncoplastic-breast-surgery";
import { rectalCancerSurgery } from "./rectal-cancer-surgery";
import { sentinelLymphNodeBiopsy } from "./sentinel-lymph-node-biopsy";
import { whippleProcedure } from "./whipple-procedure";
import { pancreaticSurgery } from "./pancreatic-surgery";
import { cytoreductiveSurgery } from "./cytoreductive-surgery";
import { cytoreductiveSurgeryWithHipec } from "./cytoreductive-surgery-with-hipec";
import { pipac } from "./pipac";
import { ovarianCancerCytoreductiveSurgery } from "./ovarian-cancer-cytoreductive-surgery";
import { asdClosure } from "./asd-closure-atrial-septal-defect";
import { pediatricCardiacSurgeryArticlesBySlug } from "./pediatric-cardiac-surgery";
import { orthopedicsArticlesBySlug } from "./orthopedics";
import { spineSurgeryArticlesBySlug } from "./spine-surgery";
import { pediatricOrthopaedicArticlesBySlug } from "./pediatric-orthopaedic";
import { radiationOncologyArticlesBySlug } from "./radiation-oncology";
import { medicalOncologyArticlesBySlug } from "./medical-oncology";
import { hematologyExclusiveArticlesBySlug } from "./hematology";
import { pediatricHematologyArticlesBySlug } from "./pediatric-hematology";
import { cardiacSurgeryArticlesBySlug } from "./cardiac-surgery";
import { bariatricSurgeryArticlesBySlug } from "./bariatric-surgery";
import { cosmeticSurgeryArticlesBySlug } from "./cosmetic-surgery";
import { cardiologyArticlesBySlug } from "./cardiology";
import { entArticlesBySlug } from "./ent";
import { gastroenterologyArticlesBySlug } from "./gastroenterology";
import { gynecologyArticlesBySlug } from "./gynecology";
import { dentistryArticlesBySlug } from "./dentistry";
import { infertilityArticlesBySlug } from "./infertility-ivf";
import { nephrologyArticlesBySlug } from "./nephrology";
import { neurologyArticlesBySlug } from "./neurology";
import { neurosurgeryArticlesBySlug } from "./neurosurgery";
import { ophthalmologyArticlesBySlug } from "./ophthalmology";
import { pulmonologyArticlesBySlug } from "./pulmonology";
import { surgicalGastroenterologyArticlesBySlug } from "./surgical-gastroenterology";
import { surgicalOncologyArticlesBySlug } from "./surgical-oncology";
import { urologyArticlesBySlug } from "./urology";
import type { CostArticle } from "./types";

export type { CostArticle } from "./types";

/**
 * Long-form cost articles, keyed by treatment slug. A procedure without an entry
 * keeps the default cost-sheet rendering, so this registry grows one procedure at
 * a time without touching the route.
 *
 * Hostinger and local `next build` load this module graph. The Cloudflare build
 * (`GAF_CF_BUILD=1`) substitutes `external-registry.ts` via webpack so the
 * Worker keeps only a packed asset plus a small LRU of parsed articles.
 */
export const costArticles: Record<string, CostArticle> = {
  [asdClosure.slug]: asdClosure,
  ...pediatricCardiacSurgeryArticlesBySlug,
  ...orthopedicsArticlesBySlug,
  ...spineSurgeryArticlesBySlug,
  ...pediatricOrthopaedicArticlesBySlug,
  ...radiationOncologyArticlesBySlug,
  ...medicalOncologyArticlesBySlug,
  ...hematologyExclusiveArticlesBySlug,
  ...pediatricHematologyArticlesBySlug,
  ...cardiacSurgeryArticlesBySlug,
  ...bariatricSurgeryArticlesBySlug,
  ...cosmeticSurgeryArticlesBySlug,
  ...cardiologyArticlesBySlug,
  ...entArticlesBySlug,
  ...gastroenterologyArticlesBySlug,
  ...gynecologyArticlesBySlug,
  ...dentistryArticlesBySlug,
  ...infertilityArticlesBySlug,
  ...surgicalGastroenterologyArticlesBySlug,
  ...surgicalOncologyArticlesBySlug,
  ...neurosurgeryArticlesBySlug,
  ...nephrologyArticlesBySlug,
  ...neurologyArticlesBySlug,
  ...ophthalmologyArticlesBySlug,
  ...pulmonologyArticlesBySlug,
  ...urologyArticlesBySlug,
  [breastConservingSurgery.slug]: breastConservingSurgery,
  [breastReconstruction.slug]: breastReconstruction,
  [colectomy.slug]: colectomy,
  [esophagectomy.slug]: esophagectomy,
  [gastrectomy.slug]: gastrectomy,
  [liverResection.slug]: liverResection,
  [mastectomy.slug]: mastectomy,
  [nippleSparingMastectomy.slug]: nippleSparingMastectomy,
  [oncoplasticBreastSurgery.slug]: oncoplasticBreastSurgery,
  [rectalCancerSurgery.slug]: rectalCancerSurgery,
  [sentinelLymphNodeBiopsy.slug]: sentinelLymphNodeBiopsy,
  [whippleProcedure.slug]: whippleProcedure,
  [pancreaticSurgery.slug]: pancreaticSurgery,
  [cytoreductiveSurgery.slug]: cytoreductiveSurgery,
  [cytoreductiveSurgeryWithHipec.slug]: cytoreductiveSurgeryWithHipec,
  [pipac.slug]: pipac,
  [ovarianCancerCytoreductiveSurgery.slug]: ovarianCancerCytoreductiveSurgery,
};

export function getCostArticle(slug: string): CostArticle | undefined {
  return costArticles[slug];
}

/** Hostinger articles are already parsed. Presence is the same map the renderer reads. */
export function hasCostArticle(slug: string): boolean {
  return getCostArticle(slug) !== undefined;
}
