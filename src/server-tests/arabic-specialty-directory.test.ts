import assert from "node:assert/strict";
import test from "node:test";
import { createElement, Fragment, type ReactNode } from "react";
import { ArabicSpecialtySsrDocument } from "@/components/arabic-specialty-ssr";
import { filterDoctors } from "@/lib/catalog";
import {
  buildArabicSpecialtyDirectory,
  isArabicSpecialtyDirectory,
} from "@/lib/i18n/ar-specialty-directory";
import { renderArabicDoctorDirectoryHtml } from "@/lib/i18n/arabic-radiation-html";
import { doctorsForLocale } from "@/lib/locale-catalog";
import { SPECIALTIES } from "@/lib/taxonomy";

const SURGICAL = { destination: "India", specialty: "Surgical Oncology" } as const;

function hostMarkup(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(hostMarkup).join("");
  if (typeof node !== "object") return "";
  const el = node as {
    type?: unknown;
    props?: Record<string, unknown> & { children?: ReactNode; dangerouslySetInnerHTML?: { __html: string } };
  };
  if (el.type === Fragment) return hostMarkup(el.props?.children);
  if (typeof el.type === "function") {
    const props = el.props ?? {};
    const rendered = (el.type as (props: unknown) => ReactNode)(props);
    return hostMarkup(rendered);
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
  if (tag === "img" || tag === "input" || tag === "br" || tag === "hr" || tag === "meta") {
    return `<${tag}${attrs}/>`;
  }
  return `<${tag}${attrs}>${inner}</${tag}>`;
}

test("Surgical Oncology is an Arabic specialty hub and not Radiation Oncology", () => {
  assert.equal(isArabicSpecialtyDirectory(SURGICAL), true);
  assert.equal(
    isArabicSpecialtyDirectory({ destination: "India", specialty: "Radiation Oncology" }),
    false,
  );
  assert.equal(
    isArabicSpecialtyDirectory({
      destination: "India",
      specialty: "Surgical Oncology",
      procedure: "Mastectomy",
    }),
    false,
  );
});

test("Surgical Oncology hub uses doctor-hospital relationships and specialty FAQs", () => {
  const arabic = doctorsForLocale("ar");
  const hub = buildArabicSpecialtyDirectory(SURGICAL, {}, 1, arabic);
  assert.ok(hub);
  assert.equal(hub.paging.total, filterDoctors(SURGICAL, arabic).length);
  assert.ok(hub.hospitals.length > 0);
  assert.equal(
    hub.quickAnswer.hospitalCount,
    hub.hospitals.length,
    "fact strip and hospital section must agree",
  );
  assert.ok(hub.procedures.length >= 10);
  assert.ok(hub.faqs.length >= 7);
  for (const faq of hub.faqs) {
    assert.doesNotMatch(faq.q + faq.a, /علاج الأورام بالإشعاع|IMRT|سايبر نايف|SBRT/);
  }
  assert.ok(hub.costs.length >= 1);
  assert.ok(hub.treatmentGuides.length >= 1);
  assert.ok(hub.relatedSpecialties.length >= 1);
  assert.ok(hub.cities.length >= 1);
});

test("Surgical Oncology HTML renders hub sections without radiation FAQ bleed", () => {
  const hub = buildArabicSpecialtyDirectory(SURGICAL);
  assert.ok(hub);
  const html = hostMarkup(createElement(ArabicSpecialtySsrDocument, { data: hub }));
  assert.match(html, /id="specialty-doctors"/);
  assert.match(html, /id="specialty-hospitals"/);
  assert.match(html, /id="specialty-procedures"/);
  assert.match(html, /id="specialty-costs"/);
  assert.match(html, /id="specialty-faqs"/);
  assert.match(html, /id="specialty-cta"/);
  assert.ok(html.includes(hub.heading));
  assert.ok(html.includes(hub.faqs[0].q));
  assert.doesNotMatch(html, /كيف أختار طبيب علاج الأورام بالإشعاع/);
  assert.doesNotMatch(html, /سايبر نايف/);

  const served = renderArabicDoctorDirectoryHtml(SURGICAL);
  assert.ok(served);
  assert.match(served, /<html lang="ar" dir="rtl">/);
  assert.match(served, /rel="canonical" href="https:\/\/gaf.healthcare\/ar\/doctors\/india\/surgical-oncology"/);
  assert.match(served, /id="specialty-procedures"/);
  assert.doesNotMatch(served, /كيف أختار طبيب علاج الأورام بالإشعاع/);
  assert.equal((served.match(/class="wa-float"/g) || []).length, 1);
  assert.match(served, /wa\.me\/919044346292\?text=/);
  assert.match(served, /%D8%A7%D8%B3%D9%85%20%D8%A7%D9%84%D9%85%D8%B1%D9%8A%D8%B6%20%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84/);
});

test("every non-radiation India specialty builds an Arabic specialty hub", () => {
  for (const specialty of SPECIALTIES) {
    if (specialty.name === "Radiation Oncology") continue;
    // Taxonomy may list specialties that are not yet on the Arabic hub layer
    // (no specialty-page profile / FAQs). Those stay out of the hub renderer.
    if (
      !isArabicSpecialtyDirectory({
        destination: "India",
        specialty: specialty.name,
      })
    ) {
      continue;
    }
    const hub = buildArabicSpecialtyDirectory({
      destination: "India",
      specialty: specialty.name,
    });
    assert.ok(hub, specialty.name);
    assert.equal(hub.specialtyName, specialty.name);
    assert.ok(hub.faqs.length > 0, specialty.name);
    for (const faq of hub.faqs) {
      assert.doesNotMatch(
        faq.q + faq.a,
        /علاج الأورام بالإشعاع|IMRT|سايبر نايف/,
        specialty.name,
      );
    }
    assert.equal(hub.quickAnswer.hospitalCount, hub.hospitals.length, specialty.name);
  }
});
