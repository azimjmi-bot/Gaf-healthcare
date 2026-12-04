import "server-only";
import {
  citiesForDestination,
  filterDoctors,
  filterHospitalsForDoctors,
  type CatalogQuery,
} from "@/lib/catalog";
import { costsFilterPath } from "@/lib/catalog-links";
import {
  DOCTOR_PROCEDURE_INDEX_MIN,
  doctorSpecialtyCount,
  procedureHasCostArticle,
} from "@/lib/doctor-discovery";
import { paginateDoctors, type Doctor } from "@/lib/doctors";
import {
  buildArabicSpecialtyFaqs,
  DOCTOR_DIRECTORY_FAQS_AR,
  joinArabicList,
} from "@/lib/i18n/ar-specialty-faqs";
import { arabicDoctorHub } from "@/lib/i18n/arabic-hub";
import { directoryEmpty, directoryIntro, DOCTOR_ROLES } from "@/lib/i18n/directory-copy";
import { PEOPLE_AR } from "@/lib/i18n/hospital-copy";
import { canonicalFacetPath } from "@/lib/i18n/facet-canonical";
import {
  localePageState,
  publishedLocalesForPath,
  type LocalePageState,
} from "@/lib/i18n/locale-publication";
import { taxonomyLabel } from "@/lib/i18n/taxonomy-labels";
import { uiCatalogFor } from "@/lib/i18n/ui-catalogs";
import { doctorsForLocale, hospitalsForLocale } from "@/lib/locale-catalog";
import { prettyCatalogPath } from "@/lib/pretty-catalog-path";
import { getSpecialty, proceduresForSpecialty } from "@/lib/taxonomy";

export type ArabicDocumentMeta = {
  /** English (unprefixed) path of the page being served. */
  path: string;
  /** English path the page names as canonical; equals `path` unless it duplicates a parent. */
  canonicalPath: string;
  state: LocalePageState;
  /** Published, self-canonical and therefore allowed to advertise alternates. */
  inLanguageSet: boolean;
  /** Locales whose version of this path belongs in the hreflang block. */
  hreflangLocales: string[];
};

export type ArabicDoctorDirectoryData = {
  query: CatalogQuery;
  meta: ArabicDocumentMeta;
  eyebrow: string;
  heading: string;
  title: string;
  description: string;
  lede: string;
  /** Hub evidence paragraphs after the lede; empty when the facet has no hub copy. */
  intro: string[];
  crumbs: { name: string; path: string }[];
  cityChips: { name: string; label: string; href: string; count: number }[];
  countryHref: string;
  countryTotal: number;
  paging: ReturnType<typeof paginateDoctors>;
  emptyCopy: string;
  faqs: { q: string; a: string }[];
  messages: Record<string, string>;
};

/**
 * One place that turns a locale + path into the robots/canonical/hreflang
 * decisions `withLocaleMetadata` makes for App Router pages, so the static
 * HTML documents never disagree with the metadata the same URL would get
 * through the rewrite.
 */
export function arabicDocumentMeta(path: string): ArabicDocumentMeta {
  const state = localePageState("ar", path);
  const canonicalPath = state === "published" ? canonicalFacetPath(path, "ar") : path;
  const inLanguageSet = state === "published" && canonicalPath === path;
  return {
    path,
    canonicalPath,
    state,
    inLanguageSet,
    hreflangLocales: inLanguageSet ? publishedLocalesForPath(path) : [],
  };
}

function breadcrumbs(query: CatalogQuery, path: string) {
  const crumbs: { name: string; path: string }[] = [{ name: "الأطباء", path: "/doctors" }];
  if (!query.destination) return crumbs;
  const steps: CatalogQuery[] = [{ destination: query.destination }];
  if (query.city) steps.push({ ...steps[steps.length - 1], city: query.city });
  if (query.specialty) steps.push({ ...steps[steps.length - 1], specialty: query.specialty });
  if (query.procedure) steps.push({ ...steps[steps.length - 1], procedure: query.procedure });
  for (const step of steps) {
    const name = taxonomyLabel(step.procedure ?? step.specialty ?? step.city ?? step.destination, "ar");
    crumbs.push({ name, path: prettyCatalogPath("/doctors", step) });
  }
  // The trail must end on the page itself even when the path was reached via an alias.
  crumbs[crumbs.length - 1].path = path;
  return crumbs;
}

function directoryFaqsFor(query: CatalogQuery, rows: Doctor[]): { q: string; a: string }[] {
  if (!query.specialty) return DOCTOR_DIRECTORY_FAQS_AR;
  const specialty = getSpecialty(query.specialty);
  if (!specialty) return DOCTOR_DIRECTORY_FAQS_AR;

  const matched = filterDoctors(query, rows);
  const countryMatched = filterDoctors({ ...query, city: undefined }, rows);
  const hospitals = filterHospitalsForDoctors(
    { ...query, procedure: undefined },
    matched,
    hospitalsForLocale("ar"),
  );
  const cities = citiesForDestination(query.destination ?? "India")
    .map((city) => ({
      name: taxonomyLabel(city, "ar"),
      count: countryMatched.filter((doctor) => doctor.city === city).length,
    }))
    .filter((row) => row.count > 0);
  const procedures = proceduresForSpecialty(query.specialty)
    .map((row) => ({
      name: taxonomyLabel(row.name, "ar"),
      count: doctorSpecialtyCount(query.specialty!, { city: query.city, procedure: row.name }, rows),
    }))
    .filter((row) => row.count >= (query.procedure ? 1 : DOCTOR_PROCEDURE_INDEX_MIN));

  const people = PEOPLE_AR[specialty.slug];
  const roleMany = DOCTOR_ROLES[query.specialty] ?? people?.many ?? taxonomyLabel(query.specialty, "ar");
  const roleOne = people?.one ?? taxonomyLabel(query.specialty, "ar");
  const place = query.city
    ? `${taxonomyLabel(query.city, "ar")}، الهند`
    : "الهند";
  const costHref = costsFilterPath({
    destination: "India",
    city: query.city,
    specialty: query.specialty,
    procedure: query.procedure,
  });

  return buildArabicSpecialtyFaqs({
    specialtyAr: taxonomyLabel(query.specialty, "ar"),
    roleMany,
    roleOne,
    careItemsAr: "الإجراءات الموثّقة",
    place,
    doctorCount: matched.length,
    cityCount: query.city ? 1 : cities.length,
    hospitalCount: hospitals.length,
    cityList: joinArabicList(cities.map((row) => `${row.name} (${row.count})`)) || "المدن ذات الملفات المنشورة",
    hospitalList: joinArabicList(hospitals.slice(0, 6).map((row) => row.name)) || "الأحرام المرتبطة",
    procedureList: joinArabicList(procedures.slice(0, 8).map((row) => row.name)) || "الإجراءات المرتبطة",
    costHref: query.procedure
      ? procedureHasCostArticle(query.procedure)
        ? costHref
        : undefined
      : costHref,
    procedureAr: query.procedure ? taxonomyLabel(query.procedure, "ar") : undefined,
  });
}

/**
 * Crawler-complete data for Arabic doctor directories that are not specialty
 * editorial hubs (Radiation Oncology or the shared specialty hub): country,
 * city, and procedure facets. Specialty India hubs use
 * buildArabicSpecialtyDirectory / buildArabicRadiationDirectory instead.
 */
export function buildArabicDoctorDirectory(
  query: CatalogQuery,
  page = 1,
  rows: Doctor[] = doctorsForLocale("ar"),
): ArabicDoctorDirectoryData | undefined {
  if (!query.destination) return undefined;
  const path = prettyCatalogPath("/doctors", query);
  const meta = arabicDocumentMeta(path);
  if (meta.state === "missing") return undefined;

  const list = filterDoctors(query, rows);
  const paging = paginateDoctors(list, page);
  const hub = arabicDoctorHub(query, "ar");
  const intro = directoryIntro("doctors", query, "ar");
  const heading = hub ? hub.heading : intro.heading;
  const lede = hub ? hub.intro[0] ?? intro.lede : intro.lede;

  const countryQuery = { ...query, city: undefined };
  const countryRows = filterDoctors(countryQuery, rows);
  const cityChips = citiesForDestination(query.destination)
    .map((city) => ({
      name: city,
      label: taxonomyLabel(city, "ar"),
      href: prettyCatalogPath("/doctors", { ...query, city }),
      count: countryRows.filter((doctor) => doctor.city === city).length,
    }))
    .filter((chip) => chip.count > 0);

  return {
    query,
    meta,
    eyebrow: hub ? hub.eyebrow : intro.eyebrow,
    heading,
    title: hub ? hub.title : heading,
    description: hub ? hub.description : lede,
    lede,
    intro: hub ? hub.intro.slice(1) : [],
    crumbs: breadcrumbs(query, path),
    cityChips,
    countryHref: prettyCatalogPath("/doctors", countryQuery),
    countryTotal: countryRows.length,
    paging,
    emptyCopy: directoryEmpty("doctors", query, "ar"),
    faqs: directoryFaqsFor(query, rows),
    messages: uiCatalogFor("ar"),
  };
}
