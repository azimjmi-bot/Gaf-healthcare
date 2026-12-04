import { NextResponse } from "next/server";
import { arabicRadiationCityUniquenessReport } from "@/lib/i18n/ar-radiation-directory";
import { arabicSpecialtyCityRoutes } from "@/lib/i18n/ar-specialty-directory";
import { renderArabicDoctorDirectoryHtml } from "@/lib/i18n/arabic-radiation-html";
import { localePath } from "@/lib/i18n/path";
import {
  parsePrettyCatalogSegments,
  prettyCatalogPath,
  toPrettySegment,
} from "@/lib/pretty-catalog-path";
import { SPECIALTIES } from "@/lib/taxonomy";

// Static on purpose: the proxy only lets query-less /ar/doctors/India/... URLs
// reach this route, so every document it serves is page 1 of its facet and can
// be cached by path alone. Paginated or filtered requests (?page=, ?hospital=,
// ?experience=) are rewritten to the App Router, which reads search params.
export const runtime = "nodejs";
export const dynamic = "force-static";
export const revalidate = 300;

export function generateStaticParams() {
  const lower = (segments: string[]) => segments.map((segment) => segment.toLowerCase());
  const specialtyCountry = SPECIALTIES.filter((row) => row.name !== "Radiation Oncology").map(
    (row) => ({
      segments: lower(["India", toPrettySegment(row.name)]),
    }),
  );
  return [
    { segments: lower(["India"]) },
    { segments: lower(["India", "Radiation-Oncology"]) },
    ...specialtyCountry,
    ...arabicRadiationCityUniquenessReport().map((row) => ({
      segments: lower(["India", toPrettySegment(row.city), "Radiation-Oncology"]),
    })),
    ...arabicSpecialtyCityRoutes().map((row) => ({
      segments: lower(["India", toPrettySegment(row.city), toPrettySegment(row.specialty)]),
    })),
  ];
}

const HTML_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  // Browsers must not reuse a previous document. A shared cache may keep a
  // copy for five minutes; stale-while-revalidate stays off this header so a
  // refresh cannot keep showing yesterday's page for a day.
  "Cache-Control": "public, max-age=0, must-revalidate",
  "CDN-Cache-Control": "public, s-maxage=300",
  "x-gaf-locale": "ar",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ segments: string[] }> },
) {
  const { segments } = await context.params;
  const query = parsePrettyCatalogSegments(segments);
  if (!query || !query.destination) return new NextResponse("Not Found", { status: 404 });

  // Aliases (lower-case, slug spellings) resolve to one Title-Case address,
  // exactly as canonicalizePrettyPath does for the App Router.
  const pretty = prettyCatalogPath("/doctors", query).toLowerCase();
  const requested = `/doctors/${segments.join("/")}`;
  if (requested !== pretty) {
    return new NextResponse(null, {
      status: 301,
      headers: { Location: localePath(pretty, "ar"), "x-gaf-locale": "ar" },
    });
  }

  const html = renderArabicDoctorDirectoryHtml(query);
  if (!html) return new NextResponse("Not Found", { status: 404 });
  return new NextResponse(html, { status: 200, headers: HTML_HEADERS });
}
