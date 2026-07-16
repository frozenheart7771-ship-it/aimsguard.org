import type { Reviewer, ReviewPrinciple } from "@/types";

/**
 * Public practitioners who have contributed structured discussions of AIMS Guard frameworks.
 * Discussions are published with the contributor's knowledge and consent.
 */
export const REVIEWERS: Reviewer[] = [
  {
    initials: "GC",
    name: "George-Adrian Caboc",
    topics: [
      "Governance of Changes",
      "Governance of Consequences",
      "Reviewability",
    ],
  },
  {
    initials: "CR",
    name: "Charles Rupp",
    topics: [
      "Runtime Governance",
      "Execution Boundaries",
      "Governance Layers",
    ],
  },
];

/**
 * Principles that govern how practitioner reviews and discussions are conducted.
 * AIMS Guard does not publish testimonials, endorsements or promotional commentary.
 */
export const REVIEW_PRINCIPLES: ReviewPrinciple[] = [
  {
    label: "Constructive",
    desc: "Reviews advance understanding and improve frameworks rather than merely identifying deficiencies.",
  },
  {
    label: "Evidence-based",
    desc: "Positions are grounded in professional experience, documented practice, or referenced sources.",
  },
  {
    label: "Respectful",
    desc: "Discourse is conducted with professional courtesy, regardless of disagreement.",
  },
  {
    label: "Independent",
    desc: "Reviewers contribute without commercial or institutional obligation to endorse the frameworks.",
  },
  {
    label: "Professional",
    desc: "Participation reflects the standards expected of a practitioner community, not a public forum.",
  },
];
