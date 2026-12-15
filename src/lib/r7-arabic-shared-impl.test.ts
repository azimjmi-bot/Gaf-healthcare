import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

type FieldChange = {
  field: string;
  before_r2: unknown;
  after_git: unknown;
};

type ImplRecord = {
  slug: string;
  action: string;
  approved_fields: string[];
  changes: FieldChange[];
  locked_unchanged_fields: Record<string, unknown>;
};

type ImplDoc = {
  status: string;
  catalogue_sha256_unchanged: string;
  r3_after_sha256: string;
  catalogue_byte_identical_to_pre_impl_main: boolean;
  scope: {
    all_16_audit_slugs: string[];
    approved_correct_slugs: string[];
    approved_partial_slug: string;
    deferred_entirely_slug: string;
    approved_field_change_count: number;
  };
  records: ImplRecord[];
  deferred: {
    "dr-adhishwar-sharma": {
      slug: string;
      action: string;
      overlay_modified: boolean;
      proceduresExpertise_git: unknown;
      proceduresExpertise_r2: unknown;
    };
    "dr-mahesh-koregol_unresolved_facts": {
      unresolved_pending_editorial_confirmation: { status: string }[];
    };
  };
};

const impl = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "r7-arabic-shared-impl-before-after.json"), "utf8"),
) as ImplDoc;

const arCms = JSON.parse(readFileSync(path.join(root, "content", "ar", "catalog-cms.json"), "utf8")) as {
  doctorOverrides: Record<string, Record<string, unknown>>;
};

const r3BeforeAfter = JSON.parse(
  readFileSync(path.join(root, "docs", "recovery", "pune-ar-catalog-r3-before-after.json"), "utf8"),
) as {
  after: { sha256: string; shared_diff_slugs_unchanged: string[] };
  known_unresolved_r7_shared_diffs: string[];
};

const ALL_16 = [
  "dr-abhilash-bhaskaran",
  "dr-adhishwar-sharma",
  "dr-anisha-maydeo",
  "dr-banka-sreevidya",
  "dr-chirag-desai",
  "dr-dakshayani-d",
  "dr-hima-deepthi-v",
  "dr-jasmin-rath",
  "dr-mahesh-koregol",
  "dr-mohit-jain-1",
  "dr-padmapriya-vivek",
  "dr-raghavendra-b-r",
  "dr-rajani-c",
  "dr-sameera-reddy-vakati",
  "dr-shailesh-kokal",
  "dr-sunitha-ilinani",
] as const;

function sha256File(rel: string) {
  return createHash("sha256").update(readFileSync(path.join(root, rel))).digest("hex");
}

test("R7 accounts for all 16 audited shared records with approved/deferred buckets", () => {
  assert.deepEqual([...impl.scope.all_16_audit_slugs].sort(), [...ALL_16].sort());
  assert.equal(impl.scope.deferred_entirely_slug, "dr-adhishwar-sharma");
  assert.equal(impl.scope.approved_partial_slug, "dr-mahesh-koregol");
  assert.equal(impl.scope.approved_correct_slugs.length, 14);
  assert.equal(impl.records.length, 15);
  assert.equal(impl.scope.approved_field_change_count, 27);
  const covered = new Set([
    ...impl.scope.approved_correct_slugs,
    impl.scope.approved_partial_slug,
    impl.scope.deferred_entirely_slug,
  ]);
  assert.deepEqual([...covered].sort(), [...ALL_16].sort());
});

test("R7 keeps Arabic catalogue byte-identical to R3 after-sha (approved Git values already present)", () => {
  assert.equal(impl.catalogue_byte_identical_to_pre_impl_main, true);
  assert.equal(impl.catalogue_sha256_unchanged, impl.r3_after_sha256);
  assert.equal(impl.r3_after_sha256, r3BeforeAfter.after.sha256);
  assert.equal(sha256File(path.join("content", "ar", "catalog-cms.json")), r3BeforeAfter.after.sha256);
});

test("R7 locks approved after-values and leaves unapproved fields untouched on 15 records", () => {
  for (const rec of impl.records) {
    const overlay = arCms.doctorOverrides[rec.slug];
    assert.ok(overlay, rec.slug);

    for (const change of rec.changes) {
      assert.ok(rec.approved_fields.includes(change.field), `${rec.slug}.${change.field}`);
      assert.notDeepEqual(change.before_r2, change.after_git, `${rec.slug}.${change.field} delta`);
      assert.deepEqual(overlay[change.field], change.after_git, `${rec.slug}.${change.field} after`);
    }

    for (const [field, value] of Object.entries(rec.locked_unchanged_fields)) {
      assert.ok(!rec.approved_fields.includes(field), `${rec.slug} unchanged field leaked into approved set: ${field}`);
      assert.deepEqual(overlay[field], value, `${rec.slug}.${field} must stay unchanged`);
    }
  }
});

test("R7 Mahesh partial correction: Git bio has no Pune directory suffix; deferred facts stay open", () => {
  const mahesh = arCms.doctorOverrides["dr-mahesh-koregol"];
  assert.ok(mahesh);
  assert.equal(typeof mahesh.bio, "string");
  assert.equal((mahesh.bio as string).includes("بونه"), false);
  assert.equal((mahesh.bio as string).includes("الهند / بونه"), false);

  const rec = impl.records.find((r) => r.slug === "dr-mahesh-koregol");
  assert.ok(rec);
  assert.deepEqual(rec.approved_fields, ["bio"]);
  assert.equal(rec.action, "correct_partial");

  // Unresolved narrative facts remain deferred (title still mentions Bengaluru).
  assert.match(String(mahesh.title), /بنغالورو/);
  const deferred = impl.deferred["dr-mahesh-koregol_unresolved_facts"].unresolved_pending_editorial_confirmation;
  assert.ok(deferred.length >= 2);
  assert.ok(deferred.every((row) => row.status === "deferred"));
});

test("R7 Adhishwar remains deferred with overlay proceduresExpertise untouched and not invented", () => {
  const defer = impl.deferred["dr-adhishwar-sharma"];
  assert.equal(defer.overlay_modified, false);
  assert.equal(defer.action, "defer_entirely");
  assert.deepEqual(defer.proceduresExpertise_git, ["الجراحة التجميلية"]);
  assert.deepEqual(defer.proceduresExpertise_r2, []);
  assert.deepEqual(arCms.doctorOverrides["dr-adhishwar-sharma"].proceduresExpertise, ["الجراحة التجميلية"]);
});

test("R3 historical shared-diff list remains the 16-slug audit set (R7 does not rewrite R3 history)", () => {
  assert.equal(r3BeforeAfter.known_unresolved_r7_shared_diffs.length, 16);
  assert.deepEqual(
    [...r3BeforeAfter.after.shared_diff_slugs_unchanged].sort(),
    [...ALL_16].sort(),
  );
});
