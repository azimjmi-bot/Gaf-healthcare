import assert from "node:assert/strict";
import test from "node:test";
import { doctors } from "@/lib/doctors";
import { hospitalListingIsIndexable, paginateHospitals } from "@/lib/hospitals";
import { hospitals } from "@/lib/data";
import { readCatalogPage } from "@/lib/catalog-options";
import { costsFilterPath } from "@/lib/catalog-links";
import { parsePrettyCatalogSegments } from "@/lib/pretty-catalog-path";
import { facetCandidatePaths, publishedFacetPaths } from "@/lib/i18n/facet-candidates";
import {
  localePageState,
  localePathIsPublished,
  publishedLocalesForPath,
} from "@/lib/i18n/locale-publication";
import { LOCALES } from "@/lib/i18n/languages";
import {
  localizedAbsoluteUrl,
  withLocaleMetadata,
  withNoindexFollow,
  withoutHreflang,
} from "@/lib/i18n/metadata";
import { buildLocaleSitemap } from "@/lib/i18n/sitemap-entries";
import { getPost } from "@/lib/blogs";
import {
  doctorRelatedProcedures,
  doctorRelatedTreatmentsHeading,
  relatedCostTreatments,
  relatedDoctorBlogs,
} from "@/lib/doctor-discovery";

const CITY_SPECIALTY = "/costs/India/Mumbai/Cardiology";
const CITY_SPECIALTY_PUBLIC = "/costs/india/mumbai/cardiology";
const NATIONAL_SPECIALTY = "/costs/India/Cardiology";
const CITY_ONLY = "/costs/India/Mumbai";
const NATIONAL_PROCEDURE = "/costs/India/Cardiology/Coronary-Angioplasty-Stenting";
const CITY_PROCEDURE = "/costs/India/Mumbai/Cardiology/Coronary-Angioplasty-Stenting";

function languagesOf(path: string, locale: "en" | "ar", robots?: { index: boolean; follow: boolean }) {
  return (
    withLocaleMetadata(robots ? { robots } : { title: "t" }, path, locale, LOCALES).alternates
      ?.languages ?? {}
  );
}

function arabicCitySpecialtyPaths() {
  return facetCandidatePaths().filter((path) => {
    if (!path.startsWith("/costs/")) return false;
    const query = parsePrettyCatalogSegments(path.split("/").filter(Boolean).slice(1));
    return Boolean(query?.city && query.specialty && !query.procedure);
  });
}

test("Arabic city-specialty cost pages stay noindex and leave the Arabic sitemap", () => {
  const paths = arabicCitySpecialtyPaths();
  assert.equal(paths.length, 150);
  for (const path of paths) {
    assert.equal(localePageState("ar", path), "noindex", path);
    assert.equal(localePathIsPublished("ar", path), false, path);
  }

  const sitemap = buildLocaleSitemap("ar").map((row) => decodeURIComponent(new URL(row.url).pathname));
  const listed = sitemap.filter((path) =>
    /^\/ar\/costs\/india\/(delhi-ncr|mumbai|bengaluru|chennai|hyderabad|pune)\/[^/]+$/.test(path),
  );
  assert.deepEqual(listed, []);

  assert.equal(localePathIsPublished("ar", NATIONAL_SPECIALTY), true);
  assert.equal(localePathIsPublished("ar", CITY_ONLY), true);
  assert.equal(localePathIsPublished("ar", NATIONAL_PROCEDURE), true);
  assert.equal(localePageState("ar", CITY_PROCEDURE), "noindex");
  assert.ok(publishedFacetPaths("ar").includes(NATIONAL_SPECIALTY));
  assert.ok(
    buildLocaleSitemap("ar").some((row) => row.url === localizedAbsoluteUrl(NATIONAL_SPECIALTY, "ar")),
  );
  assert.ok(
    buildLocaleSitemap("en").some((row) => row.url === localizedAbsoluteUrl(CITY_ONLY, "en")),
  );
});

test("Arabic city-specialty cost pages emit noindex robots and no hreflang", () => {
  const meta = withLocaleMetadata({ title: "t" }, CITY_SPECIALTY, "ar", LOCALES);
  assert.deepEqual(meta.robots, { index: false, follow: true });
  assert.equal(meta.alternates?.canonical, localizedAbsoluteUrl(CITY_SPECIALTY, "ar"));
  assert.deepEqual(meta.alternates?.languages, {});
  assert.deepEqual(publishedLocalesForPath(CITY_SPECIALTY), ["en"]);

  const englishIndexable = withLocaleMetadata({ title: "t" }, NATIONAL_SPECIALTY, "en", LOCALES);
  assert.equal(englishIndexable.alternates?.languages?.ar, localizedAbsoluteUrl(NATIONAL_SPECIALTY, "ar"));

  const englishCitySpecialty = withLocaleMetadata(
    { title: "t", robots: { index: false, follow: true } },
    CITY_SPECIALTY,
    "en",
    LOCALES,
  );
  assert.deepEqual(englishCitySpecialty.robots, { index: false, follow: true });
  assert.deepEqual(englishCitySpecialty.alternates?.languages, {});
});

test("non-radiation doctor profiles do not advertise radiation treatment sections", () => {
  const cardiologist = doctors.find((doctor) => doctor.slug === "dr-ashok-seth");
  const orthopedist = doctors.find((doctor) => doctor.slug === "dr-aashish-arbat");
  const radiation = doctors.find((doctor) => doctor.specialtySlug === "radiation-oncology");
  assert.ok(cardiologist && orthopedist && radiation);

  assert.notEqual(doctorRelatedTreatmentsHeading(cardiologist), "Related radiation treatments");
  assert.notEqual(doctorRelatedTreatmentsHeading(orthopedist), "Related radiation treatments");
  assert.equal(doctorRelatedTreatmentsHeading(radiation), "Related radiation treatments");
  assert.ok(doctorRelatedProcedures(radiation).length > 0);
  assert.equal(
    relatedDoctorBlogs(cardiologist).some((row) => /radiation|imrt|brachytherapy/i.test(`${row.slug} ${row.title}`)),
    false,
  );
  assert.equal(
    relatedCostTreatments(orthopedist).some((row) => /imrt|brachytherapy|cyberknife/i.test(row.slug)),
    false,
  );
});

test("hospital pagination keeps page 1 indexable and later pages noindex with a page-1 canonical", () => {
  assert.equal(hospitalListingIsIndexable(1), true);
  assert.equal(hospitalListingIsIndexable(2), false);
  assert.equal(readCatalogPage({}), 1);
  assert.equal(readCatalogPage({ page: "1" }), 1);
  assert.equal(readCatalogPage({ page: "2" }), 2);
  assert.equal(readCatalogPage({ page: "10" }), 10);
  assert.equal(readCatalogPage({ page: ["2"] }), 2);
  for (const page of ["0", "-3", "foo", "", "2abc", "1abc", "2.5", "02", "+2", " 2", "2 "]) {
    assert.equal(readCatalogPage({ page }), 1, page);
  }
  assert.equal(readCatalogPage({ page: ["2abc"] }), 1);
  assert.equal(hospitalListingIsIndexable(readCatalogPage({ page: "2abc" })), true);
  assert.equal(hospitalListingIsIndexable(readCatalogPage({ page: "1abc" })), true);
  assert.equal(hospitalListingIsIndexable(readCatalogPage({ page: "2" })), false);

  const paging = paginateHospitals(hospitals, 2);
  assert.equal(paging.page, 2);
  assert.ok(paging.totalPages >= 2);
  assert.notDeepEqual(
    paginateHospitals(hospitals, 1).items.map((row) => row.slug),
    paging.items.map((row) => row.slug),
  );

  const pageOne = withLocaleMetadata({ title: "Hospitals" }, "/hospitals", "en", LOCALES);
  assert.equal(pageOne.robots, undefined);
  assert.equal(pageOne.alternates?.canonical, "https://gaf.healthcare/hospitals");
  assert.equal(pageOne.alternates?.languages?.en, "https://gaf.healthcare/hospitals");

  const pageTwo = withNoindexFollow(pageOne);
  assert.deepEqual(pageTwo.robots, { index: false, follow: true });
  assert.equal(pageTwo.alternates?.canonical, "https://gaf.healthcare/hospitals");
  assert.deepEqual(pageTwo.alternates?.languages, {});
});

test("noindex and non-canonical URLs emit no hreflang, while valid pairs stay reciprocal", () => {
  const paginatedDoctors = withNoindexFollow(
    withLocaleMetadata({ title: "Doctors" }, "/doctors", "en", LOCALES),
  );
  assert.deepEqual(paginatedDoctors.alternates?.languages, {});

  const followUp = getPost("breast-cancer-follow-up-tests", "en");
  assert.ok(followUp);
  assert.equal(followUp.allowIndex, false);
  assert.equal(localePageState("en", "/blogs/breast-cancer-follow-up-tests"), "noindex");
  const englishBlog = withLocaleMetadata(
    { title: followUp.seoTitle, robots: { index: false, follow: true } },
    "/blogs/breast-cancer-follow-up-tests",
    "en",
    LOCALES,
  );
  assert.deepEqual(englishBlog.alternates?.languages, {});
  assert.equal(publishedLocalesForPath("/blogs/breast-cancer-follow-up-tests").includes("en"), false);

  const arabicFollowUp = getPost("breast-cancer-follow-up-tests", "ar");
  if (arabicFollowUp?.allowIndex) {
    const arabicBlog = withLocaleMetadata(
      { title: arabicFollowUp.seoTitle },
      "/blogs/breast-cancer-follow-up-tests",
      "ar",
      LOCALES,
    );
    assert.equal(
      arabicBlog.alternates?.languages?.en,
      undefined,
      "Arabic twin must not advertise a noindex English article",
    );
  }

  const alias = withoutHreflang(
    withLocaleMetadata({ title: "EBRT" }, "/costs/India/Radiation-Oncology/External-Beam-Radiotherapy-EBRT", "en", LOCALES),
  );
  assert.equal(
    alias.alternates?.canonical,
    localizedAbsoluteUrl("/costs/India/Radiation-Oncology/External-Beam-Radiotherapy-EBRT", "en"),
  );
  assert.deepEqual(alias.alternates?.languages, {});

  for (const path of ["/doctors/india/pune", "/hospitals/india/pune", "/doctors/dr-ashok-seth"]) {
    const en = languagesOf(path, "en");
    const ar = languagesOf(path, "ar");
    assert.equal(en.ar, localizedAbsoluteUrl(path, "ar"), path);
    assert.equal(ar.en, localizedAbsoluteUrl(path, "en"), path);
    assert.equal(en["x-default"], localizedAbsoluteUrl(path, "en"), path);
  }

  assert.deepEqual(languagesOf("/", "ru"), {});
  assert.equal(localePageState("ar", CITY_SPECIALTY_PUBLIC), "noindex");
});
