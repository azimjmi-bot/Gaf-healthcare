import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const curated = JSON.parse(readFileSync(path.join(process.cwd(), "content", "curated-treatments.json"), "utf8")) as {
  treatments: { slug: string; status?: string; relatedTreatmentSlugs?: string[] }[];
};
const meta = JSON.parse(
  readFileSync(path.join(process.cwd(), "docs", "recovery", "curated-11-reconcile-before-after.json"), "utf8"),
) as { slug: string; related_merged: string[] }[];

const bySlug = new Map(curated.treatments.map((t) => [t.slug, t]));
const published = new Set(curated.treatments.filter((t) => t.status === "published").map((t) => t.slug));

test("the 11 reconciled treatments keep only published relatedTreatmentSlugs", () => {
  assert.equal(meta.length, 11);
  for (const row of meta) {
    const treatment = bySlug.get(row.slug);
    assert.ok(treatment, row.slug);
    assert.deepEqual(treatment.relatedTreatmentSlugs, row.related_merged);
    for (const related of row.related_merged) {
      assert.equal(published.has(related), true, `${row.slug} -> ${related}`);
      assert.notEqual(related, row.slug);
    }
  }
});
