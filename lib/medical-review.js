// No imports: tests run this under plain Node (`node --test lib/medical-review.test.mjs`).

const SITE_URL = "https://rehabana.com";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Date of the current clinical review (ClickUp 14zdwxwu0dn). */
export const REVIEW_DATE = "2026-12-12";

/** One Person node, same @id on every page, so Google reads one reviewer across the site. */
export const TRISHNA_MANNA = {
  "@type": "Person",
  "@id": `${SITE_URL}/#trishna-manna`,
  name: "Trishna Manna",
  jobTitle: "Physiotherapist and Therapist Lead",
  url: `${SITE_URL}/authors/trishna-manna`,
  worksFor: { "@id": ORGANIZATION_ID },
};

/** The 7 clinically reviewed pages, keyed by the path each is served on. */
export const REVIEWED_PAGES = {
  "/multiple-sclerosis/rehabilitation": {
    name: "Rehabilitation for Multiple Sclerosis",
    condition: "Multiple sclerosis",
  },
  "/multiple-sclerosis-treatment-in-kolkata": {
    name: "Multiple Sclerosis Treatment in Kolkata",
    condition: "Multiple sclerosis",
  },
  "/parkinsons-disease/rehabilitation": {
    name: "Parkinson's Rehabilitation",
    condition: "Parkinson's disease",
  },
  "/stroke-rehabilitation-in-kolkata": {
    name: "Post Stroke Rehabilitation",
    condition: "Stroke",
  },
  "/spinal-cord-rehabilitation-in-kolkata": {
    name: "Spinal Cord Injury Rehabilitation in Kolkata",
    condition: "Spinal cord injury",
  },
  "/treatment-of-traumatic-brain-injury-in-kolkata": {
    name: "Treatment of Traumatic Brain Injury (TBI) in Kolkata",
    condition: "Traumatic brain injury",
  },
  "/motor-neuron-disease-treatment-kolkata": {
    name: "Motor Neuron Disease (MND / ALS) Treatment & Rehab in Kolkata",
    condition: "Motor neuron disease",
  },
};

const REVIEW_LINE = /clinically reviewed by/i;

/**
 * True when the published Prismic document shows the visible reviewer line.
 * Schema must match what is on the page, so reviewedBy only appears once the
 * "Clinically reviewed by ..." line is live.
 *
 * @param {{ data?: object } | null | undefined} doc
 */
export const hasVisibleReviewLine = (doc) =>
  REVIEW_LINE.test(JSON.stringify(doc?.data ?? {}));

/**
 * Merges author, reviewedBy and lastReviewed into a page's existing
 * MedicalWebPage node (one node per page, never a second block).
 *
 * @param {object} schema - The page's MedicalWebPage schema.
 * @param {string} path - The path the page is served on.
 * @param {{ data?: object; last_publication_date?: string } | null | undefined} doc - The Prismic document.
 * @returns {object}
 */
export const withMedicalReview = (schema, path, doc) => {
  const review = REVIEWED_PAGES[path];
  if (!review || !hasVisibleReviewLine(doc)) return schema;

  return {
    ...schema,
    "@type": "MedicalWebPage",
    name: review.name,
    about: { ...(schema.about ?? {}), "@type": "MedicalCondition", name: review.condition },
    inLanguage: "en-IN",
    lastReviewed: REVIEW_DATE,
    dateModified: doc?.last_publication_date ?? REVIEW_DATE,
    author: TRISHNA_MANNA,
    reviewedBy: TRISHNA_MANNA,
    publisher: { "@id": ORGANIZATION_ID },
  };
};
