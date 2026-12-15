import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { doctorsPath, hospitalsPath } from "@/lib/catalog-links";
import { canonicalFacetPath } from "@/lib/i18n/facet-canonical";
import {
  localePageState,
  localePathIsPublished,
  publishedLocalesForPath,
} from "@/lib/i18n/locale-publication";
import { localizedAbsoluteUrl, withLocaleMetadata } from "@/lib/i18n/metadata";
import { lowercaseCatalogPath } from "@/lib/i18n/path";
import { buildLocaleSitemap } from "@/lib/i18n/sitemap-entries";
import { doctorsForLocale, hospitalsForLocale } from "@/lib/locale-catalog";
import { LOCALES } from "@/lib/i18n/languages";

const inventory = JSON.parse(
  readFileSync(join(process.cwd(), "docs/recovery/pune-ar-recovery-r1-inventory.json"), "utf8"),
) as {
  doctors: { slug: string }[];
  hospitals: { slug: string }[];
};

const CITY_DOCTOR_TITLE = doctorsPath({ destination: "India", city: "Pune" });
const CITY_HOSPITAL_TITLE = hospitalsPath({ destination: "India", city: "Pune" });
const CITY_DOCTOR_PUBLIC = lowercaseCatalogPath(CITY_DOCTOR_TITLE);
const CITY_HOSPITAL_PUBLIC = lowercaseCatalogPath(CITY_HOSPITAL_TITLE);

function languagesOf(path: string, locale: "en" | "ar") {
  return withLocaleMetadata({ title: "t" }, path, locale, LOCALES).alternates?.languages ?? {};
}

function canonicalOf(path: string, locale: "en" | "ar") {
  return withLocaleMetadata({ title: "t" }, path, locale, LOCALES).alternates?.canonical;
}

test("Pune city facets stay self-canonical under Title Case and public lowercase paths", () => {
  for (const path of [CITY_DOCTOR_TITLE, CITY_DOCTOR_PUBLIC, CITY_HOSPITAL_TITLE, CITY_HOSPITAL_PUBLIC]) {
    assert.equal(localePageState("en", path), "published", path);
    assert.equal(localePageState("ar", path), "published", path);
    assert.equal(canonicalFacetPath(path, "en"), path, `en canonical ${path}`);
    assert.equal(canonicalFacetPath(path, "ar"), path, `ar canonical ${path}`);
    assert.deepEqual(publishedLocalesForPath(path).sort(), ["ar", "en"], path);
  }
  assert.equal(CITY_DOCTOR_PUBLIC, "/doctors/india/pune");
  assert.equal(CITY_HOSPITAL_PUBLIC, "/hospitals/india/pune");
});

test("Pune city facets emit reciprocal EN↔AR hreflang for public and Title Case paths", () => {
  for (const path of [CITY_DOCTOR_PUBLIC, CITY_DOCTOR_TITLE, CITY_HOSPITAL_PUBLIC, CITY_HOSPITAL_TITLE]) {
    const enLang = languagesOf(path, "en");
    const arLang = languagesOf(path, "ar");
    const expectedEn = localizedAbsoluteUrl(path, "en");
    const expectedAr = localizedAbsoluteUrl(path, "ar");

    assert.equal(canonicalOf(path, "en"), expectedEn, `en canonical ${path}`);
    assert.equal(canonicalOf(path, "ar"), expectedAr, `ar canonical ${path}`);
    assert.equal(enLang.en, expectedEn, path);
    assert.equal(enLang.ar, expectedAr, path);
    assert.equal(enLang["x-default"], expectedEn, path);
    assert.equal(arLang.en, expectedEn, path);
    assert.equal(arLang.ar, expectedAr, path);
    assert.equal(arLang["x-default"], expectedEn, path);
  }
});

test("all 202 Pune doctor profiles publish with reciprocal EN↔AR hreflang", () => {
  assert.equal(inventory.doctors.length, 202);
  const arSlugs = new Set(doctorsForLocale("ar").map((d) => d.slug));
  for (const row of inventory.doctors) {
    const path = `/doctors/${row.slug}`;
    assert.ok(arSlugs.has(row.slug), row.slug);
    assert.equal(localePathIsPublished("en", path), true, row.slug);
    assert.equal(localePathIsPublished("ar", path), true, row.slug);
    assert.equal(canonicalFacetPath(path, "ar"), path, row.slug);
    const locales = publishedLocalesForPath(path);
    assert.ok(locales.includes("en") && locales.includes("ar"), row.slug);
    const enLang = languagesOf(path, "en");
    const arLang = languagesOf(path, "ar");
    assert.equal(enLang.ar, localizedAbsoluteUrl(path, "ar"), row.slug);
    assert.equal(arLang.en, localizedAbsoluteUrl(path, "en"), row.slug);
  }
});

test("all 7 Pune hospital profiles publish with reciprocal EN↔AR hreflang", () => {
  assert.equal(inventory.hospitals.length, 7);
  const arSlugs = new Set(hospitalsForLocale("ar").map((h) => h.slug));
  for (const row of inventory.hospitals) {
    const path = `/hospitals/${row.slug}`;
    assert.ok(arSlugs.has(row.slug), row.slug);
    assert.equal(localePathIsPublished("en", path), true, row.slug);
    assert.equal(localePathIsPublished("ar", path), true, row.slug);
    assert.equal(canonicalFacetPath(path, "ar"), path, row.slug);
    const locales = publishedLocalesForPath(path);
    assert.ok(locales.includes("en") && locales.includes("ar"), row.slug);
    const enLang = languagesOf(path, "en");
    const arLang = languagesOf(path, "ar");
    assert.equal(enLang.ar, localizedAbsoluteUrl(path, "ar"), row.slug);
    assert.equal(arLang.en, localizedAbsoluteUrl(path, "en"), row.slug);
  }
});

test("EN and AR sitemaps list Pune city facets and all 202/7 profile URLs matching public canonicals", () => {
  const enUrls = buildLocaleSitemap("en").map((entry) => entry.url);
  const arUrls = buildLocaleSitemap("ar").map((entry) => entry.url);

  for (const path of [CITY_DOCTOR_PUBLIC, CITY_HOSPITAL_PUBLIC]) {
    assert.ok(enUrls.includes(localizedAbsoluteUrl(path, "en")), `en sitemap ${path}`);
    assert.ok(arUrls.includes(localizedAbsoluteUrl(path, "ar")), `ar sitemap ${path}`);
  }

  for (const row of inventory.doctors) {
    const path = `/doctors/${row.slug}`;
    assert.ok(enUrls.includes(localizedAbsoluteUrl(path, "en")), `en ${row.slug}`);
    assert.ok(arUrls.includes(localizedAbsoluteUrl(path, "ar")), `ar ${row.slug}`);
  }
  for (const row of inventory.hospitals) {
    const path = `/hospitals/${row.slug}`;
    assert.ok(enUrls.includes(localizedAbsoluteUrl(path, "en")), `en ${row.slug}`);
    assert.ok(arUrls.includes(localizedAbsoluteUrl(path, "ar")), `ar ${row.slug}`);
  }

  assert.equal(new Set(enUrls).size, enUrls.length, "en sitemap duplicates");
  assert.equal(new Set(arUrls).size, arUrls.length, "ar sitemap duplicates");
});
