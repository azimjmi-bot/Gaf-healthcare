import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const catalog = JSON.parse(readFileSync(path.join(process.cwd(), "src", "data", "ginger-catalog.json"), "utf8")) as {
  hospitals: { slug: string; bio: string }[];
};
const bloom = catalog.hospitals.find((hospital) => hospital.slug === "bloom-ivf");

test("Bloom IVF keeps the patient-navigation paragraph with lowercase canonical links", () => {
  assert.ok(bloom);
  assert.match(bloom.bio, /^Bloom IVF is a dedicated fertility network campus/);
  const links = [...bloom.bio.matchAll(/\]\((\/[^)]+)\)/g)].map((match) => match[1]);
  assert.deepEqual(links, [
    "/treatments/ivf-treatment-in-india",
    "/costs/india/infertility-ivf",
    "/costs/india/infertility-ivf/ivf-treatment",
    "/hospitals/india/infertility-ivf",
  ]);
  for (const link of links) assert.equal(link, link.toLowerCase());
});
