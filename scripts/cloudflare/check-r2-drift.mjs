#!/usr/bin/env node
/**
 * Read-only drift check between Git (the working tree) and the production R2
 * buckets the Worker actually serves.
 *
 * Rule: Git must be a superset of R2. Anything R2 serves that Git lacks is
 * drift, because the next Git-driven content procedure could silently drop it.
 * Git being ahead of R2 (an edit not yet published) is reported, not failed.
 *
 * Safety:
 *   - Uses CLOUDFLARE_AUDIT_API_TOKEN (read-only) and CLOUDFLARE_ACCOUNT_ID.
 *   - Every request goes through `get()`, which only ever issues GET.
 *   - Never writes to R2, Git, or anything else.
 *
 * Usage:
 *   node scripts/cloudflare/check-r2-drift.mjs [--json] [--skip-if-no-token]
 *
 * Exit codes: 0 no drift, 1 drift found, 2 could not run (auth, network).
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

export const CONTENT_BUCKET = "gaf-content-production";
export const STATIC_BUCKET = "gaf-static-production";

/** Content keys that are runtime/bookkeeping, not editorial content in Git. */
export const IGNORED_CONTENT_KEYS = new Set([
  "content/.manifest.json",
  "content/.version.json",
  "content/ai-generations.json",
]);

const stable = (value) => JSON.stringify(sortKeys(value));
const sortKeys = (value) => {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sortKeys(value[key])]));
  }
  return value;
};

/** Parsed-JSON equality; R2 mixes \uXXXX escapes so raw bytes never match. */
export const sameJson = (a, b) => stable(a) === stable(b);

/**
 * Compare Git's cms.json to R2's. Failures: anything in R2 that Git lacks, or
 * an article R2 changed more recently than Git's copy.
 */
export function compareCms(git, r2) {
  const gitArticles = new Map((git.articles ?? []).map((article) => [article.slug, article]));
  const missingArticles = [];
  const r2Newer = [];
  const gitNewer = [];
  for (const article of r2.articles ?? []) {
    const mine = gitArticles.get(article.slug);
    if (!mine) {
      missingArticles.push(article.slug);
      continue;
    }
    if (sameJson(mine, article)) continue;
    const theirs = Date.parse(article.updatedAt ?? "") || 0;
    const ours = Date.parse(mine.updatedAt ?? "") || 0;
    (theirs > ours ? r2Newer : gitNewer).push(article.slug);
  }
  const gitMedia = new Set((git.media ?? []).map((item) => item.url));
  const gitTags = new Set(git.tags ?? []);
  const r2Slugs = new Set((r2.articles ?? []).map((article) => article.slug));
  return {
    missingArticles,
    r2Newer,
    gitNewer,
    missingMedia: (r2.media ?? []).map((item) => item.url).filter((url) => !gitMedia.has(url)),
    missingTags: (r2.tags ?? []).filter((tag) => !gitTags.has(tag)),
    gitOnlyArticles: [...gitArticles.keys()].filter((slug) => !r2Slugs.has(slug)),
    settingsDiffer: !sameJson(git.settings ?? null, r2.settings ?? null),
    categoriesDiffer: !sameJson(git.categories ?? null, r2.categories ?? null),
  };
}

/**
 * Compare R2 `uploads/` objects to Git files. `gitFiles` maps key -> md5.
 * Multipart etags (containing "-") cannot be checked against an md5.
 */
export function compareUploads(gitFiles, r2Objects) {
  const missingInGit = [];
  const bytesDiffer = [];
  const unverifiable = [];
  const r2Keys = new Set();
  for (const object of r2Objects) {
    r2Keys.add(object.key);
    const md5 = gitFiles.get(object.key);
    if (md5 === undefined) missingInGit.push(object.key);
    else if (object.etag.includes("-")) unverifiable.push(object.key);
    else if (md5 !== object.etag) bytesDiffer.push(object.key);
  }
  return {
    missingInGit,
    bytesDiffer,
    unverifiable,
    gitOnly: [...gitFiles.keys()].filter((key) => !r2Keys.has(key)),
  };
}

/** Compare the other content JSON objects. `gitByKey` maps key -> parsed JSON. */
export function compareContentObjects(gitByKey, r2ByKey) {
  const missingInGit = [];
  const differ = [];
  for (const [key, value] of r2ByKey) {
    if (!gitByKey.has(key)) missingInGit.push(key);
    else if (!sameJson(gitByKey.get(key), value)) differ.push(key);
  }
  return { missingInGit, differ };
}

export const hasDrift = (report) =>
  report.cms.missingArticles.length > 0 ||
  report.cms.r2Newer.length > 0 ||
  report.cms.missingMedia.length > 0 ||
  report.cms.missingTags.length > 0 ||
  report.uploads.missingInGit.length > 0 ||
  report.uploads.bytesDiffer.length > 0 ||
  report.content.missingInGit.length > 0;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

export function readGit() {
  const uploads = new Map();
  for (const file of walk(path.join(root, "public", "uploads"))) {
    if (path.basename(file) === ".gitkeep") continue;
    const key = path.relative(path.join(root, "public"), file).split(path.sep).join("/");
    uploads.set(key, createHash("md5").update(readFileSync(file)).digest("hex"));
  }
  const content = new Map();
  for (const file of walk(path.join(root, "content"))) {
    if (!file.endsWith(".json")) continue;
    const key = path.relative(root, file).split(path.sep).join("/");
    content.set(key, JSON.parse(readFileSync(file, "utf8")));
  }
  return { uploads, content };
}

function client({ token, accountId, fetchImpl = fetch }) {
  const base = `https://api.cloudflare.com/client/v4/accounts/${accountId}/r2/buckets`;
  const get = async (url, as) => {
    const response = await fetchImpl(url, { method: "GET", headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) throw new Error(`GET ${url.replace(accountId, "<account>")} -> ${response.status}`);
    return as === "json" ? response.json() : response.text();
  };
  const list = async (bucket, prefix) => {
    const objects = [];
    let cursor = "";
    do {
      const url = `${base}/${bucket}/objects?per_page=1000&prefix=${encodeURIComponent(prefix)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
      const body = await get(url, "json");
      if (!body.success) throw new Error(`list ${bucket}/${prefix} failed: ${JSON.stringify(body.errors)}`);
      objects.push(...body.result);
      cursor = body.result_info?.is_truncated ? body.result_info.cursor : "";
    } while (cursor);
    return objects;
  };
  const read = (bucket, key) => get(`${base}/${bucket}/objects/${encodeURIComponent(key)}`, "text");
  return { list, read };
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

export async function buildReport({ token, accountId, git = readGit(), fetchImpl }) {
  const api = client({ token, accountId, fetchImpl });
  const contentObjects = (await api.list(CONTENT_BUCKET, "content/")).filter(
    (object) => object.key.endsWith(".json") && !IGNORED_CONTENT_KEYS.has(object.key),
  );
  const parsed = await mapLimit(contentObjects, 8, async (object) => [object.key, JSON.parse(await api.read(CONTENT_BUCKET, object.key))]);
  const r2Content = new Map(parsed);
  const r2Cms = r2Content.get("content/cms.json");
  if (!r2Cms) throw new Error("content/cms.json is missing from the production content bucket");
  const gitCms = git.content.get("content/cms.json");
  if (!gitCms) throw new Error("content/cms.json is missing from Git");
  const uploads = await api.list(STATIC_BUCKET, "uploads/");
  const otherR2 = new Map([...r2Content].filter(([key]) => key !== "content/cms.json"));
  const otherGit = new Map([...git.content].filter(([key]) => key !== "content/cms.json"));
  return {
    cms: compareCms(gitCms, r2Cms),
    content: compareContentObjects(otherGit, otherR2),
    uploads: compareUploads(git.uploads, uploads),
    counts: { r2ContentObjects: contentObjects.length, r2Uploads: uploads.length, gitUploads: git.uploads.size },
  };
}

const list = (items) => (items.length ? items.map((item) => `    - ${item}`).join("\n") : "    (none)");

export function formatReport(report) {
  const { cms, content, uploads, counts } = report;
  const section = (title, items, level) => `  [${level}] ${title}: ${items.length}\n${items.length ? list(items.slice(0, 50)) + (items.length > 50 ? `\n    ... and ${items.length - 50} more` : "") + "\n" : ""}`;
  return [
    `R2 content objects checked: ${counts.r2ContentObjects}; R2 uploads: ${counts.r2Uploads}; Git uploads: ${counts.gitUploads}`,
    "DRIFT (R2 has it, Git does not):",
    section("articles missing from Git", cms.missingArticles, "FAIL"),
    section("articles edited in R2 after Git's copy", cms.r2Newer, "FAIL"),
    section("media entries missing from Git", cms.missingMedia, "FAIL"),
    section("tags missing from Git", cms.missingTags, "FAIL"),
    section("other content files missing from Git", content.missingInGit, "FAIL"),
    section("upload files missing from Git", uploads.missingInGit, "FAIL"),
    section("upload files with different bytes", uploads.bytesDiffer, "FAIL"),
    "INFO (not failures):",
    section("articles in Git newer than R2 (unpublished edits)", cms.gitNewer, "info"),
    section("articles only in Git", cms.gitOnlyArticles, "info"),
    section("other content files that differ from R2", content.differ, "info"),
    section("upload files only in Git", uploads.gitOnly, "info"),
    section("uploads with multipart etags (not byte-checked)", uploads.unverifiable, "info"),
    cms.settingsDiffer ? "  [info] cms.json settings differ from R2" : "",
    cms.categoriesDiffer ? "  [info] cms.json categories differ from R2" : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * With --json, stdout carries exactly one JSON document so it can be piped to
 * a JSON parser; the human-readable verdict goes to stderr instead.
 */
export function renderOutput(report, { json = false } = {}) {
  const drift = hasDrift(report);
  const verdict = drift
    ? "RESULT: drift found. Git does not contain everything production R2 serves."
    : "RESULT: no drift. Git contains everything production R2 serves.";
  if (json) return { stdout: JSON.stringify({ drift, ...report }, null, 2), stderr: verdict };
  return { stdout: `${formatReport(report)}\n\n${verdict}`, stderr: "" };
}

async function main(argv) {
  const args = new Set(argv);
  const token = process.env.CLOUDFLARE_AUDIT_API_TOKEN;
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (!token || !accountId) {
    const message = "CLOUDFLARE_AUDIT_API_TOKEN and CLOUDFLARE_ACCOUNT_ID are required.";
    if (args.has("--skip-if-no-token")) {
      console.log(`Skipping R2 drift check: ${message}`);
      return 0;
    }
    // ::error:: makes the missing-secret condition visible in GitHub Actions.
    // Local runs also print the same line; it is harmless outside Actions.
    console.error(`::error::R2 drift check cannot run: ${message} Add the repository secret CLOUDFLARE_AUDIT_API_TOKEN (and ensure CLOUDFLARE_ACCOUNT_ID is set). Exiting 2 — this is not a soft skip.`);
    return 2;
  }
  try {
    const report = await buildReport({ token, accountId });
    const drift = hasDrift(report);
    const output = renderOutput(report, { json: args.has("--json") });
    if (output.stdout) console.log(output.stdout);
    if (output.stderr) console.error(output.stderr);
    return drift ? 1 : 0;
  } catch (error) {
    console.error(`R2 drift check could not run: ${error instanceof Error ? error.message : error}`);
    return 2;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(await main(process.argv.slice(2)));
}
