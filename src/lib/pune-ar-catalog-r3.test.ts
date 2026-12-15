import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const arCms = JSON.parse(readFileSync(path.join(root, "content", "ar", "catalog-cms.json"), "utf8")) as {
  doctorOverrides: Record<string, Record<string, unknown>>;
  hospitalOverrides: Record<string, Record<string, unknown>>;
};
const ginger = JSON.parse(readFileSync(path.join(root, "src", "data", "ginger-catalog.json"), "utf8")) as {
  doctors: { slug: string; city?: string; image?: string }[];
  hospitals: { slug: string; city?: string }[];
};
const inventory = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "pune-ar-recovery-r1-inventory.json"), "utf8"),
) as {
  doctors: { slug: string }[];
  doctors_without_image_field: string[];
  hospitals: { slug: string }[];
};
const beforeAfter = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "pune-ar-catalog-r3-before-after.json"), "utf8"),
) as {
  before: { doctorOverrides: number; hospitalOverrides: number; sha256: string };
  after: {
    doctorOverrides: number;
    hospitalOverrides: number;
    sha256: string;
    restored_doctor_slugs: string[];
    restored_hospital_slugs: string[];
    shared_diff_slugs_unchanged: string[];
    name_maps: Record<string, { added: string[] }>;
  };
  known_unresolved_r7_shared_diffs: string[];
};

function isPune(city: string | undefined) {
  return (city || "").toLowerCase().includes("pune");
}

function hasText(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

test("R3 Arabic overlays reach at least 2602 doctors and 49 hospitals with unique keys", () => {
  assert.ok(Object.keys(arCms.doctorOverrides).length >= 2602);
  assert.ok(Object.keys(arCms.hospitalOverrides).length >= 49);
  assert.equal(Object.keys(arCms.doctorOverrides).length, new Set(Object.keys(arCms.doctorOverrides)).size);
  assert.equal(Object.keys(arCms.hospitalOverrides).length, new Set(Object.keys(arCms.hospitalOverrides)).size);
});

test("R3 restores all 202 Pune doctor and 7 Pune hospital overlays from the R1 inventory", () => {
  for (const row of inventory.doctors) {
    const patch = arCms.doctorOverrides[row.slug];
    assert.ok(patch, row.slug);
    assert.equal(patch.status, "published");
    assert.ok(hasText(patch.name) && hasText(patch.title) && hasText(patch.bio), row.slug);
  }
  for (const row of inventory.hospitals) {
    const patch = arCms.hospitalOverrides[row.slug];
    assert.ok(patch, row.slug);
    assert.equal(patch.status, "published");
    assert.ok(hasText(patch.bio) || hasText(patch.summary), row.slug);
  }
  assert.equal(beforeAfter.after.restored_doctor_slugs.length, 202);
  assert.equal(beforeAfter.after.restored_hospital_slugs.length, 7);
});

test("English catalogue stays at 2602/49 and 17 intentional missing images stay empty", () => {
  assert.equal(ginger.doctors.length, 2602);
  assert.equal(ginger.hospitals.length, 49);
  assert.equal(ginger.doctors.filter((d) => isPune(d.city)).length, 202);
  assert.equal(ginger.hospitals.filter((h) => isPune(h.city)).length, 7);
  const empty = ginger.doctors.filter((d) => isPune(d.city) && !(d.image || "").trim()).map((d) => d.slug).sort();
  assert.deepEqual(empty, inventory.doctors_without_image_field.sort());
});

test("R3 keeps the 16 known shared-record differences deferred to R7", () => {
  assert.equal(beforeAfter.known_unresolved_r7_shared_diffs.length, 16);
  assert.deepEqual(
    beforeAfter.after.shared_diff_slugs_unchanged.sort(),
    beforeAfter.known_unresolved_r7_shared_diffs.sort(),
  );
  assert.notEqual(beforeAfter.before.sha256, beforeAfter.after.sha256);
  assert.equal(
    createHash("sha256").update(readFileSync(path.join(root, "content", "ar", "catalog-cms.json"))).digest("hex"),
    beforeAfter.after.sha256,
  );
});

test("newly added Arabic name-map values have no Latin or Cyrillic letters", () => {
  const review = JSON.parse(
    readFileSync(path.join(root, "docs", "recovery", "pune-ar-catalog-r3-name-map-review.json"), "utf8"),
  ) as {
    name_map_fix: { slug: string; after: string };
    newly_added_name_map_script_exceptions_after_fix: unknown[];
    catalogue_overlay_exceptions_reported_not_changed: { slug: string }[];
    catalogue_overlay_hygiene_applied?: { slug: string };
    scanned_added_arabic_values?: number;
  };
  assert.equal(review.name_map_fix.slug, "dr-bhushan-s-bhalgat");
  assert.equal(review.name_map_fix.after, "د. بهوشان س بهالغات");
  assert.deepEqual(review.newly_added_name_map_script_exceptions_after_fix, []);
  // Overlay Cyrillic cleared in post-R3 hygiene PR (name/imageAlt/bio only).
  assert.equal(review.catalogue_overlay_exceptions_reported_not_changed.length, 0);
  assert.equal(review.catalogue_overlay_hygiene_applied?.slug, "dr-bhushan-s-bhalgat");

  const surgical = JSON.parse(
    readFileSync(path.join(root, "src", "data", "surgical-oncologist-names-ar.json"), "utf8"),
  ) as Record<string, string>;
  assert.equal(surgical["dr-bhushan-s-bhalgat"], "د. بهوشان س بهالغات");
  assert.doesNotMatch(surgical["dr-bhushan-s-bhalgat"], /[A-Za-z\u0400-\u04FF]/);

  const latinOrCyrillic = /[A-Za-z\u0400-\u04FF]/;
  const exceptions: { file: string; slug: string; value: string }[] = [];
  let scanned = 0;
  for (const [file, meta] of Object.entries(beforeAfter.after.name_maps)) {
    const data = JSON.parse(readFileSync(path.join(root, file), "utf8")) as Record<
      string,
      string | { ar?: string; en?: string }
    >;
    for (const slug of meta.added) {
      const raw = data[slug];
      const value = typeof raw === "string" ? raw : raw?.ar;
      assert.ok(typeof value === "string" && value.trim().length > 0, `${file}:${slug}`);
      scanned += 1;
      if (latinOrCyrillic.test(value)) {
        exceptions.push({ file, slug, value });
      }
    }
  }
  assert.equal(scanned, 29);
  assert.deepEqual(exceptions, review.newly_added_name_map_script_exceptions_after_fix);
});
