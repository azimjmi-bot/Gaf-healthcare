import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const cms = JSON.parse(readFileSync(path.join(root, "content", "cms.json"), "utf8"));
const baseline = JSON.parse(readFileSync(path.join(root, "scripts", "check", "blog-content-baseline.json"), "utf8"));
const upload = (url) => path.join(root, "public", url.replace(/^\//, ""));

test("every baseline article (production R2 + main-only) is still in content/cms.json", () => {
  const slugs = new Set(cms.articles.map((article) => article.slug));
  assert.deepEqual(baseline.articleSlugs.filter((slug) => !slugs.has(slug)), []);
  assert.equal(slugs.size, cms.articles.length, "article slugs are unique");
  assert.equal(new Set(cms.articles.map((article) => article.id)).size, cms.articles.length, "article ids are unique");
  assert.equal(baseline.articleSlugs.length, 112);
});

test("the main-only HIPEC ovarian cancer article is preserved and published", () => {
  const article = cms.articles.find((entry) => entry.slug === "hipec-surgery-for-ovarian-cancer");
  assert.ok(article);
  assert.equal(article.status, "published");
  assert.equal(article.id, "art_hipec_ovarian_cancer");
});

test("every baseline media item and tag is still registered", () => {
  const media = new Set(cms.media.map((item) => item.url));
  assert.deepEqual(baseline.mediaUrls.filter((url) => !media.has(url)), []);
  const tags = new Set(cms.tags);
  assert.deepEqual(baseline.tags.filter((tag) => !tags.has(tag)), []);
});

test("every registered media file and every article image exists under public/uploads", () => {
  const referenced = new Set(cms.media.map((item) => item.url));
  for (const article of cms.articles) {
    for (const url of [article.image, article.ogImage]) if (url?.startsWith("/uploads/")) referenced.add(url);
    const text = JSON.stringify(article);
    for (const match of text.matchAll(/\/uploads\/[A-Za-z0-9_./%-]+\.(?:webp|png|jpe?g|svg|gif|avif)/g)) referenced.add(match[0]);
  }
  assert.deepEqual([...referenced].filter((url) => !existsSync(upload(url))), []);
});

test("the eight orphan uploads recovered from production R2 are kept in Git", () => {
  assert.equal(baseline.orphanUploads.length, 8);
  assert.deepEqual(baseline.orphanUploads.filter((url) => !existsSync(upload(url))), []);
  assert.equal(baseline.orphanUploads.filter((url) => /hipec-gastric-cancer/.test(url)).length, 7);
});
