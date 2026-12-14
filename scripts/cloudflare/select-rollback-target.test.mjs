import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { RollbackTargetError, runCli, selectRollbackTarget } from "./select-rollback-target.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const script = path.join(here, "select-rollback-target.mjs");

// Shape of the Cloudflare deployments for gaf-healthcare-production on 2026-12-14,
// before the b48dd59d deploy. `wrangler deployments list --json` prints them oldest first.
const newestFirst = [
  ["72904e9c-6f8f-4e7c-a076-88ba13967b44", "2026-12-12T09:43:36.139459Z"],
  ["d5f16804-9402-4502-93a6-43f4407ff01b", "2026-12-09T10:30:32.891967Z"],
  ["60e2e4f8-9d15-4411-91ff-0ce8a3536163", "2026-12-09T10:15:15.356169Z"],
  ["24872c63-49c7-4fbb-b2e1-87ddb98753c9", "2026-12-09T09:35:00.045381Z"],
  ["fddbb962-f4b9-4bb7-a21a-3b3e8e3fbfb6", "2026-11-27T19:34:57.138456Z"],
  ["332293be-d958-4a93-9dfd-9c413423f5d0", "2026-11-23T09:55:08.549685Z"],
  ["930f4242-c0a4-4e38-b5f0-3b39c95b5d2c", "2026-11-23T08:29:55.234570Z"],
  ["94f26a1b-8c5c-410b-a293-d20ae46c551c", "2026-11-23T08:27:44.145778Z"],
  ["930f4242-c0a4-4e38-b5f0-3b39c95b5d2c", "2026-11-22T17:18:46.958546Z"],
  ["95e74b01-4a90-4a78-b97a-186f52baa74a", "2026-11-22T15:42:25.000000Z"],
].map(([versionId, createdOn], index) => ({
  id: `deployment-${index}`,
  created_on: createdOn,
  source: "wrangler",
  versions: [{ version_id: versionId, percentage: 100 }],
}));
const oldestFirst = [...newestFirst].reverse();

test("newest-first list selects the current production version", () => {
  const target = selectRollbackTarget(newestFirst);
  assert.equal(target.versionId, "72904e9c-6f8f-4e7c-a076-88ba13967b44");
  assert.equal(target.createdOn, "2026-12-12T09:43:36.139459Z");
});

test("oldest-first list (wrangler deployments list --json) selects the same current version", () => {
  assert.equal(oldestFirst[0].versions[0].version_id, "95e74b01-4a90-4a78-b97a-186f52baa74a");
  assert.equal(selectRollbackTarget(oldestFirst).versionId, "72904e9c-6f8f-4e7c-a076-88ba13967b44");
});

test("shuffled list gives the same answer as sorted lists", () => {
  const shuffled = [3, 7, 0, 9, 2, 5, 1, 8, 4, 6].map((i) => newestFirst[i]);
  assert.equal(selectRollbackTarget(shuffled).versionId, selectRollbackTarget(newestFirst).versionId);
});

test("regression: the 2026-12-14 run must not record the oldest retained deployment", () => {
  const oldest = oldestFirst.find((d) => d.versions[0].version_id.startsWith("95e74b01"));
  assert.notEqual(selectRollbackTarget(oldestFirst).versionId, oldest.versions[0].version_id);
});

test("legacy field names (WorkersVersions, perc, id) are understood", () => {
  const rows = [
    { created_on: "2026-12-01T00:00:00Z", WorkersVersions: [{ id: "old", perc: 100 }] },
    { created_on: "2026-12-02T00:00:00Z", WorkersVersions: [{ id: "new", perc: 100 }] },
  ];
  assert.equal(selectRollbackTarget(rows).versionId, "new");
});

test("a gradual split in the newest deployment is refused, not guessed", () => {
  const rows = [
    { created_on: "2026-12-01T00:00:00Z", versions: [{ version_id: "stable", percentage: 100 }] },
    {
      created_on: "2026-12-02T00:00:00Z",
      versions: [
        { version_id: "a", percentage: 50 },
        { version_id: "b", percentage: 50 },
      ],
    },
  ];
  assert.throws(() => selectRollbackTarget(rows), (error) => error instanceof RollbackTargetError && error.code === 2);
});

test("an empty history is a first deploy, not an error", () => {
  assert.equal(selectRollbackTarget([]), null);
});

test("invalid input fails closed", () => {
  assert.throws(() => selectRollbackTarget({}), /not a JSON array/);
  assert.throws(() => selectRollbackTarget([{ versions: [{ version_id: "x", percentage: 100 }] }]), /created_on/);
  assert.throws(() => runCli("not json"), /not valid JSON/);
  assert.throws(() => runCli(""), /not valid JSON/);
});

test("CLI prints only the version id on stdout and exits non-zero on bad input", () => {
  const ok = spawnSync(process.execPath, [script], { input: JSON.stringify(oldestFirst), encoding: "utf8" });
  assert.equal(ok.status, 0);
  assert.equal(ok.stdout, "72904e9c-6f8f-4e7c-a076-88ba13967b44");

  const empty = spawnSync(process.execPath, [script], { input: "[]", encoding: "utf8" });
  assert.equal(empty.status, 0);
  assert.equal(empty.stdout, "");

  const bad = spawnSync(process.execPath, [script], { input: "oops", encoding: "utf8" });
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout, "");
});

test("deploy workflow uses the selector and no longer swallows errors or takes rows[0]", () => {
  const workflow = readFileSync(path.join(here, "..", "..", ".github", "workflows", "deploy-cloudflare.yml"), "utf8");
  assert.match(workflow, /select-rollback-target\.mjs/);
  assert.doesNotMatch(workflow, /rows\[0\]/);
  assert.doesNotMatch(workflow, /deployments list[^\n]*\|\| echo '\[\]'/);
});
