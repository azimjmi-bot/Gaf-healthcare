import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const workflowPath = path.join(here, "..", "..", ".github", "workflows", "deploy-cloudflare.yml");
const workflow = readFileSync(workflowPath, "utf8");

function stepScript(stepName) {
  const marker = `      - name: ${stepName}\n`;
  const start = workflow.indexOf(marker);
  assert.notEqual(start, -1, `missing step: ${stepName}`);
  const rest = workflow.slice(start + marker.length);
  const next = rest.search(/\n      - name: /);
  const block = next === -1 ? rest : rest.slice(0, next);
  const runAt = block.indexOf("        run: |\n");
  assert.notEqual(runAt, -1, `step has no run script: ${stepName}`);
  return block
    .slice(runAt + "        run: |\n".length)
    .split("\n")
    .map((line) => (line.startsWith("          ") ? line.slice(10) : line))
    .join("\n");
}

function runGuard({ ref, confirm, mode }) {
  const script = stepScript("Enforce main branch and typed confirmation")
    .replaceAll("${{ github.ref }}", ref)
    .replaceAll("${{ inputs.confirm_production_deploy }}", confirm)
    .replaceAll("${{ inputs.content_stamp_mode }}", mode);
  return spawnSync("bash", ["-c", script], { encoding: "utf8" });
}

test("production deploy stays manual, main-only, and on the production environment", () => {
  assert.match(workflow, /^on:\n  workflow_dispatch:/m);
  assert.doesNotMatch(workflow, /^\s*push:/m);
  assert.match(workflow, /environment: production/);
  assert.match(workflow, /permissions:\n      contents: read/);
  assert.match(workflow, /github\.ref \}\}?" != "refs\/heads\/main"/);
  assert.match(workflow, /confirm_production_deploy/);
  assert.match(workflow, /deploy-production/);
});

test("content stamp mode is an explicit dispatch choice and defaults to worker-only", () => {
  assert.match(workflow, /content_stamp_mode:/);
  assert.match(workflow, /type: choice/);
  assert.match(workflow, /- worker-only/);
  assert.match(workflow, /- stamp-after-health/);
  assert.match(workflow, /default: worker-only/);
  assert.match(workflow, /required: true/);
});

test("worker-only mode deploys the Worker and does not run the stamp command", () => {
  assert.match(workflow, /npm run cf:deploy:prod/);
  const stampStep = workflow.slice(workflow.indexOf("      - name: Stamp production content version"));
  assert.match(stampStep, /if: success\(\) && inputs\.content_stamp_mode == 'stamp-after-health'/);
  const stampCommands = workflow
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line === "npm run cf:stamp:prod-version");
  assert.deepEqual(stampCommands, ["npm run cf:stamp:prod-version"]);
  assert.match(workflow, /Content stamping skipped\. content\/\.version\.json was not modified\./);
});

test("stamp-enabled mode keeps the post-health stamp and still withholds it from rollback", () => {
  assert.match(workflow, /if: success\(\) && inputs\.content_stamp_mode == 'stamp-after-health'/);
  assert.match(workflow, /npm run cf:stamp:prod-version/);
  assert.match(workflow, /Content stamping executed\./);
  assert.match(
    workflow,
    /Rolling Worker back to \$PRIOR_VERSION without stamping content\/\.version\.json/,
  );
  assert.match(workflow, /cf:stamp:prod-version/);
});

test("missing or invalid confirmation blocks deployment", () => {
  for (const confirm of ["", "deploy", "DEPLOY-PRODUCTION", "deploy-production "]) {
    const result = runGuard({
      ref: "refs/heads/main",
      confirm,
      mode: "worker-only",
    });
    assert.notEqual(result.status, 0, `confirmation ${JSON.stringify(confirm)} should be refused`);
    assert.match(result.stdout + result.stderr, /Refusing deploy/);
  }
});

test("non-main branches remain blocked", () => {
  const result = runGuard({
    ref: "refs/heads/cursor/worker-only-deploy-stamp-512b",
    confirm: "deploy-production",
    mode: "worker-only",
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stdout + result.stderr, /main-only/);
});

test("main plus deploy-production is accepted for both stamp modes", () => {
  for (const mode of ["worker-only", "stamp-after-health"]) {
    const result = runGuard({
      ref: "refs/heads/main",
      confirm: "deploy-production",
      mode,
    });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, new RegExp(`Content stamp mode: ${mode}`));
  }
});

test("an unexpected stamp mode is refused before deployment", () => {
  const result = runGuard({
    ref: "refs/heads/main",
    confirm: "deploy-production",
    mode: "stamp-now",
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stdout + result.stderr, /content_stamp_mode/);
});
