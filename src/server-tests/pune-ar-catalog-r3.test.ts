import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { doctorsForLocale, hospitalsForLocale } from "@/lib/locale-catalog";
import {
  localePageState,
  localePathIsPublished,
  publishedLocalesForPath,
} from "@/lib/i18n/locale-publication";
import { buildLocaleSitemap } from "@/lib/i18n/sitemap-entries";
import { canonicalFacetPath } from "@/lib/i18n/facet-canonical";
import { taxonomyLabel } from "@/lib/i18n/taxonomy-labels";

const inventory = JSON.parse(
  readFileSync(join(process.cwd(), "docs/recovery/pune-ar-recovery-r1-inventory.json"), "utf8"),
) as {
  doctors: { slug: string }[];
  hospitals: { slug: string }[];
};

test("Arabic locale catalog includes all Pune doctors and hospitals after R3", () => {
  const arDoctors = new Set(doctorsForLocale("ar").map((d) => d.slug));
  const arHospitals = new Set(hospitalsForLocale("ar").map((h) => h.slug));
  assert.equal(doctorsForLocale("ar").length, 2602);
  assert.equal(hospitalsForLocale("ar").length, 49);
  for (const row of inventory.doctors) assert.ok(arDoctors.has(row.slug), row.slug);
  for (const row of inventory.hospitals) assert.ok(arHospitals.has(row.slug), row.slug);
});

test("Pune doctor and hospital profile routes are published in English and Arabic", () => {
  for (const row of inventory.hospitals) {
    assert.equal(localePageState("en", `/hospitals/${row.slug}`), "published", row.slug);
    assert.equal(localePageState("ar", `/hospitals/${row.slug}`), "published", row.slug);
  }
  for (const row of inventory.doctors) {
    assert.equal(localePageState("en", `/doctors/${row.slug}`), "published", row.slug);
    assert.equal(localePageState("ar", `/doctors/${row.slug}`), "published", row.slug);
  }
});

test("Pune city facets publish and Arabic taxonomy label is present", () => {
  assert.equal(taxonomyLabel("Pune", "ar"), "بونه");
  for (const path of ["/doctors/india/pune", "/hospitals/india/pune"]) {
    assert.equal(localePageState("en", path), "published", path);
    assert.equal(localePageState("ar", path), "published", path);
  }
});

test("hreflang includes Arabic for restored Pune profile routes", () => {
  const hospitalPath = `/hospitals/${inventory.hospitals[0]!.slug}`;
  const doctorPath = `/doctors/${inventory.doctors[0]!.slug}`;
  for (const path of [hospitalPath, doctorPath]) {
    assert.equal(localePathIsPublished("ar", path), true, path);
    const locales = publishedLocalesForPath(path);
    assert.ok(locales.includes("en"), `${path} en`);
    assert.ok(locales.includes("ar"), `${path} ar`);
  }
});

test("Arabic city-facet hreflang includes ar for public lowercase Pune paths (R4)", () => {
  // R4: casing-only prettyCatalogPath reformatting must not drop Arabic from
  // publishedLocalesForPath. See src/server-tests/pune-seo-hreflang-r4.test.ts.
  for (const path of ["/doctors/india/pune", "/hospitals/india/pune"]) {
    assert.equal(localePageState("ar", path), "published", path);
    assert.equal(canonicalFacetPath(path, "ar"), path, path);
    assert.ok(publishedLocalesForPath(path).includes("ar"), path);
  }
});

test("Arabic sitemap lists all restored Pune doctor and hospital profiles plus city facets", () => {
  const urls = buildLocaleSitemap("ar").map((entry) => entry.url);
  assert.ok(urls.some((url) => /\/ar\/doctors\/india\/pune$/i.test(url) || /\/doctors\/india\/pune$/i.test(url)));
  assert.ok(urls.some((url) => /\/ar\/hospitals\/india\/pune$/i.test(url) || /\/hospitals\/india\/pune$/i.test(url)));
  for (const row of inventory.hospitals) {
    assert.ok(urls.some((url) => url.includes(`/hospitals/${row.slug}`)), row.slug);
  }
  for (const row of inventory.doctors) {
    assert.ok(urls.some((url) => url.includes(`/doctors/${row.slug}`)), row.slug);
  }
});
