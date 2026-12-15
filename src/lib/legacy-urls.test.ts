import { readFileSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { test } from "node:test";
import { LEGACY_GONE_HTML, isLegacyGonePath, isLegacyWordpressQuery } from "./legacy-urls";

test("old WordPress sitemap entries without a successor are gone", () => {
  for (const path of [
    "/product/wall-clock",
    "/product-category/furniture",
    "/product-tag/wood",
    "/shop",
    "/shop-2",
    "/cart",
    "/checkout-2",
    "/my-account",
    "/portfolio/book-cover",
    "/portfolio-category/branding",
    "/portfolios/masonry-detailed-portfolio-2-columns",
    "/pages/about-classic",
    "/pages/privacy-policy",
    "/category/general",
    "/tag/business",
    "/type/audio",
    "/author/gafhealthcare",
    "/sample-page",
    "/classic",
    "/modern-sidebar",
    "/standard-post",
    "/video-post",
    "/terms-and-conditions",
  ]) {
    assert.equal(isLegacyGonePath(path), true, path);
  }
});

test("WordPress system paths are gone", () => {
  for (const path of [
    "/wp-json",
    "/wp-json/wp/v2/posts",
    "/wp-content/uploads/2021/01/logo.png",
    "/wp-includes/js/jquery/jquery.min.js",
    "/wp-admin",
    "/wp-login.php",
    "/xmlrpc.php",
    "/wp-cron.php",
    "/feed",
    "/comments/feed",
    "/blog/feed",
    "/category/general/feed",
  ]) {
    assert.equal(isLegacyGonePath(path), true, path);
  }
});

test("current site paths are never treated as gone", () => {
  for (const path of [
    "/",
    "/doctors",
    "/doctors/India/Delhi-NCR/Radiation-Oncology",
    "/doctors/dr-naresh-trehan",
    "/doctors/dr-meet-kumar-1",
    "/doctors/dr-mohd-qaleem-1",
    "/doctors/dr-vineet-goel-1",
    "/hospitals/India",
    "/hospitals/wockhardt-hospital",
    // Held out of Batch K 410 pending Links review.
    "/hospitals/tata-memorial-hospital-mumbai",
    "/ireland",
    "/ireland/rhinoplasty-abroad",
    "/treatments/breast-cancer-treatment-in-india",
    "/specialties",
    "/costs/gamma-knife",
    "/blogs",
    "/blogs/breast-cancer-treatment-by-stage",
    "/consult",
    "/kenya/treatment-in-india",
    "/ar/doctors/India",
    "/cms/login",
    "/api/cms/login",
    "/sitemap.xml",
    "/sitemap_index.xml",
    "/sitemap-en.xml",
    "/robots.txt",
    "/_next/static/chunks/main.js",
  ]) {
    assert.equal(isLegacyGonePath(path), false, path);
  }
});

test("proposed Batch J/K obsolete plural profiles are gone", () => {
  for (const path of [
    "/doctors/dr-dhruv-zutshi",
    "/doctors/dr-yugal-kishore-mishra",
    "/hospitals/best-hospitals-for-knee-replacement-in-india",
    "/hospitals/sims-hospital-vadapalani-chennai",
    "/doctors/dr-dhruv-zutshi/",
  ]) {
    assert.equal(isLegacyGonePath(path), true, path);
  }
  // Verified 308 sources must not 410 — next.config handles them.
  // Seven held URLs with a plausible successor must also stay out of 410.
  for (const path of [
    "/doctors/dr-meet-kumar",
    "/doctors/dr-mohd-qaleem",
    "/doctors/dr-vineet-goel",
    "/hospitals/wockhardt-hospital-mumbai",
    // Pacemaker nested→flat (PR #45): redirect must win; never answer 410 here.
    "/treatments/cardiology/pacemaker-implantation",
    "/treatments/pacemaker-implantation-in-india",
    "/doctors/dr-krishna-s-iyer",
    "/doctors/dr-rahul-jain-plastic-surgeon",
    "/doctors/dr-shiv-choudhary",
    "/hospitals/apollo-hospitals-jubilee-hills-hyderabad",
    "/hospitals/apollo-hospitals-new-delhi",
    "/hospitals/fortis-escorts-heart-institute-new-delhi",
    "/hospitals/gleneagles-global-hospitals-mumbai",
  ]) {
    assert.equal(isLegacyGonePath(path), false, path);
  }
});

test("the 410 body is small, noindex and links back into the site", () => {
  assert.ok(LEGACY_GONE_HTML.length < 1024);
  assert.match(LEGACY_GONE_HTML, /name="robots" content="noindex"/);
  assert.match(LEGACY_GONE_HTML, /href="\/"/);
});

test("multi-segment singular section leftovers are gone", () => {
  for (const path of ["/doctor/a/b", "/hospital/city/slug", "/blog/2020/01/old-post"]) {
    assert.equal(isLegacyGonePath(path), true, path);
  }
  for (const path of ["/doctor/dr-naresh-trehan", "/hospital/apollo-delhi", "/blog/some-post"]) {
    assert.equal(isLegacyGonePath(path), false, path);
  }
});

test("WordPress p and page_id queries are treated as gone", () => {
  assert.equal(isLegacyWordpressQuery(new URLSearchParams("p=123")), true);
  assert.equal(isLegacyWordpressQuery(new URLSearchParams("page_id=5")), true);
  assert.equal(isLegacyWordpressQuery(new URLSearchParams("page=2")), false);
  assert.equal(isLegacyWordpressQuery(new URLSearchParams("hospital=apollo")), false);
});

test("no retired Batch J/K path collides with a live catalogue profile", () => {
  const source = readFileSync(path.join(process.cwd(), "src", "lib", "legacy-urls.ts"), "utf8");
  const block = source.split("LEGACY_GONE_EXACT_PATHS = new Set([")[1]?.split("]);")[0] ?? "";
  const retired = [...block.matchAll(/"\/(doctors|hospitals)\/([^"]+)"/g)].map((match) => ({ kind: match[1], slug: match[2] }));
  assert.equal(retired.length, 33);
  const catalog = JSON.parse(readFileSync(path.join(process.cwd(), "src", "data", "ginger-catalog.json"), "utf8")) as {
    doctors: { slug: string }[];
    hospitals: { slug: string }[];
  };
  const live = {
    doctors: new Set(catalog.doctors.map((doctor) => doctor.slug)),
    hospitals: new Set(catalog.hospitals.map((hospital) => hospital.slug)),
  };
  assert.deepEqual(
    retired.filter(({ kind, slug }) => live[kind as "doctors" | "hospitals"].has(slug)),
    [],
  );
});
