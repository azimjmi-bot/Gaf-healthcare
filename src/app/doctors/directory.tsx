import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CatalogFilter } from "@/components/catalog-filter";
import { CatalogPager } from "@/components/catalog-pager";
import { DoctorCard } from "@/components/doctor-card";
import { ArabicDoctorSsrCard, ArabicSsrPager, SsrJsonLd } from "@/components/arabic-ssr";
import { ArabicRadiationDirectory } from "@/components/arabic-radiation-directory";
import { ArabicRadiationProcedureSsrDocument } from "@/components/arabic-radiation-procedure-ssr";
import { ArabicSpecialtyDirectory } from "@/components/arabic-specialty-directory";
import { DoctorSpecialtyHub } from "@/components/doctor-specialty-hub";
import { ProcedureBenchmarkTable } from "@/components/procedure-benchmark-table";
import { CtaBand, PageIntro } from "@/components/page-shell";
import { PseoTrust } from "@/components/pseo-trust";
import { JsonLd } from "@/components/json-ld";
import { cityResultCounts, filterDoctors, type CatalogQuery } from "@/lib/catalog";
import { paginateDoctors } from "@/lib/doctors";
import {
  doctorSpecialtyPageIndexable,
  doctorListingIsIndexable,
  isDoctorSpecialtyDiscovery,
  type DoctorListingExtras,
} from "@/lib/doctor-discovery";
import { buildDoctorSpecialtyHub } from "@/lib/doctor-specialty-page";
import { doctorsForLocale } from "@/lib/locale-catalog";
import { absoluteUrl, faqJsonLd } from "@/lib/seo";
import { catalogPageMetadata } from "@/lib/i18n/page-meta";
import { LOCALES } from "@/lib/i18n/languages";
import { withLocaleMetadata } from "@/lib/i18n/metadata";
import { localizeFaqs, localizeMessages } from "@/lib/i18n/localize";
import { directoryEmpty, directoryIntro, resultLabel } from "@/lib/i18n/directory-copy";
import { arabicDoctorHub } from "@/lib/i18n/arabic-hub";
import { buildArabicRadiationDirectory } from "@/lib/i18n/ar-radiation-directory";
import { buildArabicSpecialtyDirectory } from "@/lib/i18n/ar-specialty-directory";
import { buildArabicRadiationProcedure } from "@/lib/i18n/ar-radiation-procedure";
import { getRequestLocale } from "@/lib/i18n/request";
import { localePageIsRenderable } from "@/lib/i18n/locale-publication";
import { doctorsPath } from "@/lib/catalog-links";
import type { Metadata } from "next";

export async function doctorsDirectoryMetadata(
  query: CatalogQuery,
  extras: DoctorListingExtras = {},
  page = 1,
): Promise<Metadata> {
  const locale = await getRequestLocale();
  if (!localePageIsRenderable(locale, doctorsPath(query))) {
    return { robots: { index: false, follow: false } };
  }
  if (locale === "ar") {
    const procedurePage = buildArabicRadiationProcedure(query, page);
    if (procedurePage) {
      const indexable = doctorSpecialtyPageIndexable(query, extras, page, procedurePage.doctorCount);
      return withLocaleMetadata(
        {
          title: procedurePage.copy.title,
          description: procedurePage.copy.description,
          robots: indexable ? undefined : { index: false, follow: true },
          openGraph: {
            title: procedurePage.copy.title,
            description: procedurePage.copy.description,
            url: absoluteUrl(procedurePage.path, locale),
            type: "website",
          },
          twitter: {
            card: "summary_large_image",
            title: procedurePage.copy.title,
            description: procedurePage.copy.description,
          },
        },
        procedurePage.path,
        locale,
        LOCALES,
      );
    }
    const radiation = buildArabicRadiationDirectory(query, extras, page);
    if (radiation) {
      const indexable = doctorListingIsIndexable(extras, page);
      return withLocaleMetadata(
        {
          title: radiation.title,
          description: radiation.description,
          robots: indexable ? undefined : { index: false, follow: true },
          openGraph: {
            title: radiation.title,
            description: radiation.description,
            url: absoluteUrl(radiation.path, locale),
            type: "website",
          },
          twitter: {
            card: "summary_large_image",
            title: radiation.title,
            description: radiation.description,
          },
        },
        radiation.path,
        locale,
        LOCALES,
      );
    }
    const specialty = buildArabicSpecialtyDirectory(query, extras, page);
    if (specialty) {
      const indexable = doctorListingIsIndexable(extras, page);
      return withLocaleMetadata(
        {
          title: specialty.title,
          description: specialty.description,
          robots: indexable ? undefined : { index: false, follow: true },
          openGraph: {
            title: specialty.title,
            description: specialty.description,
            url: absoluteUrl(specialty.path, locale),
            type: "website",
          },
          twitter: {
            card: "summary_large_image",
            title: specialty.title,
            description: specialty.description,
          },
        },
        specialty.path,
        locale,
        LOCALES,
      );
    }
  }
  if (locale === "en" && isDoctorSpecialtyDiscovery(query)) {
    const hub = buildDoctorSpecialtyHub(query, {}, 1, doctorsForLocale(locale));
    if (hub) {
      const indexable = doctorSpecialtyPageIndexable(query, extras, page, hub.paging.total);
      return withLocaleMetadata(
        {
          title: hub.title,
          description: hub.description,
          robots: indexable ? undefined : { index: false, follow: true },
          openGraph: {
            title: hub.title,
            description: hub.description,
            url: absoluteUrl(hub.path),
            type: "website",
          },
          twitter: {
            card: "summary_large_image",
            title: hub.title,
            description: hub.description,
          },
        },
        hub.path,
        locale,
        LOCALES,
      );
    }
  }
  const hub = arabicDoctorHub(query, locale);
  if (hub) {
    return withLocaleMetadata(
      {
        title: hub.title,
        description: hub.description,
        robots: doctorListingIsIndexable(extras, page) ? undefined : { index: false, follow: true },
        openGraph: {
          title: hub.title,
          description: hub.description,
          url: absoluteUrl(doctorsPath(query), locale),
          type: "website",
        },
      },
      doctorsPath(query),
      locale,
      LOCALES,
    );
  }
  const wrapped = await catalogPageMetadata("doctors", query);
  if (!doctorListingIsIndexable(extras, page)) {
    return { ...wrapped, robots: { index: false, follow: true } };
  }
  return wrapped;
}

export async function DoctorsDirectory({
  query,
  page = 1,
  extras = {},
}: {
  query: CatalogQuery;
  page?: number;
  extras?: DoctorListingExtras;
}) {
  const locale = await getRequestLocale();
  if (!localePageIsRenderable(locale, doctorsPath(query))) notFound();
  if (locale === "en") {
    const hub = buildDoctorSpecialtyHub(query, extras, page, doctorsForLocale(locale));
    if (hub) return <DoctorSpecialtyHub data={hub} query={query} locale={locale} />;
  }
  if (locale === "ar") {
    const procedurePage = buildArabicRadiationProcedure(query, page);
    if (procedurePage) return <ArabicRadiationProcedureSsrDocument data={procedurePage} />;
    const radiation = buildArabicRadiationDirectory(query, extras, page);
    if (radiation) return <ArabicRadiationDirectory data={radiation} query={query} />;
    const specialty = buildArabicSpecialtyDirectory(query, extras, page);
    if (specialty) return <ArabicSpecialtyDirectory data={specialty} query={query} />;
  }

  const messages = await localizeMessages(locale);
  const faqs = await localizeFaqs("doctors", locale);
  const list = filterDoctors(query, doctorsForLocale(locale));
  const paging = paginateDoctors(list, page);
  const chipStats = query.destination === "India" ? cityResultCounts("doctors", query) : null;
  // A specialty-scoped Arabic facet gets the hub lede and its evidence
  // paragraphs; everything narrower or broader keeps the directory copy. The
  // rest of the page — filters, cards, pager, FAQ — is already translated, so
  // the hub only has to supply the prose above them.
  const hub = arabicDoctorHub(query, locale);
  const copy = hub
    ? { eyebrow: hub.eyebrow, heading: hub.heading, lede: hub.intro[0] }
    : directoryIntro("doctors", query, locale);

  return (
    <>
      {locale === "ar" ? (
        <SsrJsonLd data={faqJsonLd(faqs, { path: doctorsPath(query), locale })} />
      ) : (
        <JsonLd data={faqJsonLd(faqs, { path: doctorsPath(query), locale })} />
      )}
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.heading}
        lede={copy.lede}
      >
        <Suspense fallback={<div className="h-24 rounded-2xl bg-white shadow-sm" />}>
          <CatalogFilter
            basePath="/doctors"
            entity="doctors"
            query={query}
            chipStats={chipStats}
            resultCount={paging.total}
            resultLabel={resultLabel("doctors", paging.total, locale)}
          />
        </Suspense>
      </PageIntro>
      {query.procedure && (locale === "en" || locale === "ar") ? (
        <ProcedureBenchmarkTable procedure={query.procedure} locale={locale} />
      ) : null}
      {hub ? (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-5 md:px-8 md:pt-12">
          {hub.intro.slice(1).map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="prose-gaf mt-4 max-w-3xl">
              {paragraph}
            </p>
          ))}
        </section>
      ) : null}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:px-8 md:py-12">
        {paging.total === 0 ? (
          <p className="text-muted-foreground">{directoryEmpty("doctors", query, locale)}</p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {messages["dir.showing"]
                .replace("{from}", String(paging.from))
                .replace("{to}", String(paging.to))
                .replace("{total}", String(paging.total))}
            </p>
            <ul className="hosp-list mt-6">
              {paging.items.map((d) => (
                <li key={d.slug}>
                  {locale === "ar" ? <ArabicDoctorSsrCard doctor={d} /> : <DoctorCard doctor={d} />}
                </li>
              ))}
            </ul>
            {locale === "ar" ? (
              <ArabicSsrPager
                page={paging.page}
                totalPages={paging.totalPages}
                query={query}
                basePath="/doctors"
                label={messages["dir.doctors.pagerLabel"]}
                previousLabel={messages["pager.previous"]}
                nextLabel={messages["pager.next"]}
              />
            ) : (
              <CatalogPager
                page={paging.page}
                totalPages={paging.totalPages}
                query={query}
                basePath="/doctors"
                label={messages["dir.doctors.pagerLabel"]}
              />
            )}
          </>
        )}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-5 md:px-8 md:pb-16">
        <h2 className="font-heading text-3xl">{messages["dir.doctors.faqTitle"]}</h2>
        <p className="prose-gaf mt-3">{messages["dir.doctors.faqLede"]}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((row) => (
            <details key={row.q} className="group rounded-2xl border border-border bg-card px-5 py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-medium leading-snug">{row.q}</h3>
                <span
                  aria-hidden
                  className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-base leading-none"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{row.a}</p>
            </details>
          ))}
        </div>
      </section>
      {locale === "en" ? <PseoTrust /> : null}
      <CtaBand />
    </>
  );
}
