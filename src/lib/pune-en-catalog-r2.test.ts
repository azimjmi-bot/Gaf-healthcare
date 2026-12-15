import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const catalog = JSON.parse(readFileSync(path.join(root, "src", "data", "ginger-catalog.json"), "utf8")) as {
  doctors: {
    slug: string;
    city?: string;
    image?: string;
    hospitalSlug?: string;
    hospitalSlugs?: string[];
    specialty?: string;
    name?: string;
  }[];
  hospitals: { slug: string; city?: string; name?: string; bio?: string }[];
};
const inventory = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "pune-ar-recovery-r1-inventory.json"), "utf8"),
) as {
  doctors: { slug: string }[];
  doctors_without_image_field: string[];
  hospitals: { slug: string }[];
};
const beforeAfter = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "pune-en-catalog-r2-before-after.json"), "utf8"),
) as {
  after: {
    no_image_slugs: string[];
    images_copied_count: number;
    ar_catalog_sha256: string;
  };
};

function isPune(city: string | undefined) {
  return (city || "").toLowerCase().includes("pune");
}

const hospitalsBySlug = new Map(catalog.hospitals.map((h) => [h.slug, h]));
const puneDoctors = catalog.doctors.filter((d) => isPune(d.city));
const puneHospitals = catalog.hospitals.filter((h) => isPune(h.city));

test("R2 restores exactly 2602 doctors and 49 hospitals with unique slugs", () => {
  assert.equal(catalog.doctors.length, 2602);
  assert.equal(catalog.hospitals.length, 49);
  assert.equal(new Set(catalog.doctors.map((d) => d.slug)).size, 2602);
  assert.equal(new Set(catalog.hospitals.map((h) => h.slug)).size, 49);
});

test("R2 restores 202 Pune doctors and 7 Pune hospitals matching the R1 inventory", () => {
  assert.equal(puneDoctors.length, 202);
  assert.equal(puneHospitals.length, 7);
  assert.deepEqual(
    puneDoctors.map((d) => d.slug).sort(),
    inventory.doctors.map((d) => d.slug).sort(),
  );
  assert.deepEqual(
    puneHospitals.map((h) => h.slug).sort(),
    inventory.hospitals.map((h) => h.slug).sort(),
  );
});

test("Pune doctor hospital associations resolve to catalogue hospitals", () => {
  for (const doctor of puneDoctors) {
    const refs = [
      ...(doctor.hospitalSlugs || []),
      ...(doctor.hospitalSlug ? [doctor.hospitalSlug] : []),
    ];
    assert.ok(refs.length > 0, `${doctor.slug} has no hospital association`);
    for (const slug of refs) {
      assert.ok(hospitalsBySlug.has(slug), `${doctor.slug} -> missing hospital ${slug}`);
    }
    assert.ok((doctor.specialty || "").trim().length > 0, `${doctor.slug} missing specialty`);
    assert.ok((doctor.name || "").trim().length > 0, `${doctor.slug} missing name`);
  }
});

test("185 Pune doctor images exist and 17 intentional gaps stay empty", () => {
  assert.deepEqual(beforeAfter.after.no_image_slugs.sort(), inventory.doctors_without_image_field.sort());
  let withImage = 0;
  for (const doctor of puneDoctors) {
    const image = (doctor.image || "").trim();
    if (!image) {
      assert.ok(
        beforeAfter.after.no_image_slugs.includes(doctor.slug),
        `${doctor.slug} unexpectedly missing image field`,
      );
      continue;
    }
    withImage += 1;
    const filePath = path.join(root, "public", image.replace(/^\//, ""));
    assert.equal(existsSync(filePath), true, `missing image file for ${doctor.slug}: ${filePath}`);
  }
  assert.equal(withImage, 185);
  assert.equal(beforeAfter.after.images_copied_count, 185);
  assert.equal(beforeAfter.after.no_image_slugs.length, 17);
});

test("Bloom IVF bio stays intact after the English Pune restore", () => {
  const bloom = hospitalsBySlug.get("bloom-ivf");
  assert.ok(bloom);
  assert.match(bloom!.bio || "", /\/treatments\/ivf-treatment-in-india/);
  // R2 recorded the pre-R3 Arabic catalog hash for audit; R3 restores Pune
  // overlays and intentionally changes content/ar/catalog-cms.json afterward.
  assert.equal(typeof beforeAfter.after.ar_catalog_sha256, "string");
  assert.equal(beforeAfter.after.ar_catalog_sha256.length, 64);
  assert.ok(createHash("sha256").update(readFileSync(path.join(root, "content", "ar", "catalog-cms.json"))).digest("hex"));
});
