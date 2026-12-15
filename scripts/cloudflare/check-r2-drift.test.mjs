import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildReport,
  compareCms,
  compareContentObjects,
  compareUploads,
  formatReport,
  hasDrift,
  renderOutput,
  sameJson,
} from "./check-r2-drift.mjs";

const article = (slug, updatedAt = "2026-01-01T00:00:00Z", extra = {}) => ({ slug, updatedAt, title: slug, ...extra });

test("sameJson ignores key order and escape style", () => {
  assert.equal(sameJson({ a: 1, b: [{ c: 2, d: 3 }] }, { b: [{ d: 3, c: 2 }], a: 1 }), true);
  assert.equal(sameJson(JSON.parse('{"t":"caf\\u00e9"}'), JSON.parse('{"t":"café"}')), true);
  assert.equal(sameJson({ a: 1 }, { a: 2 }), false);
});

test("compareCms flags R2 content that Git lacks and R2-newer edits, but not Git-ahead edits", () => {
  const git = {
    articles: [article("a"), article("b", "2026-02-01T00:00:00Z", { title: "git edit" }), article("c", "2026-01-01T00:00:00Z", { title: "old" }), article("git-only")],
    media: [{ url: "/uploads/1.webp" }],
    tags: ["x"],
  };
  const r2 = {
    articles: [article("a"), article("b"), article("c", "2026-03-01T00:00:00Z", { title: "new in r2" }), article("r2-only")],
    media: [{ url: "/uploads/1.webp" }, { url: "/uploads/2.webp" }],
    tags: ["x", "y"],
  };
  const result = compareCms(git, r2);
  assert.deepEqual(result.missingArticles, ["r2-only"]);
  assert.deepEqual(result.r2Newer, ["c"]);
  assert.deepEqual(result.gitNewer, ["b"]);
  assert.deepEqual(result.gitOnlyArticles, ["git-only"]);
  assert.deepEqual(result.missingMedia, ["/uploads/2.webp"]);
  assert.deepEqual(result.missingTags, ["y"]);
});

test("compareUploads reports missing, changed and Git-only files, and skips multipart etags", () => {
  const git = new Map([["uploads/a.webp", "aaa"], ["uploads/b.webp", "bbb"], ["uploads/only-git.webp", "ggg"], ["uploads/m.webp", "mmm"]]);
  const r2 = [
    { key: "uploads/a.webp", etag: "aaa" },
    { key: "uploads/b.webp", etag: "changed" },
    { key: "uploads/c.webp", etag: "ccc" },
    { key: "uploads/m.webp", etag: "abc-3" },
  ];
  assert.deepEqual(compareUploads(git, r2), {
    missingInGit: ["uploads/c.webp"],
    bytesDiffer: ["uploads/b.webp"],
    unverifiable: ["uploads/m.webp"],
    gitOnly: ["uploads/only-git.webp"],
  });
});

test("compareContentObjects separates missing files from differing files", () => {
  const git = new Map([["content/a.json", { v: 1 }], ["content/b.json", { v: 1 }]]);
  const r2 = new Map([["content/a.json", { v: 1 }], ["content/b.json", { v: 2 }], ["content/c.json", {}]]);
  assert.deepEqual(compareContentObjects(git, r2), { missingInGit: ["content/c.json"], differ: ["content/b.json"] });
});

function fakeCloudflare({ cms, uploads }) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, method: init.method });
    const { pathname, searchParams } = new URL(url);
    const bucket = pathname.split("/buckets/")[1].split("/")[0];
    const isList = pathname.endsWith("/objects");
    if (isList) {
      const prefix = searchParams.get("prefix");
      const result =
        bucket === "gaf-content-production"
          ? [{ key: "content/.version.json", etag: "v" }, { key: "content/cms.json", etag: "c" }]
          : uploads.filter((object) => object.key.startsWith(prefix));
      return new Response(JSON.stringify({ success: true, result, result_info: { is_truncated: false } }));
    }
    return new Response(JSON.stringify(cms));
  };
  return { fetchImpl, calls };
}

test("buildReport reads R2 with GET only and fails on drift, passes when Git is a superset", async () => {
  const cms = { articles: [article("a")], media: [], tags: [] };
  const cloudflare = fakeCloudflare({ cms, uploads: [{ key: "uploads/a.webp", etag: "aaa" }] });
  const gitSuperset = {
    uploads: new Map([["uploads/a.webp", "aaa"], ["uploads/extra.webp", "e"]]),
    content: new Map([["content/cms.json", { articles: [article("a"), article("new")], media: [], tags: [] }]]),
  };
  const ok = await buildReport({ token: "t", accountId: "acct", git: gitSuperset, fetchImpl: cloudflare.fetchImpl });
  assert.equal(hasDrift(ok), false);
  assert.ok(cloudflare.calls.length >= 3);
  assert.deepEqual([...new Set(cloudflare.calls.map((call) => call.method))], ["GET"]);

  const gitBehind = { uploads: new Map(), content: new Map([["content/cms.json", { articles: [], media: [], tags: [] }]]) };
  const drift = await buildReport({ token: "t", accountId: "acct", git: gitBehind, fetchImpl: cloudflare.fetchImpl });
  assert.equal(hasDrift(drift), true);
  assert.match(formatReport(drift), /articles missing from Git: 1/);
  assert.match(formatReport(drift), /upload files missing from Git: 1/);
});

test("buildReport surfaces API failures instead of reporting no drift", async () => {
  const fetchImpl = async () => new Response("denied", { status: 403 });
  await assert.rejects(
    buildReport({ token: "t", accountId: "acct", git: { uploads: new Map(), content: new Map() }, fetchImpl }),
    /-> 403/,
  );
});

const emptyReport = (overrides = {}) => ({
  cms: { missingArticles: [], r2Newer: [], gitNewer: [], missingMedia: [], missingTags: [], gitOnlyArticles: [], settingsDiffer: false, categoriesDiffer: false },
  content: { missingInGit: [], differ: [] },
  uploads: { missingInGit: [], bytesDiffer: [], unverifiable: [], gitOnly: [] },
  counts: { r2ContentObjects: 1, r2Uploads: 0, gitUploads: 0 },
  ...overrides,
});

test("--json keeps stdout a single parseable JSON document and sends the verdict to stderr", () => {
  const clean = renderOutput(emptyReport(), { json: true });
  assert.equal(JSON.parse(clean.stdout).drift, false);
  assert.match(clean.stderr, /^RESULT: no drift/);
  const drifted = renderOutput(emptyReport({ uploads: { missingInGit: ["uploads/x.webp"], bytesDiffer: [], unverifiable: [], gitOnly: [] } }), { json: true });
  assert.equal(JSON.parse(drifted.stdout).drift, true);
  assert.deepEqual(JSON.parse(drifted.stdout).uploads.missingInGit, ["uploads/x.webp"]);
  assert.match(drifted.stderr, /^RESULT: drift found/);
  assert.doesNotMatch(drifted.stdout, /RESULT:/);
});

test("text output still ends with the verdict on stdout", () => {
  const text = renderOutput(emptyReport());
  assert.match(text.stdout, /RESULT: no drift/);
  assert.equal(text.stderr, "");
});

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "check-r2-drift.mjs");
const run = (args, env) => spawnSync(process.execPath, [script, ...args], { env: { PATH: process.env.PATH, ...env }, encoding: "utf8" });

test("without the audit token the script exits 2, or 0 with --skip-if-no-token, and makes no request", () => {
  const missing = run([], {});
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /::error::R2 drift check cannot run/);
  assert.match(missing.stderr, /CLOUDFLARE_AUDIT_API_TOKEN and CLOUDFLARE_ACCOUNT_ID are required/);
  assert.match(missing.stderr, /not a soft skip/);
  const skipped = run(["--skip-if-no-token"], {});
  assert.equal(skipped.status, 0);
  assert.match(skipped.stdout, /Skipping R2 drift check/);
  const onlyAccount = run([], { CLOUDFLARE_ACCOUNT_ID: "acct" });
  assert.equal(onlyAccount.status, 2);
  assert.match(onlyAccount.stderr, /::error::/);
});

test("the workflow does not soft-skip a missing audit token", () => {
  const workflow = readFileSync(path.join(process.cwd(), ".github", "workflows", "r2-drift.yml"), "utf8");
  const checkStep = workflow.split("- name: Check drift")[1] ?? "";
  assert.match(checkStep, /node scripts\/cloudflare\/check-r2-drift\.mjs/);
  assert.doesNotMatch(checkStep, /exit 0/);
  assert.doesNotMatch(checkStep, /--skip-if-no-token/);
  assert.doesNotMatch(checkStep, /::notice::/);
  assert.match(workflow, /::error::/);
  assert.match(workflow, /exit 2/);
});
