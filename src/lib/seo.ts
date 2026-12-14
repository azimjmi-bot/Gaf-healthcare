import type { Metadata } from "next";
import type { Doctor } from "@/lib/doctors";
import type { Hospital } from "@/lib/hospitals";
import type { Treatment } from "@/lib/treatments";
import type { CatalogQuery } from "@/lib/catalog-options";
import { costPath } from "@/lib/catalog-links";
import { displayBio } from "@/lib/hospital-profile";
import { stripMarkdown } from "@/lib/markdown";
import { prettyCatalogPath } from "@/lib/pretty-catalog-path";
import { site } from "@/lib/site";
import type { AppLocale } from "@/lib/i18n/languages";
import { englishHospitalName } from "@/lib/i18n/hospital-names-ar";
import { joinPlaceParts } from "@/lib/i18n/place-labels";
import { taxonomyLabel } from "@/lib/i18n/taxonomy-labels";
import { SITE_URL, absoluteUrl } from "@/lib/seo-url";
import {
  ORGANISATION_ID,
  alternateName,
  compact,
  crawlableUrl,
  documentId,
  entityId,
} from "@/lib/jsonld";

export { SITE_URL, absoluteUrl };

function hospitalAlternateName(slug: string, displayName: string) {
  const official = englishHospitalName(slug);
  return official ? alternateName(displayName, official) : undefined;
}

function clip(text: string, max = 158) {
  const compact = text.replace(/\s+/g, " ").trim();
  if (compact.length <= max) return compact;
  return `${compact.slice(0, max - 1).trimEnd()}…`;
}

export function doctorMetadata(d: Doctor, locale: AppLocale = "en"): Metadata {
  if (locale === "ar") {
    const specialty = taxonomyLabel(d.specialty, "ar");
    const city = taxonomyLabel(d.city, "ar");
    const country = taxonomyLabel(d.country, "ar");
    const procs = d.procedures.slice(0, 3).map((name) => taxonomyLabel(name, "ar")).join("، ");
    const officialCampus = englishHospitalName(d.hospitalSlug);
    const title = `${d.name} — ${specialty} في ${city}، ${country}`;
    const campus = joinPlaceParts([d.hospitalName, city, country]);
    const description = clip(
      `${d.name} ${specialty} في ${campus}. ${procs}. مراجعة السجلات ثم مكالمة فيديو عبر GAF Healthcare قبل تحديد السفر. ${stripMarkdown(d.bio)}`,
    );
    const url = absoluteUrl(`/doctors/${d.slug}`, "ar");
    return {
      title,
      description,
      keywords: [
        d.name,
        ...(officialCampus && officialCampus !== d.hospitalName ? [officialCampus] : []),
        `${specialty} ${city}`,
        `${specialty} الهند`,
        `${specialty} في الهند`,
        "سياحة علاجية الهند",
        ...d.procedures.slice(0, 6).map((name) => taxonomyLabel(name, "ar")),
      ],
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        type: "profile",
        locale: "ar",
        siteName: site.name,
      },
      twitter: { card: "summary", title, description },
    };
  }
  const role =
    d.specialtySlug === "nephrology"
      ? "nephrologist"
      : d.specialtySlug === "neurology"
      ? "neurologist"
      : d.specialtySlug === "neurosurgery"
      ? "neurosurgeon"
      : d.specialtySlug === "dentistry"
      ? "dentist"
      : d.specialtySlug === "infertility-ivf"
      ? "fertility specialist"
      : d.specialtySlug === "gynecology"
      ? "gynecologist"
      : d.specialtySlug === "ophthalmology"
      ? "ophthalmologist"
      : d.specialtySlug === "orthopedics"
      ? "orthopaedic surgeon"
      : d.specialtySlug === "pediatric-orthopaedic"
      ? "pediatric orthopaedic surgeon"
      : d.specialtySlug === "pulmonology"
      ? "pulmonologist"
      : d.specialtySlug === "spine-surgery"
      ? "spine surgeon"
      : d.specialtySlug === "urology"
      ? "urologist"
      : d.specialtySlug === "surgical-gastroenterology"
      ? "surgical gastroenterologist"
      : d.specialtySlug === "gastroenterology"
      ? "gastroenterologist"
      : d.specialtySlug === "ent"
      ? "ENT surgeon"
      : d.specialtySlug === "cosmetic-surgery"
      ? "cosmetic surgeon"
      : d.specialtySlug === "bariatric-surgery"
      ? "bariatric surgeon"
      : d.specialtySlug === "cardiology"
      ? "cardiologist"
      : d.specialtySlug === "pediatric-cardiac-surgery"
      ? "pediatric cardiac surgeon"
      : d.specialtySlug === "cardiac-surgery"
      ? "cardiac surgeon"
      : d.specialtySlug === "pediatric-hematology"
      ? "pediatric hematologist"
      : d.specialtySlug === "hematology"
      ? "hematologist"
      : d.specialtySlug === "medical-oncology"
        ? "medical oncologist"
        : d.specialtySlug === "surgical-oncology"
          ? "surgical oncologist"
          : "radiation oncologist";
  const title =
    d.specialtySlug === "radiation-oncology"
      ? `${d.name} – Radiation Oncologist in ${d.city}`
      : `${d.name}, ${role} in ${d.city}, India`;
  const description = clip(
    `${d.name} is a ${role} at ${d.hospitalName} in ${d.city}, India. ${d.procedures.slice(0, 3).join(", ")}. Meet on camera before travel. ${stripMarkdown(d.bio)}`,
  );
  const url = absoluteUrl(`/doctors/${d.slug}`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "profile",
      locale: "en_IN",
      siteName: site.name,
    },
    twitter: { card: "summary", title, description },
  };
}

export function hospitalMetadata(h: Hospital, locale: AppLocale = "en"): Metadata {
  if (locale === "ar") {
    const city = taxonomyLabel(h.city, "ar");
    const country = taxonomyLabel(h.country, "ar");
    const specs = h.specialties.slice(0, 5).map((name) => taxonomyLabel(name, "ar")).join("، ");
    const eye = h.specialtySlug === "ophthalmology" && h.specialtySlugs.length === 1;
    const official = englishHospitalName(h.slug);
    const title = eye
      ? `${h.name} — مستشفى عيون في ${city}، ${country}`
      : `${h.name} — مستشفى معتمد في ${city}، ${country}`;
    const description = clip(
      `${h.name} في ${city}، ${country}. ${specs}. ${h.accreditation}. مصنّف على GAF Healthcare حسب البلد والمدينة والتخصص والإجراء. مراجعة السجلات ثم فيديو قبل السفر. ${displayBio(h.bio)}`,
    );
    const url = absoluteUrl(`/hospitals/${h.slug}`, "ar");
    return {
      title,
      description,
      keywords: [
        h.name,
        ...(official && official !== h.name ? [official] : []),
        `مستشفيات ${city}`,
        "مستشفيات الهند",
        "سياحة علاجية الهند",
        "مستشفيات JCI الهند",
        "مستشفيات NABH",
        ...h.specialties.slice(0, 8).map((name) => taxonomyLabel(name, "ar")),
        ...h.procedures.slice(0, 6).map((name) => taxonomyLabel(name, "ar")),
      ],
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        type: "website",
        locale: "ar",
        siteName: site.name,
      },
      twitter: { card: "summary_large_image", title, description },
    };
  }
  const title =
    h.specialtySlug === "ophthalmology" && h.specialtySlugs.length === 1
      ? `${h.name} — eye hospital in ${h.city}, India`
      : h.specialtySlug === "infertility-ivf" && h.specialtySlugs.length === 1
        ? `${h.name} — fertility centre in ${h.city}, India`
        : `${h.name} — oncology, ENT and GI hospital in ${h.city}, India`;
  const description = clip(
    `${h.name} in ${h.city}, India lists ${h.specialties.join(", ")}. ${h.accreditation}. ${displayBio(h.bio)}`,
  );
  const url = absoluteUrl(`/hospitals/${h.slug}`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_IN",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function treatmentMetadata(t: Treatment): Metadata {
  const title = `${t.name} cost in India`;
  const description = clip(
    `${t.name} (${t.category}) in India: partner range ${t.partnerRange} beside typical US cash ${t.usRange}. ${t.summary}`,
  );
  const url = absoluteUrl(costPath(t.name));
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "en_IN",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function catalogMetadata(
  entity: "doctors" | "hospitals" | "treatments",
  q: CatalogQuery,
): Metadata {
  const city = q.city;
  const country = q.destination || "India";
  const place = city ? `${city}, ${country}` : country;
  const spec = q.specialty;
  const proc = q.procedure;
  let title: string;
  let description: string;
  const path = entity === "doctors" ? "/doctors" : entity === "hospitals" ? "/hospitals" : "/costs";

  if (entity === "doctors") {
    if (spec === "Radiation Oncology" && proc) {
      title = `Best Radiation Oncologists for ${proc.replace(/\s*\([^)]+\)\s*/g, "").trim()} in ${place}`;
    } else if (proc) title = `${proc} specialists in ${place}`;
    else if (spec === "Radiation Oncology") title = `Best Radiation Oncologists in ${place}`;
    else if (spec === "Neurosurgery") title = `Neurosurgeons in ${place}`;
    else if (spec === "Neurology") title = `Neurologists in ${place}`;
    else if (spec === "Nephrology") title = `Nephrologists in ${place}`;
    else if (spec === "Gynecology") title = `Gynecologists in ${place}`;
    else if (spec === "Ophthalmology") title = `Ophthalmologists in ${place}`;
    else if (spec === "Orthopedics") title = `Orthopaedic surgeons in ${place}`;
    else if (spec === "Pediatric Orthopaedic") title = `Pediatric orthopaedic surgeons in ${place}`;
    else if (spec === "Pulmonology") title = `Pulmonologists in ${place}`;
    else if (spec === "Spine Surgery") title = `Spine surgeons in ${place}`;
    else if (spec === "Urology") title = `Urologists in ${place}`;
    else if (spec === "Surgical Gastroenterology") title = `Surgical gastroenterologists in ${place}`;
    else if (spec === "Gastroenterology") title = `Gastroenterologists in ${place}`;
    else if (spec === "ENT") title = `ENT surgeons in ${place}`;
    else if (spec === "Cosmetic Surgery") title = `Cosmetic surgeons in ${place}`;
    else if (spec === "Bariatric Surgery") title = `Bariatric surgeons in ${place}`;
    else if (spec === "Cardiology") title = `Cardiologists in ${place}`;
    else if (spec === "Pediatric Cardiac Surgery") title = `Pediatric cardiac surgeons in ${place}`;
    else if (spec === "Cardiac Surgery") title = `Cardiac surgeons in ${place}`;
    else if (spec === "Pediatric Hematology") title = `Pediatric hematologists in ${place}`;
    else if (spec === "Hematology") title = `Hematologists in ${place}`;
    else if (spec) title = `${spec} doctors in ${place}`;
    else title = `Oncologists, ENT surgeons, gastroenterologists, surgical gastroenterologists, urologists, spine surgeons, pulmonologists and paediatric orthopaedic surgeons in ${place}`;
    description = clip(
      `Named ${spec ? spec.toLowerCase() : "oncology, ENT and gastroenterology"} specialists in ${place} at JCI partner campuses. Filter by city, specialty and procedure to shortlist a consultant.`,
    );
  } else if (entity === "hospitals") {
    title = spec ? `${spec} hospitals in ${place}` : `Oncology, ENT and GI hospitals in ${place}`;
    if (proc) title = `Hospitals for ${proc} in ${place}`;
    description = clip(
      `Partner campuses in ${place} for ${spec ?? "oncology, ENT and gastroenterology"}. ${proc ? `${proc} is listed where the house can quote it. ` : ""}Filter by city, specialty and procedure to find the right house.`,
    );
  } else {
    title = spec ? `${spec} cost in ${place}` : `Oncology, ENT and GI treatment cost in ${place}`;
    if (proc) title = `${proc} cost in ${place}`;
    description = clip(
      `US cash-pay beside India partner ranges for ${spec ?? "oncology, ENT and gastroenterology"} in ${place}. Planning figures, not quotes — a named consultant confirms the protocol after records review.`,
    );
  }

  const url = absoluteUrl(prettyCatalogPath(path as "/costs" | "/doctors" | "/hospitals", q));
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_IN",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function alumniOf(doctor: Doctor) {
  const schools = (doctor.education ?? []).map((line) => line.trim()).filter(Boolean).slice(0, 3);
  if (schools.length === 0) return undefined;
  return schools.map((line) => ({
    "@type": "EducationalOrganization",
    name: line.split("—").pop()?.trim() || line,
  }));
}

export function physicianJsonLd(d: Doctor, locale: AppLocale = "en", english?: Doctor) {
  const path = `/doctors/${d.slug}`;
  const hospitalPath = `/hospitals/${d.hospitalSlug}`;
  return compact({
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": entityId(path, "person"),
    name: d.name,
    alternateName: english ? alternateName(d.name, english.name) : undefined,
    url: crawlableUrl(path, locale),
    jobTitle: d.title,
    description: clip(stripMarkdown(d.bio), 240),
    medicalSpecialty: taxonomyLabel(d.specialty, locale),
    knowsAbout: d.procedures.map((name) => taxonomyLabel(name, locale)),
    availableLanguage: d.languages
      .split(/[،,]/)
      .map((part) => part.trim())
      .filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressLocality: taxonomyLabel(d.city, locale),
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: taxonomyLabel(d.city, locale),
      containedInPlace: { "@type": "Country", name: taxonomyLabel(d.country, locale) },
    },
    worksFor: compact({
      "@type": "Hospital",
      "@id": entityId(hospitalPath, "hospital"),
      name: d.hospitalName,
      alternateName: hospitalAlternateName(d.hospitalSlug, d.hospitalName),
      url: crawlableUrl(hospitalPath, locale),
      address: {
        "@type": "PostalAddress",
        addressLocality: taxonomyLabel(d.city, locale),
        addressCountry: "IN",
      },
    }),
    hospitalAffiliation: compact({
      "@type": "Hospital",
      "@id": entityId(hospitalPath, "hospital"),
      name: d.hospitalName,
      alternateName: hospitalAlternateName(d.hospitalSlug, d.hospitalName),
      url: crawlableUrl(hospitalPath, locale),
    }),
    hasCredential: d.qualifications
      ? { "@type": "EducationalOccupationalCredential", name: d.qualifications }
      : undefined,
    alumniOf: alumniOf(d),
  });
}

export function doctorProfilePageJsonLd(
  d: Doctor,
  locale: AppLocale = "en",
  opts?: { name?: string; english?: Doctor },
) {
  const path = `/doctors/${d.slug}`;
  const entity: Record<string, unknown> = { ...physicianJsonLd(d, locale, opts?.english) };
  delete entity["@context"];
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": documentId(path, locale, "profilepage"),
    name:
      opts?.name ??
      (d.specialtySlug === "radiation-oncology"
        ? `${d.name} — Radiation Oncologist in ${d.city}`
        : `${d.name} — ${d.title.split(",")[0]?.trim() || d.specialty} in ${d.city}`),
    inLanguage: locale,
    url: absoluteUrl(path, locale),
    mainEntity: {
      ...entity,
      "@type": ["Person", "Physician"],
    },
  };
}

export function hospitalJsonLd(h: Hospital, locale: AppLocale = "en") {
  const path = `/hospitals/${h.slug}`;
  return compact({
    "@context": "https://schema.org",
    "@type": "Hospital",
    "@id": entityId(path, "hospital"),
    name: h.name,
    alternateName: hospitalAlternateName(h.slug, h.name),
    url: crawlableUrl(path, locale),
    description: clip(displayBio(h.bio), 240),
    medicalSpecialty: h.specialties.map((name) => taxonomyLabel(name, locale)),
    address: {
      "@type": "PostalAddress",
      addressLocality: taxonomyLabel(h.city, locale),
      addressCountry: "IN",
    },
  });
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], locale: AppLocale = "en") {
  // The trail always ends on the page doing the emitting, so the document @id
  // comes from the last crumb rather than a separate argument.
  const pagePath = items[items.length - 1]?.path ?? "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": documentId(pagePath, locale, "breadcrumb"),
    inLanguage: locale,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      // A trail through an unpublished facet must point at the English page
      // that exists, not the Arabic one that carries noindex.
      item: crawlableUrl(item.path, locale),
    })),
  };
}

export function medicalWebPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  lastReviewed: string;
  procedureName: string;
  specialty: string;
  about: string;
  image?: string;
  locale?: AppLocale;
  keywords?: string[];
  spatialCoverage?: { "@type": "Country" | "City"; name: string }[];
}) {
  const locale = opts.locale ?? "en";
  const url = absoluteUrl(opts.path, locale);
  return compact({
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "WebPage"],
    "@id": documentId(opts.path, locale, "webpage"),
    name: opts.name,
    description: clip(opts.description),
    url,
    inLanguage: locale,
    lastReviewed: opts.lastReviewed,
    dateModified: opts.lastReviewed,
    isPartOf: {
      "@type": "WebSite",
      "@id": entityId("/", "website"),
      name: site.name,
      url: crawlableUrl("/", locale),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANISATION_ID,
      name: site.name,
      url: crawlableUrl("/", locale),
      logo: { "@type": "ImageObject", url: absoluteUrl("/brand/gaf-healthcare.png") },
    },
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    specialty: opts.specialty,
    keywords: opts.keywords?.join(", "),
    spatialCoverage: opts.spatialCoverage,
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    about: {
      "@type": "MedicalProcedure",
      name: opts.procedureName,
      procedureType: opts.specialty,
      description: clip(opts.about, 300),
    },
  });
}

export function hospitalItemListJsonLd(rows: Hospital[], opts: { name: string; path: string; locale?: AppLocale; addressCountry?: string }) {
  const locale = opts.locale ?? "en";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": documentId(opts.path, locale, "hospital-list"),
    name: opts.name,
    inLanguage: locale,
    url: absoluteUrl(opts.path, locale),
    numberOfItems: rows.length,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: rows.map((hospital, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Hospital",
        "@id": entityId(`/hospitals/${hospital.slug}`, "hospital"),
        name: hospital.name,
        ...(hospitalAlternateName(hospital.slug, hospital.name)
          ? { alternateName: hospitalAlternateName(hospital.slug, hospital.name) }
          : {}),
        url: crawlableUrl(`/hospitals/${hospital.slug}`, locale),
        medicalSpecialty: hospital.specialties.map((name) => taxonomyLabel(name, locale)),
        address: {
          "@type": "PostalAddress",
          addressLocality: taxonomyLabel(hospital.city, locale),
          addressCountry: opts.addressCountry ?? "IN",
        },
      },
    })),
  };
}

export function doctorItemListJsonLd(rows: Doctor[], opts: { name: string; path: string; locale?: AppLocale; addressCountry?: string }) {
  const locale = opts.locale ?? "en";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": documentId(opts.path, locale, "doctor-list"),
    name: opts.name,
    inLanguage: locale,
    url: absoluteUrl(opts.path, locale),
    numberOfItems: rows.length,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: rows.map((doctor, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        // schema.org's Physician descends from MedicalOrganization, so the
        // Person half is what carries worksFor and jobTitle. The profile page
        // has always emitted both; the list items were the odd ones out.
        "@type": ["Person", "Physician"],
        "@id": entityId(`/doctors/${doctor.slug}`, "person"),
        name: doctor.name,
        url: crawlableUrl(`/doctors/${doctor.slug}`, locale),
        medicalSpecialty: taxonomyLabel(doctor.specialty, locale),
        jobTitle: doctor.title || undefined,
        hasCredential: doctor.qualifications
          ? { "@type": "EducationalOccupationalCredential", name: doctor.qualifications }
          : undefined,
        worksFor: compact({
          "@type": "Hospital",
          "@id": entityId(`/hospitals/${doctor.hospitalSlug}`, "hospital"),
          name: doctor.hospitalName,
          alternateName: hospitalAlternateName(doctor.hospitalSlug, doctor.hospitalName),
        }),
        hospitalAffiliation: compact({
          "@type": "Hospital",
          "@id": entityId(`/hospitals/${doctor.hospitalSlug}`, "hospital"),
          name: doctor.hospitalName,
          alternateName: hospitalAlternateName(doctor.hospitalSlug, doctor.hospitalName),
        }),
        alumniOf: alumniOf(doctor),
        address: {
          "@type": "PostalAddress",
          addressLocality: taxonomyLabel(doctor.city, locale),
          addressCountry: opts.addressCountry ?? "IN",
        },
      },
    })),
  };
}

export function costArticleMetadata(
  t: Treatment,
  article: { seoTitle: string; seoDescription: string; lastUpdated: string },
  opts?: { path?: string; image?: string; imageAlt?: string },
): Metadata {
  const url = absoluteUrl(opts?.path ?? costPath(t.name));
  const description = clip(article.seoDescription);
  const ogImage = opts?.image
    ? [{ url: absoluteUrl(opts.image), alt: opts.imageAlt || article.seoTitle }]
    : undefined;
  return {
    title: article.seoTitle,
    description,
    alternates: { canonical: url },
    keywords: [
      `${t.name} cost in India`,
      `${t.name} price in India`,
      `${t.name} cost in Mumbai`,
      `${t.name} cost in Delhi NCR`,
      `${t.name} hospital stay`,
      `${t.category} cost in India`,
    ],
    openGraph: {
      title: article.seoTitle,
      description,
      url,
      type: "article",
      locale: "en_IN",
      siteName: site.name,
      modifiedTime: article.lastUpdated,
      ...(ogImage ? { images: ogImage } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description,
      ...(ogImage ? { images: ogImage.map((row) => row.url) } : {}),
    },
  };
}

export function faqJsonLd(
  rows: { q: string; a: string }[],
  opts: { path: string; locale?: AppLocale },
) {
  const locale = opts.locale ?? "en";
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": documentId(opts.path, locale, "faq"),
    inLanguage: locale,
    url: absoluteUrl(opts.path, locale),
    mainEntity: rows.map((row) => ({
      "@type": "Question",
      name: row.q,
      acceptedAnswer: { "@type": "Answer", text: row.a },
    })),
  };
}

export const DOCTOR_FAQS = [
  {
    q: "How do I choose the right doctor for my condition?",
    a: "We help you explore doctors based on their medical specialty, relevant experience, hospital affiliation, procedures performed, location, and other available professional information. Your final choice should also take into account your medical condition and your treating doctor's advice.",
  },
  {
    q: "Can I compare multiple doctors before choosing one?",
    a: "Yes. You can review multiple doctor profiles and compare available information such as specialty, experience, hospital affiliation, location, procedures, and other relevant profile details before deciding whom to contact.",
  },
  {
    q: "How are doctors listed on GAF Healthcare?",
    a: "Doctors are listed based on relevant medical specialties, procedures, hospital affiliations, professional credentials, and information available through our database. GAF Healthcare does not claim that every listed doctor is the best doctor for every patient.",
  },
  {
    q: "Can I choose a doctor based on a specific procedure or treatment?",
    a: "Yes. You can explore doctors associated with specific procedures and treatments to find specialists whose expertise is relevant to your medical needs.",
  },
  {
    q: "Do the doctors listed on GAF Healthcare treat international patients?",
    a: "Many doctors associated with hospitals serving international patients treat patients from overseas. International-patient services and availability can vary by doctor and hospital.",
  },
  {
    q: "Can I get a second medical opinion from a doctor listed on GAF Healthcare?",
    a: "Yes. You can request a consultation or second opinion, subject to the doctor's availability. Sharing your medical reports and previous treatment records can help the doctor review your case.",
  },
  {
    q: "Can I speak with a doctor before travelling for treatment?",
    a: "In many cases, yes. International patients can request a remote consultation or medical review before travelling, depending on the doctor's availability and the hospital's process.",
  },
  {
    q: "Can GAF Healthcare help me choose a hospital along with a doctor?",
    a: "Yes. GAF Healthcare can help you explore suitable doctors and hospitals based on your treatment needs, preferred location, and available options.",
  },
];

export const HOSPITAL_FAQS = [
  {
    q: "How do I choose the right hospital for my treatment?",
    a: "Consider factors such as the hospital's relevant specialties, doctors, procedures offered, location, available facilities, accreditation, international-patient services, and your specific treatment requirements. GAF Healthcare helps you explore these factors so you can make a more informed decision.",
  },
  {
    q: "How are hospitals listed on GAF Healthcare?",
    a: "Hospitals are listed based on information such as their location, medical specialties, treatments and procedures, doctors, facilities, and other available professional information. Listings are intended to help patients explore their options and are not presented as a universal ranking of hospitals.",
  },
  {
    q: "Can I compare hospitals before choosing one?",
    a: "Yes. You can explore hospitals by location, specialty, treatment, doctors, facilities, and other available information. Comparing these factors can help you identify hospitals that may be suitable for your treatment needs.",
  },
  {
    q: "How can I check whether a hospital is accredited?",
    a: "Hospital accreditation can provide information about the standards and quality systems followed by a facility. Where accreditation information is available, GAF Healthcare displays relevant details on the hospital profile. Patients should also verify current accreditation status directly with the hospital when making a final decision.",
  },
  {
    q: "Do the hospitals listed on GAF Healthcare treat international patients?",
    a: "Many hospitals listed on GAF Healthcare have services or departments that support international patients. These may include international patient coordinators, airport assistance, language support, visa assistance, accommodation guidance, and medical travel coordination. Services vary by hospital.",
  },
  {
    q: "Can I find doctors and specialists associated with a hospital?",
    a: "Yes. Hospital profiles can help you explore doctors and specialists associated with the facility. You can review individual doctor profiles to understand their specialty, relevant experience, procedures, and other available professional information.",
  },
  {
    q: "Can I get a treatment cost estimate from a hospital before travelling?",
    a: "Treatment costs depend on your diagnosis, treatment plan, doctor, hospital, room category, investigations, and other clinical requirements. International patients can share their medical records to request an indicative treatment estimate before making travel arrangements, subject to hospital and doctor review.",
  },
  {
    q: "Can GAF Healthcare help me choose a hospital based on my treatment?",
    a: "Yes. You can share your treatment requirements and medical records with GAF Healthcare. Where appropriate, our team can help you explore relevant hospitals and doctors based on your medical needs, preferred destination, and available options.",
  },
  {
    q: "What facilities and services should I consider when choosing a hospital?",
    a: "Depending on your treatment, you may want to consider the relevant specialty and doctors, diagnostic facilities, operating theatres, intensive care capabilities, rehabilitation services, accommodation options, international-patient support, and access to other specialists required during your treatment.",
  },
  {
    q: "Can I contact or visit a hospital before deciding?",
    a: "Depending on the hospital, you may be able to communicate with the hospital's international-patient team, request a medical review, schedule a consultation, or arrange a hospital visit. Availability and processes vary by facility.",
  },
];

export const COST_FAQS = [
  {
    q: "How is the cost of a medical procedure determined?",
    a: "The cost of a medical procedure can depend on several factors, including the type and complexity of treatment, diagnostic requirements, surgeon or specialist fees, hospital selected, room category, operating-room time, ICU requirements, medicines, implants or medical devices, and length of hospital stay. The final cost can only be confirmed after reviewing the patient's clinical requirements and treatment plan.",
  },
  {
    q: "Why does the same treatment cost different amounts at different hospitals?",
    a: "Treatment costs can vary between hospitals because of differences in facilities, doctor fees, room categories, equipment, implants or medical devices, diagnostic services, length of stay, and the complexity of the patient's treatment. A lower quoted price may also cover fewer services, so it is important to compare what is included rather than comparing the headline price alone.",
  },
  {
    q: "What is usually included in a treatment cost estimate?",
    a: "Depending on the hospital and procedure, an estimate may include doctor or surgeon fees, hospital charges, operating-room costs, anaesthesia, accommodation, routine medicines, nursing care, and certain investigations. Inclusions vary by treatment and hospital, so patients should review the estimate carefully to understand what is included and what may be charged separately.",
  },
  {
    q: "What costs may be excluded from a treatment estimate?",
    a: "Some estimates may exclude additional diagnostic tests, specialist consultations, blood products, advanced medicines, implants, complications, extended hospital or ICU stays, rehabilitation, additional procedures, or treatments that become necessary after the initial assessment. Travel, accommodation outside the hospital, visa expenses, and personal expenses are also generally separate unless specifically stated.",
  },
  {
    q: "Why can the final hospital bill be different from the initial estimate?",
    a: "An initial estimate is generally based on the information available before treatment. The final bill can change if the patient's clinical condition requires additional tests, medicines, procedures, a longer hospital stay, ICU care, specialised equipment, or other services. Ask the hospital which parts of the estimate are fixed and which may change based on clinical requirements.",
  },
  {
    q: "Does the treatment cost include travel and accommodation?",
    a: "Usually, the medical treatment estimate covers hospital and medical services specified by the provider and does not automatically include international flights, visa costs, hotel accommodation outside the hospital, meals for accompanying family members, local transportation, or other personal expenses. Always check the specific inclusions before making travel arrangements.",
  },
  {
    q: "How can I get a more accurate estimate for my treatment?",
    a: "The most accurate estimate generally requires a review of your medical records and current diagnosis. You can provide relevant reports, scans, previous treatment records, prescriptions, and other available clinical information so that the appropriate doctor or hospital can assess your case and provide an indicative treatment plan and estimate.",
  },
  {
    q: "Can I compare treatment costs between different countries?",
    a: "Yes. GAF Healthcare allows patients to explore indicative treatment costs across different medical-tourism destinations. International cost comparisons should be treated as planning estimates because prices can vary according to the hospital, doctor, treatment complexity, local healthcare costs, and services included in each estimate.",
  },
  {
    q: "Should I choose a treatment based only on the lowest price?",
    a: "No. Price is only one factor to consider when choosing treatment abroad. Patients should also consider the doctor's relevant expertise, hospital facilities, accreditation where applicable, treatment approach, expected length of stay, what is included in the estimate, follow-up arrangements, and the hospital's experience with international patients.",
  },
  {
    q: "Can GAF Healthcare help me compare treatment options and costs?",
    a: "Yes. You can explore treatment costs by procedure and destination and review available doctors and hospitals. If you need a more personalized estimate, you can share your medical records so that suitable treatment options and providers can be explored based on your individual requirements.",
  },
];
