import type { ReactNode } from "react";
import { CatalogFilterForm } from "@/components/catalog-filter-form";
import {
  ArabicDoctorSsrCard,
  ArabicSsrPager,
  SsrJsonLd,
  arHref,
} from "@/components/arabic-ssr";
import { resultLabel } from "@/lib/i18n/directory-copy";
import { hospitalsPath } from "@/lib/catalog-links";
import { withBa, withLam } from "@/lib/i18n/arabic-grammar";
import type { ArabicSpecialtyDirectoryData } from "@/lib/i18n/ar-specialty-directory";
import { arabicDocumentMeta } from "@/lib/i18n/arabic-doctor-directory";
import { containsPlace } from "@/lib/i18n/place-labels";
import { taxonomyLabel } from "@/lib/i18n/taxonomy-labels";
import type { Hospital } from "@/lib/hospitals";
import { documentId } from "@/lib/jsonld";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  doctorItemListJsonLd,
  faqJsonLd,
  hospitalItemListJsonLd,
} from "@/lib/seo";
import { blogEstimateWhatsapp } from "@/lib/site";

function HubHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="hub-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-heading text-3xl">{title}</h2>
      {intro ? <p className="prose-gaf mt-3">{intro}</p> : null}
    </div>
  );
}

function listedHospitals(
  list: ReturnType<typeof hospitalItemListJsonLd>,
  hospitals: Hospital[],
) {
  return {
    ...list,
    itemListElement: list.itemListElement.map((entry, index) => {
      const accreditation = hospitals[index]?.accreditation?.trim();
      if (!accreditation) return entry;
      return { ...entry, item: { ...entry.item, award: accreditation } };
    }),
  };
}

function chipClass(active: boolean) {
  return `inline-flex min-h-11 shrink-0 items-center rounded-full px-4 py-2 text-sm transition ${
    active
      ? "bg-ink text-ivory"
      : "border border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground"
  }`;
}

export function ArabicSpecialtyCityLinks({ data }: { data: ArabicSpecialtyDirectoryData }) {
  return (
    <nav aria-label="تصفية حسب المدينة" className="catalog-chips">
      <a href={arHref(data.indiaHref)} className={chipClass(!data.cityName)}>
        كل المدن ({data.cityChipStats.total})
      </a>
      {data.cities.map((city) => (
        <a key={city.href} href={arHref(city.href)} className={chipClass(city.href === data.path)}>
          {city.name} ({city.count})
        </a>
      ))}
    </nav>
  );
}

/**
 * Crawler-complete Arabic specialty hub HTML (non–Radiation Oncology).
 * Mirrors the Radiation Oncology section sequence without authored RO copy.
 */
export function ArabicSpecialtySsrDocument({
  data,
  filterSlot,
}: {
  data: ArabicSpecialtyDirectoryData;
  filterSlot?: ReactNode;
}) {
  const wa = blogEstimateWhatsapp(data.specialtyName.toLowerCase(), data.citySlug || "India");
  const meta = arabicDocumentMeta(data.path);
  const crumbs = [
    { name: "الأطباء", path: "/doctors" },
    { name: "الهند", path: "/doctors/India" },
    {
      name: data.specialtyAr,
      path: data.indiaHref,
    },
  ];
  if (data.cityName && data.citySlug) {
    crumbs.push({
      name: data.cityName,
      path: data.path,
    });
  }

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": documentId(data.path, "ar", "collection"),
    name: data.heading,
    description: data.description,
    inLanguage: "ar",
    url: absoluteUrl(data.path, "ar"),
    about: {
      "@type": "MedicalSpecialty",
      name: data.specialtyAr,
      alternateName: data.specialtyName,
    },
  };
  const hospitalLd =
    data.hospitals.length > 0
      ? listedHospitals(
          hospitalItemListJsonLd(
            data.hospitals.map((row) => row.hospital),
            {
              name: `مستشفيات مرتبطة ${withBa(data.specialtyAr)}`,
              path: data.path,
              locale: "ar",
            },
          ),
          data.hospitals.map((row) => row.hospital),
        )
      : null;

  return (
    <>
      {meta.state === "published" ? (
        <>
          <SsrJsonLd data={collectionLd} />
          <SsrJsonLd data={breadcrumbJsonLd(crumbs, "ar")} />
          <SsrJsonLd
            data={doctorItemListJsonLd(data.paging.items, {
              name: data.heading,
              path: data.path,
              locale: "ar",
            })}
          />
          {hospitalLd ? <SsrJsonLd data={hospitalLd} /> : null}
          <SsrJsonLd data={faqJsonLd(data.faqs, { path: data.path, locale: "ar" })} />
        </>
      ) : null}

      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-5 md:px-8 md:pt-24 pb-4 md:pb-6">
          <nav aria-label="مسار التنقل" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((crumb, index) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  {index === crumbs.length - 1 ? (
                    <span className="text-foreground">{crumb.name}</span>
                  ) : (
                    <a href={arHref(crumb.path)} className="underline-offset-4 hover:underline">
                      {crumb.name}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow">{data.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-heading text-[2rem] leading-[1.15] sm:text-4xl md:mt-4 md:text-6xl">
            {data.heading}
          </h1>
        </div>
      </section>
      <CatalogFilterForm
        sticky
        basePath="/doctors"
        locale="ar"
        query={{
          destination: "India",
          city: data.citySlug,
          specialty: data.specialtyName,
        }}
        resultCount={data.paging.total}
        resultLabel={resultLabel("doctors", data.paging.total, "ar")}
      />
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-5 md:px-8 md:pb-16">
          <p className="prose-gaf mt-4 md:mt-6">{data.lede}</p>
          <nav className="page-anchors" aria-label="في هذه الصفحة">
            <a href="#specialty-doctors">الأطباء</a>
            <a href="#specialty-choose">كيف تختار</a>
            <a href="#specialty-hospitals">المستشفيات</a>
            {data.procedures.length > 0 ? <a href="#specialty-procedures">الإجراءات</a> : null}
            <a href="#specialty-costs">التكلفة</a>
            <a href="#specialty-cities">المدن</a>
            <a href="#specialty-faqs">أسئلة شائعة</a>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:px-8 md:py-12" aria-labelledby="specialty-quick-answer">
        <article className="rounded-2xl border border-border bg-card p-5 md:p-8">
          <h2 id="specialty-quick-answer" className="font-heading text-3xl md:text-4xl">
            {data.quickAnswer.title}
          </h2>
          <p className="prose-gaf mt-4 max-w-none">{data.quickAnswer.answer}</p>
          {data.facts.length > 0 ? (
            <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-border bg-white p-5">
                  <dt className="text-xs tracking-[0.16em] text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-2 font-heading text-3xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {data.quickAnswer.procedures.length > 0 ? (
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              الإجراءات المرتبطة بالملفات الحالية: {data.quickAnswer.procedures.join("، ")}.
            </p>
          ) : null}
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{data.quickAnswer.howToChoose}</p>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href={data.quickAnswer.exploreHref} className="underline-offset-4 hover:underline">
              {data.quickAnswer.exploreLabel}
            </a>
            <a href={data.quickAnswer.nextStepHref} className="underline-offset-4 hover:underline">
              {data.quickAnswer.nextStepLabel}
            </a>
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-5 md:px-8">
        {filterSlot ?? <ArabicSpecialtyCityLinks data={data} />}
      </section>

      {data.cityName ? (
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-5 md:px-8">
          <HubHeading
            eyebrow={data.cityName}
            title={`استكشاف الأطباء في ${data.place}`}
            intro="المحتوى أدناه مبني على الملفات المنشورة في هذه المدينة، لا على تعميم لدليل الهند."
          />
          <p className="mt-4 text-sm">
            <a href={arHref(data.indiaHref)} className="underline-offset-4 hover:underline">
              دليل {data.specialtyAr} في الهند
            </a>
          </p>
        </section>
      ) : null}

      <section id="specialty-doctors" className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:px-8 md:py-12">
        <HubHeading
          eyebrow="الأخصائيون"
          title="الأطباء المدرجون"
          intro="الملفات المعروضة تطابق عوامل التصفية الحالية. الترتيب أبجدي حسب المدينة والاسم، وليس تصنيفًا سريريًا."
        />
        {data.paging.total === 0 ? (
          <p className="mt-6 text-muted-foreground">
            لا يوجد أطباء يطابقون عوامل التصفية هذه. امسح حقلًا أو اطلب ملفًا وسننصحك.
          </p>
        ) : (
          <>
            <p className="mt-4 text-sm text-muted-foreground">
              عرض {data.paging.from}–{data.paging.to} من {data.paging.total}
            </p>
            <ul className="hosp-list mt-6">
              {data.paging.items.map((doctor) => (
                <li key={doctor.slug}>
                  <ArabicDoctorSsrCard doctor={doctor} />
                </li>
              ))}
            </ul>
            <ArabicSsrPager
              page={data.paging.page}
              totalPages={data.paging.totalPages}
              query={{
                destination: "India",
                city: data.citySlug,
                specialty: data.specialtyName,
              }}
              basePath="/doctors"
              label="صفحات قائمة الأطباء"
            />
          </>
        )}
      </section>

      <section id="specialty-choose" className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
        <HubHeading
          eyebrow="قرار سريري"
          title={`كيف تختار ${data.specialtyAr} في ${data.place}`}
          intro="هذه أسئلة تخطيط، وليست نظام تقييم. الإجراء والحرم والمتابعة تُؤكد كتابة."
        />
        <ol className="step-list mt-6 max-w-3xl list-decimal space-y-3 ps-5 text-sm leading-relaxed text-muted-foreground">
          {data.howToChoose.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <h3 className="sub-title mt-8 font-heading text-2xl">ما الذي تجهّزه للمراجعة؟</h3>
        <ul className="prep-list mt-4 max-w-3xl list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted-foreground">
          {data.consultPrep.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="specialty-hospitals" className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
        <HubHeading
          eyebrow="المستشفيات"
          title={`أحرام مرتبطة ${withBa(data.specialtyAr)}`}
          intro="الأعداد هي علاقات الأطباء الحالية في كل حرم. يبقى ملف المستشفى الصفحة القانونية للحرم."
        />
        <ul className="card-grid mt-6 grid gap-3 md:grid-cols-2">
          {data.hospitals.map(({ hospital, count }) => (
            <li key={hospital.slug} className="hosp-card rounded-2xl border border-border bg-white p-5">
              <a
                href={arHref(`/hospitals/${hospital.slug}`)}
                className="hosp-card__name font-heading text-2xl text-gold underline underline-offset-4"
              >
                {hospital.name}
              </a>
              <p className="hosp-card__meta mt-1 text-sm text-muted-foreground">
                {containsPlace(hospital.name, taxonomyLabel(hospital.city, "ar"))
                  ? `${count} ملفًا مدرجًا`
                  : `${taxonomyLabel(hospital.city, "ar")} · ${count} ملفًا مدرجًا`}
              </p>
              {hospital.accreditation?.trim() ? (
                <p className="accred-badge">الاعتماد على الملف: {hospital.accreditation.trim()}</p>
              ) : null}
              <a
                href={arHref(
                  hospitalsPath({
                    destination: "India",
                    city: hospital.city,
                    specialty: data.specialtyName,
                  }),
                )}
                className="hosp-card__link mt-3 inline-block text-sm underline-offset-4 hover:underline"
              >
                مستشفيات {data.specialtyAr} في {taxonomyLabel(hospital.city, "ar")}
              </a>
            </li>
          ))}
        </ul>
        <p className="after-grid mt-4 text-sm">
          <a href={arHref(data.hospitalDirectoryHref)} className="underline-offset-4 hover:underline">
            دليل مستشفيات {data.specialtyAr}
          </a>
        </p>
      </section>

      {data.procedures.length > 0 ? (
        <section id="specialty-procedures" className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
            <HubHeading
              eyebrow="الإجراءات"
              title={`إجراءات ${data.specialtyAr} المرتبطة بالملفات`}
              intro="كل إجراء يحتفظ بدليل تكلفته عند توفره. قوائم الأطباء لا تتضمن إلا علاقات الإجراءات الدقيقة."
            />
            <ul className="card-grid proc-grid mt-6 grid gap-4 md:grid-cols-2">
              {data.procedures.map((row) => (
                <li key={row.href} className="proc-card rounded-2xl border border-border bg-white p-5">
                  <p className="proc-card__name font-heading text-2xl">{row.name}</p>
                  {row.note ? (
                    <p className="proc-card__note mt-2 text-sm leading-relaxed text-muted-foreground">{row.note}</p>
                  ) : null}
                  <p className="proc-card__links mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <a href={arHref(row.href)} className="underline-offset-4 hover:underline">
                      أطباء مرتبطون {withBa(row.name)}
                    </a>
                    {row.count != null ? (
                      <span className="proc-card__count text-xs text-muted-foreground">
                        {row.count} اختصاصيًا مرتبطًا
                      </span>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {data.conditions.length > 0 ? (
        <section className="border-y border-border bg-secondary/20">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
            <HubHeading
              eyebrow="مسارات سريرية"
              title="حالات لها سياق في دليل التخصص"
              intro="هذه الروابط تأتي من دليل التخصص. ليست استنتاجًا من قائمة إجراءات الطبيب ولا ادعاءً بخبرة فردية."
            />
            <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.conditions.map((row) => (
                <li key={row.name}>
                  <a
                    href={arHref(row.href)}
                    className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
                  >
                    <p className="link-card__title font-heading text-xl">{row.name}</p>
                    <p className="link-card__meta mt-1 text-sm text-muted-foreground">دليل {data.specialtyAr}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {data.treatmentGuides.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
          <HubHeading
            eyebrow="أدلة العلاج"
            title={`أدلة علاج ${data.specialtyAr}`}
            intro="روابط أدلة التكلفة والعلاج الحالية في GAF. ليست مقالات سريرية جديدة على هذه الصفحة."
          />
          <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.treatmentGuides.map((row) => (
              <li key={row.href}>
                <a
                  href={arHref(row.href)}
                  className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
                >
                  <p className="link-card__title font-heading text-xl">{row.name}</p>
                  <p className="link-card__meta mt-1 text-sm text-muted-foreground">عرض الدليل</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="specialty-costs" className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
        <HubHeading
          eyebrow="التكلفة"
          title={`تكاليف ${data.specialtyAr} في ${data.place}`}
          intro="هذه أدلة التكلفة الحالية في GAF. ليست أسعارًا خاصة بكل طبيب."
        />
        <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.costs.map((row) => (
            <li key={row.href}>
              <a
                href={arHref(row.href)}
                className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
              >
                <p className="link-card__title font-heading text-xl">{row.name}</p>
                <p className="link-card__meta mt-1 text-sm text-muted-foreground">عرض دليل التكلفة</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {!data.cityName && data.cities.length > 0 ? (
        <section id="specialty-cities" className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
            <HubHeading
              eyebrow="المدن"
              title={`${data.specialtyAr} حسب المدينة`}
              intro="صفحات المدينة تستخدم أعداد الكتالوج الحيّة. التوليفات الفارغة لا تُنشر كعناوين ضعيفة."
            />
            <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {data.cities.map((city) => (
                <li key={city.href}>
                  <a
                    href={arHref(city.href)}
                    className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
                  >
                    <p className="link-card__title font-heading text-xl">{city.name}</p>
                    <p className="link-card__meta mt-1 text-sm text-muted-foreground">{city.count} ملفًا مدرجًا</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {data.cityName && data.cities.length > 1 ? (
        <section id="specialty-cities" className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
            <HubHeading
              eyebrow="مدن أخرى"
              title={`أدلة ${data.specialtyAr} في مدن هندية أخرى`}
              intro="بعد دليل هذه المدينة: انتقل إلى مدينة أخرى فقط إذا كانت الملفات المنشورة هناك ذات صلة بحالتك."
            />
            <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {data.cities
                .filter((city) => city.href !== data.path)
                .map((city) => (
                  <li key={city.href}>
                    <a
                      href={arHref(city.href)}
                      className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
                    >
                      <p className="link-card__title font-heading text-xl">{city.name}</p>
                      <p className="link-card__meta mt-1 text-sm text-muted-foreground">{city.count} ملفًا مدرجًا</p>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      ) : null}

      {data.relatedSpecialties.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
          <HubHeading
            eyebrow="تخصصات ذات صلة"
            title="أدلة أطباء لتخصصات مرتبطة"
            intro="روابط تخصصات مرتبطة من ملف التخصص. ليست توصية سريرية فردية."
          />
          <ul className="card-grid mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.relatedSpecialties.map((row) => (
              <li key={row.href}>
                <a
                  href={arHref(row.href)}
                  className="link-card block rounded-2xl border border-border bg-white p-5 hover:border-primary/30"
                >
                  <p className="link-card__title font-heading text-xl">{row.name}</p>
                  <p className="link-card__meta mt-1 text-sm text-muted-foreground">دليل الأطباء</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="specialty-faqs" className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
          <div className="hub-head">
            <p className="eyebrow">أسئلة شائعة</p>
            <h2 className="font-heading text-3xl">أسئلة شائعة عن {data.specialtyAr} في {data.place}</h2>
            <p className="prose-gaf mt-3">إجابات للمرضى الدوليين الناطقين بالعربية. ليست تشخيصًا فرديًا ولا تغني عن تقييم الفريق المعالج.</p>
          </div>
          <div className="faq-grid mt-8 grid gap-4 md:grid-cols-2">
            {data.faqs.map((row) => (
              <article key={row.q} className="faq-card rounded-2xl border border-border bg-card px-5 py-4">
                <h3 className="font-medium leading-snug">{row.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{row.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="specialty-cta" className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
        <div className="cta-card rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="font-heading text-3xl">اطلب المساعدة في مراجعة حالتك الطبية</h2>
          <p className="prose-gaf mt-3 max-w-3xl">
            يمكنك مشاركة التقارير الطبية المتاحة لطلب المساعدة في استكشاف الأطباء والمستشفيات المناسبة. يعتمد قبول الحالة والخطة العلاجية على مراجعة الفريق الطبي المختص.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.selectionNote}</p>
          <p className="mt-6">
            <a
              href={wa.primary}
              className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
              target="_blank"
              rel="noreferrer noopener"
            >
              اطلب المساعدة في مراجعة حالتك الطبية
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
