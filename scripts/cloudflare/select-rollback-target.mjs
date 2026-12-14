#!/usr/bin/env node
/**
 * Pick the Worker version that is serving production traffic right now, for the
 * automated rollback target recorded by deploy-cloudflare.yml.
 *
 * Input: the JSON of `wrangler deployments list --json` on stdin. Wrangler
 * (4.x) prints that list OLDEST FIRST and Cloudflare keeps only the latest 10
 * deployments, so "first row" is the oldest retained deployment, never the
 * current one. This selector ignores input order and sorts by `created_on`.
 *
 * Output: the version id on stdout (nothing for a genuinely empty history);
 * diagnostics on stderr. Exit codes: 0 ok, 1 invalid input, 2 no single
 * version is at 100% in the newest deployment.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export class RollbackTargetError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "RollbackTargetError";
    this.code = code;
  }
}

function versionsOf(deployment) {
  const versions = deployment?.versions ?? deployment?.WorkersVersions ?? [];
  return Array.isArray(versions) ? versions : [];
}

function percentageOf(version) {
  return Number(version?.percentage ?? version?.perc ?? Number.NaN);
}

function idOf(version) {
  return version?.version_id ?? version?.id ?? "";
}

/**
 * @param {unknown} rows parsed `wrangler deployments list --json`
 * @returns {{ versionId: string, createdOn: string } | null} null for an empty history
 */
export function selectRollbackTarget(rows) {
  if (!Array.isArray(rows)) {
    throw new RollbackTargetError("deployments list is not a JSON array", 1);
  }
  if (rows.length === 0) return null;

  const dated = rows.map((row, index) => {
    const createdOn = typeof row?.created_on === "string" ? row.created_on : "";
    const time = Date.parse(createdOn);
    if (!createdOn || Number.isNaN(time)) {
      throw new RollbackTargetError(`deployment #${index} has no valid created_on`, 1);
    }
    return { row, createdOn, time };
  });
  dated.sort((a, b) => b.time - a.time);

  const newest = dated[0];
  const versions = versionsOf(newest.row);
  const full = versions.filter((v) => percentageOf(v) === 100);
  if (full.length !== 1 || !idOf(full[0])) {
    throw new RollbackTargetError(
      `newest deployment (${newest.createdOn}) has no single version at 100% traffic; refusing to guess a rollback target`,
      2,
    );
  }
  return { versionId: idOf(full[0]), createdOn: newest.createdOn };
}

export function runCli(input) {
  let rows;
  try {
    rows = JSON.parse(input);
  } catch {
    throw new RollbackTargetError("deployments list output is not valid JSON", 1);
  }
  return selectRollbackTarget(rows);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    const target = runCli(readFileSync(0, "utf8"));
    if (target) {
      console.error(`Rollback target: ${target.versionId} (deployed ${target.createdOn})`);
      process.stdout.write(target.versionId);
    } else {
      console.error("::warning::No deployments found (first deploy?). Automated rollback will be skipped.");
    }
  } catch (error) {
    if (error instanceof RollbackTargetError) {
      console.error(`::error::Rollback target selection failed: ${error.message}`);
      process.exit(error.code);
    }
    throw error;
  }
}
