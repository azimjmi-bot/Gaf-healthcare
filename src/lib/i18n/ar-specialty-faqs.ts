/**
 * Arabic FAQs for doctor directories.
 *
 * Radiation Oncology keeps its authored FAQ set in radiation-oncology-ar.ts.
 * Every other specialty page builds fact-based FAQs from the same catalog
 * relationships the directory lists. Generic (non-specialty) doctor pages use
 * DOCTOR_DIRECTORY_FAQS_AR — directory methodology only, never radiation copy.
 */
import { countedNoun, genitivePlural } from "@/lib/i18n/arabic-grammar";

export type ArabicSpecialtyFaqFacts = {
  specialtyAr: string;
  roleMany: string;
  roleOne: string;
  careItemsAr: string;
  place: string;
  doctorCount: number;
  cityCount: number;
  hospitalCount: number;
  cityList: string;
  hospitalList: string;
  procedureList: string;
  costHref?: string;
  procedureAr?: string;
};

/** Generic doctor-directory FAQs (country / city facets without a specialty hub). */
export const DOCTOR_DIRECTORY_FAQS_AR = [
  {
    q: "كيف أختار الطبيب المناسب لحالتي؟",
    a: "صفِّ الأطباء حسب البلد ثم المدينة ثم التخصص ثم الإجراء. راجع التخصص وسنوات الخبرة والمستشفى والمدينة والإجراءات المرتبطة بالملف. القرار السريري يبقى لك وللطبيب المرخّص بعد مراجعة السجلات.",
  },
  {
    q: "هل يمكن مقارنة أكثر من طبيب قبل السفر؟",
    a: "نعم. يمكنك فتح عدة ملفات ومقارنة التخصص والخبرة والمستشفى والمدينة والإجراءات المعروضة. المقارنة تعتمد على حقول الكتالوج وليست ترتيبًا سريريًا.",
  },
  {
    q: "كيف تُدرَج ملفات الأطباء على GAF Healthcare؟",
    a: "تُرتَّب الملفات وفق البلد ثم المدينة ثم التخصص ثم الإجراء. المعلومات مأخوذة من بيانات الحرم الطبي والشهادات المتاحة لدينا. لا ندّعي أن كل اسم هو الأنسب لكل حالة.",
  },
  {
    q: "هل أستطيع اختيار الطبيب حسب إجراء علاجي محدد؟",
    a: "نعم. اربط البحث بالإجراء عندما تكون العلاقة موثّقة في الكتالوج. يظهر الملف مرة واحدة حتى لو تعددت الإجراءات المرتبطة به.",
  },
  {
    q: "هل يستقبل الأطباء المدرجون مرضى دوليين؟",
    a: "كثير من الاستشاريين في الحرم الشريكة يراجعون ملفات القادمين من الخارج. توفر الموعد وخدمات المرضى الدوليين يختلف حسب الطبيب والمستشفى، ولذلك نراجع السجلات قبل اقتراح تاريخ سفر.",
  },
  {
    q: "هل يمكن طلب رأي ثانٍ قبل حجز الطيران؟",
    a: "نعم. أرسل التقارير والتصوير وخلاصة العلاج السابق إن وُجدت. يراجع الاستشاري الملف ثم تلتقيانه على الكاميرا عند التوفر. لا يُثبَّت موعد السفر قبل أن تصمد الخطة أمام تلك المراجعة.",
  },
  {
    q: "هل أتحدث مع الاستشاري قبل السفر إلى الهند؟",
    a: "في معظم الحالات نعم. المكالمة المرئية جزء من مسار GAF Healthcare: منسّق باسمك، ملف طبي، ثم لقاء مع الاستشاري. العربون بعد الاتفاق لا قبله.",
  },
  {
    q: "هل تساعد GAF Healthcare في اختيار المستشفى إلى جانب الطبيب؟",
    a: "نعم. نربط الاستشاري بحرم مناسب في المدينة التي تناسب الإجراء، مع نطاق تكلفة تخطيطي لا يُعد عرض سعر. العرض الكتابي يصدر بعد مراجعة البروتوكول.",
  },
];

/**
 * @deprecated Radiation-specific copy leaked onto every Arabic doctor directory.
 * Kept as an alias name only for tests that still import it while migrating;
 * new callers must use DOCTOR_DIRECTORY_FAQS_AR or buildArabicSpecialtyFaqs().
 */
export const DOCTOR_FAQS_AR = DOCTOR_DIRECTORY_FAQS_AR;

function arabicList(values: string[]) {
  if (values.length === 0) return "";
  if (values.length === 1) return values[0];
  if (values.length === 2) return `${values[0]} و${values[1]}`;
  return `${values.slice(0, -1).join("، ")} و${values.at(-1)}`;
}

export function buildArabicSpecialtyFaqs(facts: ArabicSpecialtyFaqFacts): { q: string; a: string }[] {
  const {
    specialtyAr,
    roleMany,
    roleOne,
    careItemsAr,
    place,
    doctorCount,
    cityList,
    hospitalList,
    procedureList,
    costHref,
    procedureAr,
  } = facts;
  const roleGenitive = genitivePlural(roleMany);

  if (procedureAr) {
    const faqs = [
      {
        q: `ما هو ${procedureAr}؟`,
        a: `التعريف المختصر في دليل التكلفة المرتبط بالإجراء هو المرجع السريري. هذه الصفحة دليل أطباء وليست مقالة علاجية ثانية. افتح دليل التكلفة للتفاصيل بعد مراجعة السجلات.`,
      },
      {
        q: `أي من ${roleGenitive} يرتبطون بهذا الإجراء؟`,
        a: `يظهر في ${place} حاليًا ${countedNoun(doctorCount, "publishedDoctor")} بعلاقة إجراء دقيقة لـ${procedureAr}. البطاقة لا تُعرض على أساس التخصص وحده.`,
      },
      {
        q: `أي مستشفيات ترتبط بهذا الإجراء؟`,
        a: hospitalList
          ? `العلاقات الحالية في ${place} تشمل ${hospitalList}. أكّد الحرم المعالج كتابة؛ اسم المستشفى ليس جرد أجهزة.`
          : `لا يوجد حاليًا مستشفى مرتبط بهذا الإجراء عبر ${roleOne} في ${place}.`,
      },
      {
        q: `في أي مدن هندية تظهر علاقات هذا الإجراء؟`,
        a: cityList
          ? `تظهر العلاقات الحالية في ${cityList}. أعداد المدن تستخدم نفس ربط الطبيب بالإجراء في هذه الصفحة.`
          : `لا توجد حاليًا مدينة بعلاقة طبيب موثّقة لهذا الإجراء في الكتالوج.`,
      },
    ];
    if (costHref) {
      faqs.push({
        q: `ما تكلفة هذا الإجراء؟`,
        a: `لا نخترع سعرًا خاصًا بكل طبيب في دليل الأطباء. استخدم دليل تكلفة ${procedureAr} لنطاقات التخطيط، ثم اطلب تقديرًا مكتوبًا بعد مراجعة السجلات.`,
      });
    }
    faqs.push({
      q: `كيف أقارن بين ${roleGenitive} لهذا الإجراء؟`,
      a: "قارن الخبرة والمؤهلات والمستشفى والمدينة وعلاقات الإجراءات الموثّقة. المقارنة ليست ادعاء تفوق سريري.",
    });
    return faqs;
  }

  const faqs = [
    {
      q: `ما تخصص ${specialtyAr}؟`,
      a: `هذه الصفحة دليل ${roleGenitive} في ${place}. السياق السريري التفصيلي يبقى في دليل التكلفة والعلاج المرتبط بالتخصص، وليس في ترتيب أسماء الأطباء.`,
    },
    {
      q: `ما دور ${roleOne}؟`,
      a: `يقيّم ${roleOne} التشخيص ذي الصلة، ويشرح ${careItemsAr} المناسبة، وينسّق التقييم والمتابعة، ويناقش البدائل والمخاطر الجوهرية. الدليل لا يرتّب الأطباء سريريًا.`,
    },
    {
      q: `كيف أجد ${roleGenitive} في ${place}؟`,
      a: `يعرض الكتالوج حاليًا ${countedNoun(doctorCount, "publishedDoctor")} تطابق هذه القائمة. صفِّ حسب المدينة أو المستشفى أو الإجراء الموثّق. عبارة «أفضل» صيغة بحث شائعة وليست تصنيفًا علاجيًا.`,
    },
    {
      q: `أي مدن في الهند تضم ${roleGenitive}؟`,
      a: cityList
        ? `يظهر ${roleMany} المدرجون حاليًا في ${cityList}. الأعداد حقائق دليل وليست درجات جودة.`
        : `لا توجد حاليًا مدينة فيها ${roleOne} مدرج في هذا الكتالوج.`,
    },
    {
      q: `ما ${careItemsAr} المرتبطة بهذا التخصص؟`,
      a: procedureList
        ? `يربط الكتالوج حاليًا ${roleGenitive} بالإجراءات التالية: ${procedureList}. تُنشر صفحات الإجراء عندما تتوفر علاقات أطباء كافية.`
        : `لا يوجد حاليًا إجراء مرتبط بعلاقة طبيب موثّقة لهذا التخصص.`,
    },
    {
      q: `أي مستشفيات يرتبط بها ${roleMany}؟`,
      a: hospitalList
        ? `المستشفيات ذات العلاقات الحالية تشمل ${hospitalList}. يبقى ملف المستشفى الصفحة القانونية للحرم.`
        : `لا يوجد حاليًا مستشفى مرتبط عبر ${roleOne} لهذه التصفية.`,
    },
    {
      q: `كيف أقارن بين ${roleGenitive}؟`,
      a: "استخدم الملفات لمقارنة الخبرة والمؤهلات والمستشفى والمدينة والإجراءات الموثّقة. المقارنة تعتمد على حقول الكتالوج فقط.",
    },
    {
      q: `هل يمكن للمرضى الدوليين مراجعة الحالة قبل السفر؟`,
      a: `نعم في معظم الحالات. أرسل التقارير والتصوير، ويراجع ${roleOne} الملف قبل تثبيت السفر. يعتمد القبول والخطة على تقييم الفريق الطبي المختص.`,
    },
  ];

  if (costHref) {
    faqs.splice(5, 0, {
      q: `أين أجد أدلة تكلفة ${specialtyAr}؟`,
      a: `استخدم دليل تكلفة ${specialtyAr} لنطاقات التخطيط. الأرقام ليست عرض سعر شخصيًا، والعرض الكتابي يصدر بعد مراجعة السجلات.`,
    });
  }

  return faqs;
}

export function joinArabicList(values: string[]) {
  return arabicList(values);
}
