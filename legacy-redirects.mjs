/**
 * Permanent redirects for URLs of the previous sites on this domain that have
 * a real successor here. Imported by next.config.mjs; patterns use Next's
 * path-to-regexp syntax. Old URLs without a successor are answered 410 by
 * src/proxy.ts (see src/lib/legacy-urls.ts).
 *
 * Order matters: Next applies the first matching redirect.
 */
export const legacyRedirects = [
  // WordPress (core and Yoast) sitemap names still submitted or remembered by
  // Search Console: wp-sitemap.xml, wp-sitemap-posts-post-1.xml,
  // post-sitemap.xml, page-sitemap.xml, post-sitemap2.xml, …
  { source: "/wp-sitemap:suffix(.*)", destination: "/sitemap.xml", permanent: true },
  {
    source: "/:name([a-z0-9_-]+)-sitemap:page(\\d*)\\.xml",
    destination: "/sitemap.xml",
    permanent: true,
  },
  // Old WordPress content sections
  { source: "/doctor/dr-naresh-trehan", destination: "/doctors/dr-naresh-trehan", permanent: true },
  { source: "/doctor/:path*", destination: "/doctors", permanent: true },
  { source: "/doctors2", destination: "/doctors", permanent: true },
  { source: "/hospital/:path*", destination: "/hospitals", permanent: true },
  { source: "/hospital_country/india", destination: "/hospitals/India", permanent: true },
  { source: "/hospital_country/:path*", destination: "/hospitals", permanent: true },
  { source: "/specialities/:path+", destination: "/specialties", permanent: true },
  { source: "/treatments_detail", destination: "/treatments", permanent: true },
  // Exact remaps from the gafhealthcare.in rebuild inventory. Only these three
  // treatment paths have a verified live twin (HTTP 200, indexable). No
  // wildcards and no fuzzy matches — unmatched old URLs stay unresolved here.
  {
    source: "/treatments/bone-marrow-transplant",
    destination: "/treatments/bone-marrow-transplant-in-india",
    permanent: true,
  },
  {
    source: "/treatments/prostate-cancer-treatment",
    destination: "/treatments/prostate-cancer-treatment-in-india",
    permanent: true,
  },
  {
    source: "/treatments/rhinoplasty",
    destination: "/treatments/rhinoplasty-in-india",
    permanent: true,
  },
  // Approved Batch J/K equivalents (2026-11-21): orphan plural slugs with a live
  // catalogue successor. Exact matches only; the retired ones without a
  // successor are 410 in src/lib/legacy-urls.ts.
  { source: "/doctors/dr-meet-kumar", destination: "/doctors/dr-meet-kumar-1", permanent: true },
  { source: "/doctors/dr-mohd-qaleem", destination: "/doctors/dr-mohd-qaleem-1", permanent: true },
  { source: "/doctors/dr-vineet-goel", destination: "/doctors/dr-vineet-goel-1", permanent: true },
  { source: "/hospitals/wockhardt-hospital-mumbai", destination: "/hospitals/wockhardt-hospital", permanent: true },
  // Verified nested -> flat treatment successor (clinical and search-intent equivalent).
  {
    source: "/treatments/cardiology/pacemaker-implantation",
    destination: "/treatments/pacemaker-implantation-in-india",
    permanent: true,
  },
  { source: "/blog", destination: "/blogs", permanent: true },
  { source: "/blog/:path*", destination: "/blogs", permanent: true },
];
