/**
 * Final verification harness for Arabic India specialty hubs (Phase A+B).
 * Run: NODE_OPTIONS='--conditions react-server' npx tsx --require ./scripts/test/ignore-css.cjs scripts/verify-ar-specialty-hubs.ts
 */
import "server-only";
import { writeFileSync } from "node:fs";
import { createElement, Fragment, type ReactNode } from "react";
import { ArabicSpecialtySsrDocument } from "@/components/arabic-specialty-ssr";
import { filterDoctors, filterHospitalsForDoctors } from "@/lib/catalog";
import { citiesForDestination } from "@/lib/catalog-options";
import {
  buildArabicSpecialtyDirectory,
  isArabicSpecialtyDirectory,
} from "@/lib/i18n/ar-specialty-directory";
import { renderArabicDoctorDirectoryHtml } from "@/lib/i18n/arabic-radiation-html";
import { doctorsForLocale, hospitalsForLocale } from "@/lib/locale-catalog";
import { SPECIALTIES } from "@/lib/taxonomy";

type Failure = { specialty: string; issue: string; detail?: unknown };

const RO_FAQ_BLEED =
  /علاج الأورام بالإشعاع|كيف أختار طبيب علاج الأورام بالإشعاع|\bIMRT\b|\bSBRT\b|سايبر نايف/;

function hostMarkup(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(hostMarkup).join("");
  if (typeof node !== "object") return "";
  const el = node as {
    type?: unknown;
    props?: Record<string, unknown> & {
      children?: ReactNode;
      dangerouslySetInnerHTML?: { __html: string };
    };
  };
  if (el.type === Fragment) return hostMarkup(el.props?.children);
  if (typeof el.type === "function") {
    return hostMarkup((el.type as (props: unknown) => ReactNode)(el.props ?? {}));
  }
  const tag = typeof el.type === "string" ? el.type : "";
  const props = el.props ?? {};
  const attrEntries = Object.entries(props).flatMap(([key, value]) => {
    if (key === "children" || key === "dangerouslySetInnerHTML" || value == null || value === false) {
      return [];
    }
    if (key === "className") return [`class="${String(value)}"`];
    if (typeof value === "boolean") return value ? [key] : [];
    if (typeof value === "object") return [];
    return [`${key}="${String(value).replace(/"/g, "&quot;")}"`];
  });
  const attrs = attrEntries.length ? ` ${attrEntries.join(" ")}` : "";
  const inner = props.dangerouslySetInnerHTML
    ? props.dangerouslySetInnerHTML.__html
    : hostMarkup(props.children);
  if (!tag) return inner;
  if (tag === "img" || tag === "input" || tag === "br" || tag === "hr" || tag === "meta" || tag === "link") {
    return `<${tag}${attrs}/>`;
  }
  return `<${tag}${attrs}>${inner}</${tag}>`;
}

function extractMeta(html: string) {
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? null;
  const robots = html.match(/name="robots" content="([^"]+)"/)?.[1] ?? null;
  // React SSR emits camelCase hrefLang in attribute output.
  const hreflangs = [
    ...html.matchAll(
      /rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi,
    ),
  ].map((m) => ({ lang: m[1], href: m[2] }));
  const lang = html.match(/<html[^>]*lang="([^"]+)"/)?.[1] ?? null;
  const dir = html.match(/<html[^>]*dir="([^"]+)"/)?.[1] ?? null;
  return { canonical, robots, hreflangs, lang, dir };
}

function sectionId(html: string, id: string) {
  return html.includes(`id="${id}"`);
}

const arabicDoctors = doctorsForLocale("ar");
const arabicHospitals = hospitalsForLocale("ar");
const failures: Failure[] = [];
const results: Record<string, unknown>[] = [];

for (const specialty of SPECIALTIES) {
  const query = { destination: "India", specialty: specialty.name };
  const isRO = specialty.name === "Radiation Oncology";
  // Skip taxonomy specialties that are not yet on the Arabic hub layer.
  if (!isRO && !isArabicSpecialtyDirectory(query)) continue;
  const html = renderArabicDoctorDirectoryHtml(query);
  if (!html) {
    failures.push({ specialty: specialty.name, issue: "render returned null" });
    continue;
  }

  const doctors = filterDoctors(query, arabicDoctors);
  const hospitals = filterHospitalsForDoctors(query, doctors, arabicHospitals);
  const cityNames = citiesForDestination("India").filter(
    (name) => doctors.some((doctor) => doctor.city === name),
  );
  const meta = extractMeta(html);
  const expectedCanon = `https://gaf.healthcare/ar/doctors/india/${specialty.slug}`;

  const hub = isRO
    ? null
    : buildArabicSpecialtyDirectory(query, {}, 1, arabicDoctors);

  if (!isRO && !hub) {
    failures.push({ specialty: specialty.name, issue: "hub build null" });
    continue;
  }

  const doctorCount = isRO ? doctors.length : hub!.quickAnswer.doctorCount;
  const hospitalCount = isRO ? hospitals.length : hub!.quickAnswer.hospitalCount;
  const cityCount = isRO ? cityNames.length : hub!.quickAnswer.cityCount;

  const counts = {
    doctorsMatch: doctorCount === doctors.length,
    hospitalsMatch: isRO
      ? true
      : hospitalCount === hospitals.length && hospitalCount === hub!.hospitals.length,
    citiesMatch: isRO
      ? true
      : cityCount === cityNames.length && cityCount === hub!.cities.length,
  };

  if (!counts.doctorsMatch) {
    failures.push({
      specialty: specialty.name,
      issue: "doctor count mismatch",
      detail: { reported: doctorCount, expected: doctors.length },
    });
  }
  if (!counts.hospitalsMatch) {
    failures.push({
      specialty: specialty.name,
      issue: "hospital count mismatch",
      detail: {
        reported: hospitalCount,
        expected: hospitals.length,
        hubList: hub?.hospitals.length,
      },
    });
  }
  if (!counts.citiesMatch) {
    failures.push({
      specialty: specialty.name,
      issue: "city count mismatch",
      detail: {
        reported: cityCount,
        expected: cityNames.length,
        hubList: hub?.cities.length,
      },
    });
  }

  let faqBleed = false;
  let faqSpecialtyHits = 0;
  let faqCount = 0;
  if (!isRO && hub) {
    faqCount = hub.faqs.length;
    for (const faq of hub.faqs) {
      const text = `${faq.q} ${faq.a}`;
      if (RO_FAQ_BLEED.test(text)) faqBleed = true;
    }
    const distinctQs = new Set(hub.faqs.map((f) => f.q));
    if (distinctQs.size !== hub.faqs.length) {
      failures.push({ specialty: specialty.name, issue: "duplicate FAQ questions" });
    }
    // Specialty-specific: first FAQ names the specialty; most rows mention specialtyAr or role forms.
    // A few template rows (documented procedures / international review) are intentionally generic.
    const specialtyOrRoleFaqs = hub.faqs.filter((f) => {
      const text = `${f.q} ${f.a}`;
      return text.includes(hub.specialtyAr) || /جرّاح|أطباء|طبيب|أخصائ|استشار/.test(text);
    });
    faqSpecialtyHits = specialtyOrRoleFaqs.length;
    if (!hub.faqs[0]?.q.includes(hub.specialtyAr)) {
      failures.push({
        specialty: specialty.name,
        issue: "first FAQ missing specialty Arabic label",
        detail: hub.faqs[0]?.q,
      });
    }
    if (faqSpecialtyHits < Math.ceil(hub.faqs.length * 0.6)) {
      failures.push({
        specialty: specialty.name,
        issue: "too few specialty/role FAQ rows",
        detail: { faqSpecialtyHits, faqCount: hub.faqs.length, specialtyAr: hub.specialtyAr },
      });
    }

    const faqSection =
      html.match(/id="specialty-faqs"[\s\S]*?(?=id="specialty-cta"|<\/main>|$)/)?.[0] ?? "";
    if (RO_FAQ_BLEED.test(faqSection)) faqBleed = true;

    // Related specialty may legitimately link to Radiation Oncology — exclude that block.
    const withoutRelated = html.replace(
      /eyebrow">تخصصات ذات صلة[\s\S]*?(?=<section id="specialty-faqs"|id="specialty-faqs"|$)/,
      "",
    );
    if (/كيف أختار طبيب علاج الأورام بالإشعاع|\bIMRT\b|\bSBRT\b/.test(withoutRelated)) {
      faqBleed = true;
    }
    // Neurosurgery taxonomy may include سايبر نايف as a real procedure — allow only there.
    if (specialty.name !== "Neurosurgery") {
      const procSection =
        withoutRelated.match(
          /id="specialty-procedures"[\s\S]*?(?=id="specialty-|<section id="specialty-|$)/,
        )?.[0] ?? "";
      if (/سايبر نايف/.test(procSection)) {
        failures.push({
          specialty: specialty.name,
          issue: "cyberknife procedure leak outside neurosurgery",
        });
      }
    }

    if (faqBleed) {
      failures.push({ specialty: specialty.name, issue: "RO FAQ/terminology bleed" });
    }

    const broken = [...hub.costs, ...hub.procedures, ...hub.treatmentGuides]
      .map((row) => row.href)
      .filter((href) => !href || href.includes("undefined") || href.includes("null"));
    if (broken.length) {
      failures.push({ specialty: specialty.name, issue: "broken procedure/cost hrefs", detail: broken });
    }

    // Empty sections must omit headings
    if (hub.conditions.length === 0 && /حالات لها سياق في دليل التخصص/.test(html)) {
      failures.push({ specialty: specialty.name, issue: "empty conditions section rendered" });
    }
    if (hub.procedures.length === 0 && sectionId(html, "specialty-procedures")) {
      failures.push({ specialty: specialty.name, issue: "empty procedures section rendered" });
    }
    if (hub.treatmentGuides.length === 0 && /أدلة علاج /.test(html) && /عرض الدليل/.test(html)) {
      // guides section gated — if heading appears with zero cards
      const guideBlock = html.match(/أدلة علاج[\s\S]{0,800}/)?.[0] ?? "";
      if (guideBlock && !guideBlock.includes("link-card")) {
        failures.push({ specialty: specialty.name, issue: "empty guides section rendered" });
      }
    }
    if (hub.hospitals.length === 0 && sectionId(html, "specialty-hospitals")) {
      failures.push({ specialty: specialty.name, issue: "empty hospitals section rendered" });
    }
    if (hub.cities.length === 0 && sectionId(html, "specialty-cities")) {
      failures.push({ specialty: specialty.name, issue: "empty cities section rendered" });
    }

    // SSR document parity for section gating
    const ssr = hostMarkup(createElement(ArabicSpecialtySsrDocument, { data: hub }));
    if (hub.conditions.length === 0 && /حالات لها سياق في دليل التخصص/.test(ssr)) {
      failures.push({ specialty: specialty.name, issue: "SSR empty conditions section" });
    }
  } else {
    // RO reference: must keep radiation content and canonical
    if (!/علاج الأورام بالإشعاع/.test(html)) {
      failures.push({ specialty: specialty.name, issue: "RO page missing radiation Arabic label" });
    }
    faqCount = (html.match(/faq-card|itemprop="name"|أسئلة شائعة/g) || []).length;
  }

  if (meta.lang !== "ar" || meta.dir !== "rtl") {
    failures.push({ specialty: specialty.name, issue: "missing lang=ar dir=rtl", detail: meta });
  }
  if (meta.canonical !== expectedCanon) {
    failures.push({
      specialty: specialty.name,
      issue: "canonical mismatch",
      detail: { got: meta.canonical, expected: expectedCanon },
    });
  }
  if (!meta.hreflangs.some((h) => h.lang === "ar")) {
    failures.push({ specialty: specialty.name, issue: "missing hreflang ar" });
  }

  results.push({
    specialty: specialty.name,
    slug: specialty.slug,
    isRO,
    doctors: doctors.length,
    hospitals: hospitals.length,
    cities: cityNames.length,
    reported: { doctorCount, hospitalCount, cityCount },
    counts,
    faqCount,
    faqSpecialtyHits: isRO ? null : faqSpecialtyHits,
    faqBleed,
    procedures: hub?.procedures.length ?? null,
    conditions: hub?.conditions.length ?? null,
    costs: hub?.costs.length ?? null,
    guides: hub?.treatmentGuides.length ?? null,
    sections: {
      doctors: sectionId(html, "specialty-doctors") || isRO,
      hospitals: sectionId(html, "specialty-hospitals") || isRO,
      procedures: sectionId(html, "specialty-procedures"),
      costs: sectionId(html, "specialty-costs") || isRO,
      faqs: sectionId(html, "specialty-faqs") || isRO,
      conditions: /حالات لها سياق/.test(html),
      cities: sectionId(html, "specialty-cities"),
    },
    seo: {
      canonical: meta.canonical,
      robots: meta.robots,
      hreflangCount: meta.hreflangs.length,
      lang: meta.lang,
      dir: meta.dir,
    },
    firstFaqQ: isRO ? null : hub?.faqs[0]?.q ?? null,
    htmlBytes: Buffer.byteLength(html, "utf8"),
  });
}

// Cross-specialty: first FAQ questions must be unique per specialty (template fills specialtyAr).
const firstFaqs = results
  .filter((r) => !(r as { isRO?: boolean }).isRO)
  .map((r) => (r as { specialty: string; firstFaqQ: string | null }).firstFaqQ)
  .filter(Boolean) as string[];
if (new Set(firstFaqs).size !== firstFaqs.length) {
  failures.push({
    specialty: "*",
    issue: "duplicate first FAQ questions across specialties",
    detail: firstFaqs,
  });
}

// Pairwise bleed: no non-RO hub FAQ set should contain another specialty's Arabic label
// from a distant specialty (sample: Surgical Oncology vs Cardiology).
const so = buildArabicSpecialtyDirectory({ destination: "India", specialty: "Surgical Oncology" });
const cardio = buildArabicSpecialtyDirectory({ destination: "India", specialty: "Cardiology" });
if (so && cardio) {
  const soText = so.faqs.map((f) => `${f.q} ${f.a}`).join("\n");
  const cardioText = cardio.faqs.map((f) => `${f.q} ${f.a}`).join("\n");
  if (soText.includes(cardio.specialtyAr) || cardioText.includes(so.specialtyAr)) {
    failures.push({
      specialty: "Surgical Oncology|Cardiology",
      issue: "cross-specialty FAQ label leak",
    });
  }
  if (so.faqs[0].q === cardio.faqs[0].q) {
    failures.push({
      specialty: "Surgical Oncology|Cardiology",
      issue: "identical first FAQ across specialties",
    });
  }
}

// Link shape checks for a sample of hubs (procedure + cost hrefs must be absolute site paths).
for (const name of ["Surgical Oncology", "Cardiology", "Neurosurgery", "Orthopedics"] as const) {
  const hub = buildArabicSpecialtyDirectory({ destination: "India", specialty: name });
  if (!hub) continue;
  for (const row of [...hub.procedures, ...hub.costs, ...hub.treatmentGuides]) {
    if (!row.href.startsWith("/")) {
      failures.push({
        specialty: name,
        issue: "non-root-relative href",
        detail: row,
      });
    }
    if (!/^\/(doctors|hospitals|costs|treatments|guides)(\/|$)/.test(row.href.split("?")[0])) {
      // costsFilterPath / doctorsPath / procedure paths are expected roots
      if (!row.href.startsWith("/doctors") && !row.href.startsWith("/costs") && !row.href.startsWith("/hospitals")) {
        failures.push({
          specialty: name,
          issue: "unexpected href namespace",
          detail: row.href,
        });
      }
    }
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  specialtyCount: results.length,
  failureCount: failures.length,
  failures,
  results,
};

writeFileSync(
  "/opt/cursor/artifacts/ar-specialty-final-verification.json",
  JSON.stringify(report, null, 2),
);

console.log(
  JSON.stringify(
    {
      specialtyCount: results.length,
      failureCount: failures.length,
      failures,
    },
    null,
    2,
  ),
);

for (const r of results) {
  const row = r as {
    isRO: boolean;
    slug: string;
    doctors: number;
    hospitals: number;
    cities: number;
    faqCount: number;
    procedures: number | null;
    conditions: number | null;
    costs: number | null;
    counts: { doctorsMatch: boolean; hospitalsMatch: boolean; citiesMatch: boolean };
    seo: { canonical: string | null };
    faqBleed: boolean;
  };
  const countsOk =
    row.counts.doctorsMatch && row.counts.hospitalsMatch && row.counts.citiesMatch
      ? "counts:ok"
      : "counts:FAIL";
  const line = [
    row.isRO ? "RO " : "HUB",
    row.slug.padEnd(28),
    `d=${row.doctors}`,
    `h=${row.hospitals}`,
    `c=${row.cities}`,
    `faq=${row.faqCount}`,
    `proc=${row.procedures}`,
    `cond=${row.conditions}`,
    `cost=${row.costs}`,
    countsOk,
    row.seo.canonical ? "canon:ok" : "canon:FAIL",
    row.faqBleed ? "BLEED" : "nobleed",
  ].join(" | ");
  console.log(line);
}
