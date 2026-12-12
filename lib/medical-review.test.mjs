import { test } from "node:test";
import assert from "node:assert/strict";
import { REVIEWED_PAGES, TRISHNA_MANNA, withMedicalReview } from "./medical-review.js";

const reviewedDoc = {
  last_publication_date: "2026-12-12T10:00:00+0000",
  data: { slices: [{ primary: { text: "Clinically reviewed by Trishna Manna, Physiotherapist." } }] },
};
const unreviewedDoc = { data: { slices: [{ primary: { text: "Book an assessment" } }] } };
const base = (path) => ({
  "@type": "MedicalWebPage",
  "@id": `https://rehabana.com${path}`,
  url: `https://rehabana.com${path}`,
  name: "Old name",
  isPartOf: { "@id": "https://rehabana.com/#website" },
});

test("covers exactly the 7 reviewed pages", () => {
  assert.equal(Object.keys(REVIEWED_PAGES).length, 7);
});

test("merges reviewer fields into the existing MedicalWebPage node", () => {
  for (const [path, page] of Object.entries(REVIEWED_PAGES)) {
    const schema = withMedicalReview(base(path), path, reviewedDoc);
    assert.equal(schema.name, page.name, path);
    assert.equal(schema.url, `https://rehabana.com${path}`);
    assert.equal(schema.about.name, page.condition);
    assert.equal(schema.about["@type"], "MedicalCondition");
    assert.equal(schema.inLanguage, "en-IN");
    assert.equal(schema.lastReviewed, "2026-12-12");
    assert.deepEqual(schema.reviewedBy, TRISHNA_MANNA);
    assert.deepEqual(schema.author, TRISHNA_MANNA);
    assert.equal(schema.isPartOf["@id"], "https://rehabana.com/#website");
  }
});

test("keeps an existing about @id on condition pages", () => {
  const path = "/multiple-sclerosis/rehabilitation";
  const schema = withMedicalReview(
    { ...base(path), about: { "@id": "https://rehabana.com/conditions/multiple-sclerosis#condition" } },
    path,
    reviewedDoc,
  );
  assert.equal(schema.about["@id"], "https://rehabana.com/conditions/multiple-sclerosis#condition");
  assert.equal(schema.about.name, "Multiple sclerosis");
});

test("leaves pages alone until the visible reviewer line is published", () => {
  const path = "/stroke-rehabilitation-in-kolkata";
  assert.deepEqual(withMedicalReview(base(path), path, unreviewedDoc), base(path));
});

test("leaves other pages alone", () => {
  const path = "/physiotherapy-in-kolkata";
  assert.deepEqual(withMedicalReview(base(path), path, reviewedDoc), base(path));
});
