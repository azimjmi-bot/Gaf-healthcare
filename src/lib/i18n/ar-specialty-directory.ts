import "server-only";
import { baseSpecialtyProfileFor } from "@/data/specialty-pages/base-profiles";
import {
  citiesForDestination,
  filterDoctors,
  filterHospitalsForDoctors,
  type CatalogQuery,
} from "@/lib/catalog";
import { costsFilterPath, doctorsPath, hospitalsPath } from "@/lib/catalog-links";
import {
  applyDoctorListingExtras,
  DOCTOR_PROCEDURE_INDEX_MIN,
  doctorProcedurePath,
  doctorSpecialtyCount,
  procedureCostHref,
  procedureHasCostArticle,
  type DoctorListingExtras,
} from "@/lib/doctor-discovery";
import type { Doctor } from "@/lib/doctors";
import { paginateDoctors, uniqueDoctorsSorted } from "@/lib/doctors";
import type { Hospital } from "@/lib/hospitals";
import { countedNoun, genitivePlural, withLam } from "@/lib/i18n/arabic-grammar";
import {
  buildArabicSpecialtyFaqs,
  joinArabicList,
} from "@/lib/i18n/ar-specialty-faqs";
import { DOCTOR_ROLES } from "@/lib/i18n/directory-copy";
import { PEOPLE_AR } from "@/lib/i18n/hospital-copy";
import { taxonomyLabel } from "@/lib/i18n/taxonomy-labels";
import { doctorsForLocale, hospitalsForLocale } from "@/lib/locale-catalog";
import { getSpecialty, proceduresForSpecialty, SPECIALTIES } from "@/lib/taxonomy";

export type ArabicSpecialtyLink = {
  name: string;
  href: string;
  count?: number;
  note?: string;
};

export type ArabicSpecialtyDirectoryData = {
  specialtyName: string;
  specialtySlug: string;
  specialtyAr: string;
  heading: string;
  title: string;
  description: string;
  eyebrow: string;
  lede: string;
  path: string;
  indiaHref: string;
  place: string;
  cityName?: string;
  citySlug?: string;
  selectionNote: string;
  quickAnswer: {
    title: string;
    answer: string;
    doctorCount: number;
    cityCount: number;
    hospitalCount: number;
    cities: string[];
    procedures: string[];
    howToChoose: string;
    nextStepLabel: string;
    nextStepHref: string;
    exploreLabel: string;
    exploreHref: string;
  };
  facts: { label: string; value: string }[];
  howToChoose: string[];
  consultPrep: string[];
  faqs: { q: string; a: string }[];
  cities: ArabicSpecialtyLink[];
  hospitalDirectoryHref: string;
  hospitals: { hospital: Hospital; count: number }[];
  procedures: ArabicSpecialtyLink[];
  /** Only when Arabic labels exist; otherwise empty (omit section). */
  conditions: ArabicSpecialtyLink[];
  costs: ArabicSpecialtyLink[];
  treatmentGuides: ArabicSpecialtyLink[];
  relatedSpecialties: ArabicSpecialtyLink[];
  doctors: Doctor[];
  paging: ReturnType<typeof paginateDoctors>;
  cityChipStats: { total: number; counts: Record<string, number> };
};

function roleForms(specialtyName: string, specialtySlug: string) {
  const people = PEOPLE_AR[specialtySlug];
  const many = DOCTOR_ROLES[specialtyName] ?? people?.many ?? taxonomyLabel(specialtyName, "ar");
  const one = people?.one ?? taxonomyLabel(specialtyName, "ar");
  return { one, many };
}

function genericHowToChoose(roleOne: string, specialtyAr: string): string[] {
  return [
    `أكد أن التخصص ${specialtyAr} والإجراء المرتبط بالملف يطابقان السؤال السريري لحالتك، وليس مجرد اسم تخصص عام.`,
    `راجع انتساب ${roleOne} إلى الحرم والمدينة، وتأكد كتابة من الحرم المعالج قبل حجز السفر.`,
    "قارن سنوات الخبرة والمؤهلات والإجراءات الموثّقة في الملف؛ المقارنة دليل اكتشاف وليست ترتيب نتائج علاج.",
    "اطلب مراجعة السجلات ومكالمة عند التوفر قبل تثبيت تذاكر الطيران أو الإقامة.",
    "احصل على خطة مكتوبة بعد المراجعة: الإجراء أو المسار المقترح، الحرم، والتقدير الكتابي للنطاق المتفق عليه.",
  ];
}

function genericConsultPrep(): string[] {
  return [
    "التقارير التشخيصية الحديثة وملخص الحالة باللغة الأصلية إن أمكن",
    "التصوير الطبي بصيغة DICOM أو روابط المستشفى عند التوفر",
    "خلاصة العلاج السابق والأدوية الحالية والحساسية",
    "أسئلة العائلة حول مدة الإقامة المتوقعة والمتابعة بعد العودة",
  ];
}

/**
 * India specialty doctor directories for Arabic, excluding Radiation Oncology
 * (which keeps its authored editorial layer) and procedure facets.
 */
export function isArabicSpecialtyDirectory(query: CatalogQuery) {
  if (query.destination !== "India" || !query.specialty || query.procedure) return false;
  if (query.specialty === "Radiation Oncology") return false;
  const specialty = getSpecialty(query.specialty);
  return Boolean(specialty && baseSpecialtyProfileFor(specialty.slug));
}

export function buildArabicSpecialtyDirectory(
  query: CatalogQuery,
  extras: DoctorListingExtras = {},
  page = 1,
  rows = doctorsForLocale("ar"),
): ArabicSpecialtyDirectoryData | undefined {
  if (!isArabicSpecialtyDirectory(query) || !query.specialty) return undefined;
  const specialtyName = query.specialty;
  const specialtyTaxon = getSpecialty(specialtyName);
  if (!specialtyTaxon) return undefined;
  const profile = baseSpecialtyProfileFor(specialtyTaxon.slug);
  if (!profile) return undefined;

  const specialtyAr = taxonomyLabel(specialtyName, "ar");
  const { one: roleOne, many: roleMany } = roleForms(specialtyName, specialtyTaxon.slug);
  const roleGenitive = genitivePlural(roleMany);
  const doctors = uniqueDoctorsSorted(filterDoctors(query, rows));
  const matched = uniqueDoctorsSorted(applyDoctorListingExtras(doctors, extras));
  const paging = paginateDoctors(matched, page);
  const cityAr = query.city ? taxonomyLabel(query.city, "ar") : undefined;
  const place = cityAr ? `${cityAr}، الهند` : "الهند";
  const heading = `أفضل ${roleGenitive} في ${place}`;
  const path = doctorsPath(query);
  const indiaHref = doctorsPath({ destination: "India", specialty: specialtyName });
  const countryDoctors = uniqueDoctorsSorted(
    filterDoctors({ destination: "India", specialty: specialtyName }, rows),
  );

  const cityNames = citiesForDestination("India");
  const cities = cityNames
    .map((name) => {
      const count = countryDoctors.filter((doctor) => doctor.city === name).length;
      return {
        name: taxonomyLabel(name, "ar"),
        href: doctorsPath({ destination: "India", city: name, specialty: specialtyName }),
        count,
      };
    })
    .filter((row) => (row.count ?? 0) > 0);

  const hospitals = filterHospitalsForDoctors(
    { destination: "India", city: query.city, specialty: specialtyName },
    matched,
    hospitalsForLocale("ar"),
  )
    .map((hospital) => ({
      hospital,
      count: matched.filter((doctor) => doctor.hospitalSlug === hospital.slug).length,
    }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || a.hospital.name.localeCompare(b.hospital.name, "ar"));

  const procedurePool = proceduresForSpecialty(specialtyName).map((row) => row.name);
  const procedures = procedurePool
    .map((name) => {
      const count = doctorSpecialtyCount(specialtyName, { city: query.city, procedure: name }, rows);
      return {
        name: taxonomyLabel(name, "ar"),
        href: doctorProcedurePath(
          specialtyName,
          name,
          query.city && count >= DOCTOR_PROCEDURE_INDEX_MIN ? query.city : undefined,
        ),
        count,
        sourceName: name,
      };
    })
    .filter((row) => (row.count ?? 0) >= (query.city ? 1 : DOCTOR_PROCEDURE_INDEX_MIN));

  const mappedProcedureNames = procedures.map((row) => row.name);
  const visibleCities = [...new Set(matched.map((doctor) => doctor.city))];
  const cityCount = visibleCities.length;
  const hospitalCount = hospitals.length;
  const doctorCount = paging.total;
  const cityList = joinArabicList(cities.map((row) => row.name));
  const visibleCityList = joinArabicList(visibleCities.map((name) => taxonomyLabel(name, "ar")));
  const hospitalList = joinArabicList(hospitals.slice(0, 8).map((row) => row.hospital.name));
  const procedureList = joinArabicList(mappedProcedureNames.slice(0, 8));

  const specialtyCostHref = costsFilterPath({
    destination: "India",
    city: query.city,
    specialty: specialtyName,
  });

  const selectionNote =
    "يعتمد هذا الدليل على بيانات الكتالوج المهنية وعلى علاقات التخصص والإجراء الدقيقة. وهو ليس تصنيفًا طبيًا ولا ضمانًا للتوافر ولا بديلًا عن مراجعة الحالة لدى طبيب مؤهل.";

  const lede = cityAr
    ? `دليل ${roleGenitive} في ${place}، مبني على الملفات المنشورة وعلاقات الإجراءات الموثّقة. ${selectionNote}`
    : `هذا دليل GAF Healthcare ${withLam(roleGenitive)} المدرجين في الهند، مع مرشّحات للمدينة والمستشفى ولعلاقات الإجراءات الموثّقة. ${selectionNote}`;

  const description = cityAr
    ? `راجع ${roleGenitive} في ${cityAr}، الهند. قارن المؤهلات والمستشفيات والإجراءات المرتبطة بالملفات المنشورة، واطلب مساعدة في مراجعة الحالة قبل السفر.`
    : `راجع ${countedNoun(doctorCount, "record")} من ${roleGenitive} المدرجين في الهند. أعداد المدن والإجراءات تأتي من علاقات الكتالوج نفسها التي تبني هذه القائمة.`;

  const techniqueClause = procedureList ? ` الإجراءات المرتبطة بالملفات الحالية تشمل ${procedureList}.` : "";
  const answer =
    doctorCount === 0
      ? `لا تتوفر حاليًا ملفات منشورة لـ${roleGenitive} تطابق عوامل التصفية هذه. راجع دليل الهند أو اطلب مساعدة في مراجعة السجلات.`
      : cityAr
        ? `يعرض دليل ${place} ${countedNoun(doctorCount, "publishedDoctor")} في تخصص ${specialtyAr} عبر ${countedNoun(hospitalCount, "campus")}.${techniqueClause} اختيار الطبيب يعتمد على التشخيص والخطة المقترحة وتوصية الفريق المعالج بعد مراجعة السجلات.`
        : `يساعدك دليل ${roleGenitive} في الهند على استكشاف الأطباء والمستشفيات والمدن المتاحة. يضم الدليل حاليًا ${countedNoun(doctorCount, "publishedDoctor")} في ${countedNoun(cityCount, "city")} و${countedNoun(hospitalCount, "hospital")}، ضمن ${visibleCityList || cityList}.${techniqueClause} يمكنك التصفية حسب المدينة أو المستشفى أو الإجراء، ثم طلب المساعدة في مراجعة الخيارات قبل السفر.`;

  const facts =
    doctorCount === 0
      ? []
      : [
          { label: "أطباء منشورون", value: String(doctorCount) },
          { label: "مستشفيات ممثلة", value: String(hospitalCount) },
          {
            label: query.city ? "المدينة" : "مدن فيها ملفات",
            value: query.city ? place : String(cityCount),
          },
          { label: "إجراءات مرتبطة", value: String(procedures.length) },
        ];

  const faqs = buildArabicSpecialtyFaqs({
    specialtyAr,
    roleMany,
    roleOne,
    careItemsAr: "الإجراءات الموثّقة",
    place,
    doctorCount,
    cityCount: query.city ? 1 : cityCount,
    hospitalCount,
    cityList: cityList || "المدن التي تحتوي ملفات منشورة",
    hospitalList: hospitalList || "الأحرام المرتبطة بالملفات المنشورة",
    procedureList: procedureList || "الإجراءات المرتبطة بالملفات فقط",
    costHref: specialtyCostHref,
  });

  // Conditions: only when the catalog condition name already has an Arabic label
  // distinct from English. Do not invent translations (Phase C).
  const conditions = profile.conditions
    .map((row) => {
      const ar = taxonomyLabel(row.name, "ar");
      if (ar === row.name) return undefined;
      return {
        name: ar,
        href: specialtyCostHref,
        note: "سياق من دليل التخصص، لا ربط تلقائي بين كل طبيب وكل حالة.",
      };
    })
    .filter((row): row is ArabicSpecialtyLink => Boolean(row));

  const costs: ArabicSpecialtyLink[] = [
    {
      name: `تكاليف ${specialtyAr} في الهند`,
      href: costsFilterPath({ destination: "India", specialty: specialtyName }),
    },
  ];
  if (query.city) {
    costs.push({
      name: `دليل التكلفة في ${cityAr}`,
      href: specialtyCostHref,
    });
  }
  for (const row of procedures) {
    const sourceName = (row as { sourceName?: string }).sourceName;
    if (!sourceName || !procedureHasCostArticle(sourceName)) continue;
    costs.push({
      name: `تكلفة ${row.name}`,
      href: procedureCostHref(sourceName),
    });
  }

  const treatmentGuides: ArabicSpecialtyLink[] = [
    {
      name: `دليل ${specialtyAr}`,
      href: costsFilterPath({ destination: "India", specialty: specialtyName }),
    },
  ];

  const relatedSpecialties = (profile.relatedSpecialtySlugs ?? [])
    .map((slug) => SPECIALTIES.find((row) => row.slug === slug))
    .filter((row): row is (typeof SPECIALTIES)[number] => Boolean(row))
    .map((row) => ({
      name: taxonomyLabel(row.name, "ar"),
      href: doctorsPath({ destination: "India", specialty: row.name }),
    }));

  return {
    specialtyName,
    specialtySlug: specialtyTaxon.slug,
    specialtyAr,
    heading,
    title: `${heading} — أطباء ومستشفيات ومجالات خبرة`,
    description,
    eyebrow: `دليل الأطباء · ${specialtyAr}`,
    lede,
    path,
    indiaHref,
    place,
    cityName: cityAr,
    citySlug: query.city,
    selectionNote,
    quickAnswer: {
      title: "إجابة سريعة",
      answer,
      doctorCount,
      cityCount: query.city ? Math.min(1, cityCount) : cityCount,
      hospitalCount,
      cities: (query.city ? visibleCities : cities.map((row) => row.name)).map((name) =>
        query.city ? taxonomyLabel(name, "ar") : name,
      ),
      procedures: mappedProcedureNames,
      howToChoose:
        "يعتمد الاختيار على التشخيص والخطة المقترحة وخبرة الفريق ذات الصلة وتوصية الأطباء المرخّصين بعد مراجعة السجلات.",
      nextStepLabel: "اطلب المساعدة في مراجعة حالتك الطبية",
      nextStepHref: "#specialty-cta",
      exploreLabel: "استعرض الأطباء المدرجين",
      exploreHref: "#specialty-doctors",
    },
    facts,
    howToChoose: genericHowToChoose(roleOne, specialtyAr),
    consultPrep: genericConsultPrep(),
    faqs,
    cities,
    hospitalDirectoryHref: hospitalsPath({
      destination: "India",
      city: query.city,
      specialty: specialtyName,
    }),
    hospitals,
    procedures: procedures.map(({ sourceName: _sourceName, ...row }) => row),
    conditions,
    costs,
    treatmentGuides,
    relatedSpecialties,
    doctors: paging.items,
    paging,
    cityChipStats: {
      total: countryDoctors.length,
      counts: Object.fromEntries(
        cityNames.map((name) => [
          name,
          countryDoctors.filter((doctor) => doctor.city === name).length,
        ]),
      ),
    },
  };
}

/** City uniqueness helper used by static params for published specialty city pages. */
export function arabicSpecialtyCityRoutes() {
  const routes: { specialty: string; city: string }[] = [];
  for (const specialty of SPECIALTIES) {
    if (specialty.name === "Radiation Oncology") continue;
    if (!baseSpecialtyProfileFor(specialty.slug)) continue;
    for (const city of citiesForDestination("India")) {
      const data = buildArabicSpecialtyDirectory({
        destination: "India",
        city,
        specialty: specialty.name,
      });
      if (data && data.paging.total > 0) {
        routes.push({ specialty: specialty.name, city });
      }
    }
  }
  return routes;
}
