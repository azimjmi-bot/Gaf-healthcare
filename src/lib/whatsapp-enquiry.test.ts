import assert from "node:assert/strict";
import test from "node:test";
import { UI_MESSAGE_FIELDS } from "@/lib/i18n/messages";
import { UI as AR } from "@/lib/i18n/catalogs/ar";
import { site } from "@/lib/site";
import {
  WHATSAPP_ENQUIRY_MESSAGE_AR,
  WHATSAPP_ENQUIRY_MESSAGE_EN,
  arabicWhatsAppFloatMarkup,
  whatsappEnquiryHref,
  whatsappEnquiryMessage,
  whatsappEnquiryNumber,
} from "@/lib/whatsapp-enquiry";

test("enquiry templates stay aligned with the EN/AR UI catalogs", () => {
  assert.equal(UI_MESSAGE_FIELDS["wa.floatMessage"], WHATSAPP_ENQUIRY_MESSAGE_EN);
  assert.equal(AR["wa.floatMessage"], WHATSAPP_ENQUIRY_MESSAGE_AR);
});

test("English and Arabic float links use the shared number and URL-encoded questionnaires", () => {
  assert.equal(whatsappEnquiryNumber(), site.whatsapp);
  assert.equal(whatsappEnquiryNumber(), "919044346292");

  const en = whatsappEnquiryHref("en");
  const ar = whatsappEnquiryHref("ar");
  assert.match(en, /^https:\/\/wa\.me\/919044346292\?text=/);
  assert.match(ar, /^https:\/\/wa\.me\/919044346292\?text=/);

  const enText = decodeURIComponent(en.slice(en.indexOf("text=") + 5));
  const arText = decodeURIComponent(ar.slice(ar.indexOf("text=") + 5));
  assert.equal(enText, WHATSAPP_ENQUIRY_MESSAGE_EN);
  assert.equal(arText, WHATSAPP_ENQUIRY_MESSAGE_AR);
  assert.match(enText, /^I would like assistance with medical treatment\./);
  assert.match(arText, /^أود الحصول على المساعدة بشأن العلاج الطبي\./);
  assert.doesNotMatch(enText, /Hello GAF Healthcare Team/);
  assert.doesNotMatch(arText, /GAF Healthcare/);
  assert.match(enText, /Patient's full name:/);
  assert.match(arText, /اسم المريض الكامل:/);
  assert.equal(whatsappEnquiryMessage("fr"), WHATSAPP_ENQUIRY_MESSAGE_EN);
});

test("Arabic SSR float markup includes one wa-float, the Arabic template, and no duplicate", () => {
  const html = arabicWhatsAppFloatMarkup({
    title: "الدردشة على واتساب",
    status: "متصل الآن",
    sla: "الرد خلال نحو 15 دقيقة",
    aria: "الدردشة مع GAF Healthcare على واتساب",
  });
  assert.equal((html.match(/class="wa-float"/g) || []).length, 1);
  assert.match(html, /wa\.me\/919044346292\?text=/);
  assert.match(html, /dir="rtl"|lang="ar"|اسم المريض|%D8%A7%D8%B3%D9%85/);
  const text = decodeURIComponent(html.slice(html.indexOf("text=") + 5).split('"')[0]!);
  assert.equal(text, WHATSAPP_ENQUIRY_MESSAGE_AR);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noreferrer noopener"/);
});
