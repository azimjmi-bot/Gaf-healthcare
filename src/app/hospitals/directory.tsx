import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CatalogFilter } from "@/components/catalog-filter";
import { HospitalCard } from "@/components/hospital-card";
import { HospitalSpecialtyHub } from "@/components/radiation-hospital-hub";
import { CatalogPager } from "@/components/catalog-pager";
import { CtaBand, PageIntro } from "@/components/page-shell";
import { PseoTrust } from "@/components/pseo-trust";
import { JsonLd } from "@/components/json-ld";
import { cityResultCounts, filterHospitals, type CatalogQuery } from "@/lib/catalog";
import { hospitalListingIsIndexable, paginateHospitals } from "@/lib/hospitals";
import { faqJsonLd } from "@/lib/seo";
import { catalogPageMetadata } from "@/lib/i18n/page-meta";
import { localizeFaqs, localizeMessages } from "@/lib/i18n/localize";
import { directoryEmpty, directoryIntro, resultLabel } from "@/lib/i18n/directory-copy";
import { arabicHospitalHub } from "@/lib/i18n/arabic-hub";
import { getRequestLocale } from "@/lib/i18n/request";
import { hospitalsForLocale } from "@/lib/locale-catalog";
import { doctorsForLocale } from "@/lib/locale-catalog";
import {
  buildHospitalSpecialtyHub,
  hospitalSpecialtyPageIndexable,
  isHospitalSpecialtyScope,
} from "@/lib/radiation-hospital-page";
import { absoluteUrl } from "@/lib/seo";
import { documentId } from "@/lib/jsonld";
import { LOCALES } from "@/lib/i18n/languages";
import { withLocaleMetadata, withNoindexFollow } from "@/lib/i18n/metadata";
import { localePageIsRenderable } from "@/lib/i18n/locale-publication";
import { hospitalsPath } from "@/lib/catalog-links";
import type { Metadata } from "next";

export async function hospitalsDirectoryMetadata(
  query: CatalogQuery,
  page = 1,
): Promise<Metadata> {
  const locale = await getRequestLocale();
  if (!localePageIsRenderable(locale, hospitalsPath(query))) {
    return { robots: { index: false, follow: false } };
  }
  if (locale === "en" && isHospitalSpecialtyScope(query)) {
    const hub = buildHospitalSpecialtyHub(
      query,
      page,
      hospitalsForLocale(locale),
      doctorsForLocale(locale),
    );
    if (!hub) {
      const fallback = await catalogPageMetadata("hospitals", query);
      return withNoindexFollow(fallback);
    }
    const indexable = hospitalSpecialtyPageIndexable(page, hub.paging.total);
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
  const hub = arabicHospitalHub(query, locale);
  if (hub) {
    return withLocaleMetadata(
      {
        title: hub.title,
        description: hub.description,
        robots: page === 1 ? undefined : { index: false, follow: true },
        openGraph: {
          title: hub.title,
          description: hub.description,
          url: absoluteUrl(hospitalsPath(query), locale),
          type: "website",
        },
      },
      hospitalsPath(query),
      locale,
      LOCALES,
    );
  }
  const wrapped = await catalogPageMetadata("hospitals", query);
  // Page 1 is the indexable directory. Later pages show a different slice of
  // the same list, so they canonicalise to page 1 and stay noindex,follow.
  return hospitalListingIsIndexable(page) ? wrapped : withNoindexFollow(wrapped);
}

export async function HospitalsDirectory({
  query,
  page = 1,
}: {
  query: CatalogQuery;
  page?: number;
}) {
  const locale = await getRequestLocale();
  if (!localePageIsRenderable(locale, hospitalsPath(query))) notFound();
  if (locale === "en" && isHospitalSpecialtyScope(query)) {
    const hub = buildHospitalSpecialtyHub(
      query,
      page,
      hospitalsForLocale(locale),
      doctorsForLocale(locale),
    );
    if (!hub) notFound();
    return <HospitalSpecialtyHub data={hub} query={query} locale={locale} />;
  }
  const messages = await localizeMessages(locale);
  const faqs = await localizeFaqs("hospitals", locale);
  const list = filterHospitals(query, hospitalsForLocale(locale));
  const paging = paginateHospitals(list, page);
  const chipStats = query.destination === "India" ? cityResultCounts("hospitals", query) : null;
  const hub = arabicHospitalHub(query, locale);
  const copy = hub
    ? { eyebrow: hub.eyebrow, heading: hub.heading, lede: hub.intro[0] }
    : directoryIntro("hospitals", query, locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": documentId(hospitalsPath(query), locale, "collection"),
          name: copy.heading,
          description: copy.lede,
          inLanguage: locale,
          url: absoluteUrl(hospitalsPath(query), locale),
        }}
      />
      <JsonLd data={faqJsonLd(faqs, { path: hospitalsPath(query), locale })} />
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.heading}
        lede={copy.lede}
      >
        <Suspense fallback={<div className="h-24 rounded-2xl bg-white shadow-sm" />}>
          <CatalogFilter
            basePath="/hospitals"
            entity="hospitals"
            query={query}
            chipStats={chipStats}
            resultCount={paging.total}
            resultLabel={resultLabel("hospitals", paging.total, locale)}
          />
        </Suspense>
      </PageIntro>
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
          <p className="text-muted-foreground">{directoryEmpty("hospitals", query, locale)}</p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {messages["dir.showing"]
                .replace("{from}", String(paging.from))
                .replace("{to}", String(paging.to))
                .replace("{total}", String(paging.total))}
            </p>
            <ul className="hosp-list mt-6">
              {paging.items.map((h) => (
                <li key={h.slug}>
                  <HospitalCard hospital={h} />
                </li>
              ))}
            </ul>
            <CatalogPager
              page={paging.page}
              totalPages={paging.totalPages}
              query={query}
              basePath="/hospitals"
              label={messages["dir.hospitals.pagerLabel"]}
            />
          </>
        )}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-5 md:px-8 md:pb-16">
        <h2 className="font-heading text-3xl">{messages["dir.hospitals.faqTitle"]}</h2>
        <p className="prose-gaf mt-3">{messages["dir.hospitals.faqLede"]}</p>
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
      <PseoTrust />
      <CtaBand />
    </>
  );
}
