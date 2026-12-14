import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const read = (...parts: string[]) => JSON.parse(readFileSync(path.join(process.cwd(), ...parts), "utf8"));
const curated = read("content", "curated-treatments.json") as { treatments: Record<string, unknown>[] };
const catalog = read("src", "data", "ginger-catalog.json") as {
  doctors: { slug: string }[];
  hospitals: { slug: string }[];
};

test("the IVF treatment hub served by production R2 is also in Git", () => {
  const slugs = curated.treatments.map((treatment) => treatment.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  const ivf = curated.treatments.find((treatment) => treatment.slug === "ivf-treatment-in-india");
  assert.ok(ivf);
  assert.equal(ivf.status, "published");
  assert.equal(ivf.specialtySlug, "infertility-ivf");
});

test("the IVF treatment hub only references hospitals and doctors that exist", () => {
  const ivf = curated.treatments.find((treatment) => treatment.slug === "ivf-treatment-in-india") as {
    hospitalSlugs: string[];
    doctorSlugs: string[];
  };
  const hospitals = new Set(catalog.hospitals.map((hospital) => hospital.slug));
  const doctors = new Set(catalog.doctors.map((doctor) => doctor.slug));
  assert.deepEqual(ivf.hospitalSlugs.filter((slug) => !hospitals.has(slug)), []);
  assert.deepEqual(ivf.doctorSlugs.filter((slug) => !doctors.has(slug)), []);
});
