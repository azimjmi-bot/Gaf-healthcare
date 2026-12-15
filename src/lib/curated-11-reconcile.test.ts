import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const curated = JSON.parse(readFileSync(path.join(process.cwd(), "content", "curated-treatments.json"), "utf8")) as {
  treatments: { slug: string; status?: string; relatedTreatmentSlugs?: string[] }[];
};
const meta = JSON.parse(
  readFileSync(path.join(process.cwd(), "docs", "recovery", "curated-11-reconcile-before-after.json"), "utf8"),
) as { slug: string; related_after: string[] }[];

const bySlug = new Map(curated.treatments.map((t) => [t.slug, t]));
const published = new Set(curated.treatments.filter((t) => t.status === "published").map((t) => t.slug));

const congenital = [
  "ventricular-septal-defect-surgery-in-india",
  "coarctation-repair-surgery-in-india",
  "pda-closure-surgery-in-india",
  "arterial-switch-operation-in-india",
  "fontan-procedure-surgery-in-india",
  "glenn-procedure-surgery-in-india",
  "tof-repair-surgery-in-india",
  "asd-closure-surgery-in-india",
];
const neurosurg = ["craniotomy-surgery-in-india", "brain-tumor-surgery-in-india", "spine-tumor-surgery-in-india"];

test("the 11 reconciled treatments keep only published relatedTreatmentSlugs", () => {
  assert.equal(meta.length, 11);
  for (const row of meta) {
    const treatment = bySlug.get(row.slug);
    assert.ok(treatment, row.slug);
    assert.deepEqual(treatment!.relatedTreatmentSlugs, row.related_after);
    for (const related of row.related_after) {
      assert.equal(published.has(related), true, `${row.slug} -> ${related}`);
      assert.notEqual(related, row.slug);
    }
  }
});

test("owner clinical filters removed congenital and neurosurgery cross-links", () => {
  for (const slug of ["cabg-surgery-in-india", "heart-valve-replacement-in-india"] as const) {
    const related = new Set(bySlug.get(slug)!.relatedTreatmentSlugs);
    for (const banned of congenital) assert.equal(related.has(banned), false, `${slug} still has ${banned}`);
    assert.equal(related.has("heart-bypass-surgery-cost-in-india"), true, `${slug} missing bypass cost link`);
  }
  for (const slug of ["breast-cancer-treatment-in-india", "colon-cancer-treatment-in-india"] as const) {
    const related = new Set(bySlug.get(slug)!.relatedTreatmentSlugs);
    for (const banned of neurosurg) assert.equal(related.has(banned), false, `${slug} still has ${banned}`);
  }
});
