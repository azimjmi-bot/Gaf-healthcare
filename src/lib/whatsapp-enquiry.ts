import { site, whatsappHref } from "@/lib/site";
import type { AppLocale } from "@/lib/i18n/languages";

/**
 * Patient-enquiry templates for the floating WhatsApp CTA.
 * Visitors review and send manually in WhatsApp — the site never auto-sends.
 */
export const WHATSAPP_ENQUIRY_MESSAGE_EN = `Hello GAF Healthcare Team,

I would like assistance with medical treatment.

1. Patient's full name:
2. Patient's age:
3. City and country:
4. Medical condition / treatment required:
5. Do you have medical reports? Yes / No

Please guide me regarding treatment options and the next steps.`;

export const WHATSAPP_ENQUIRY_MESSAGE_AR = `مرحباً بفريق GAF Healthcare،

أود الحصول على المساعدة بشأن العلاج الطبي.

1. اسم المريض الكامل:
2. عمر المريض:
3. المدينة والدولة:
4. الحالة الطبية / العلاج المطلوب:
5. هل تتوفر لديكم تقارير طبية؟ نعم / لا

يرجى إرشادي بشأن خيارات العلاج والخطوات التالية.`;

export function whatsappEnquiryMessage(locale: AppLocale): string {
  return locale === "ar" ? WHATSAPP_ENQUIRY_MESSAGE_AR : WHATSAPP_ENQUIRY_MESSAGE_EN;
}

export function whatsappEnquiryHref(locale: AppLocale): string {
  return whatsappHref(whatsappEnquiryMessage(locale));
}

const WA_ICON_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z";

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/**
 * Floating WhatsApp CTA markup for the static Arabic directory HTML shell
 * (those documents do not mount the App Router layout / WhatsAppFloat).
 */
export function arabicWhatsAppFloatMarkup(copy: {
  title: string;
  status: string;
  sla: string;
  aria: string;
}): string {
  const href = escapeAttr(whatsappEnquiryHref("ar"));
  const title = escapeAttr(copy.title);
  const status = escapeAttr(copy.status);
  const sla = escapeAttr(copy.sla);
  const aria = escapeAttr(copy.aria);
  return `<a class="wa-float" href="${href}" target="_blank" rel="noreferrer noopener" aria-label="${aria}"><span class="wa-float__icon"><svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="${WA_ICON_PATH}"/></svg></span><span class="wa-float__copy"><span class="wa-float__title">${title}</span><span class="wa-float__meta"><span class="wa-float__dot" aria-hidden="true"></span><span class="wa-float__status">${status}</span><span aria-hidden="true">·</span><span>${sla}</span></span></span></a>`;
}

/** Sanity helper for tests — confirms we never invent a second number. */
export function whatsappEnquiryNumber(): string {
  return site.whatsapp;
}
