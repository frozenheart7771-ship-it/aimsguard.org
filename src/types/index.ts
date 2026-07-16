/**
 * Shared TypeScript types used across the AIMS Guard site.
 * Keep all cross-page types here to avoid duplication.
 */

// ---------------------------------------------------------------------------
// Frameworks
// ---------------------------------------------------------------------------

export type Section = {
  id: string;
  label: string;
  /** String content, array of bullet strings, or the special DOWNLOAD_PLACEHOLDER sentinel. */
  content: string | string[];
};

export type Framework = {
  id: string;
  abbr: string;
  title: string;
  icon: React.ElementType;
  status: "Active" | "In Development";
  sections: Section[];
};

// ---------------------------------------------------------------------------
// Publications
// ---------------------------------------------------------------------------

export type PublicationStatus = "Published" | "Pre-Publication" | "Under Review" | "Research in Progress";
export type PublicationCategory =
  | "Framework Paper"
  | "Implementation Guide"
  | "Governance Article"
  | "Discussion Paper";

export type FilterCategory = "All" | PublicationCategory;

export type Publication = {
  id: string;
  title: string;
  category: PublicationCategory;
  abstract: string;
  status: PublicationStatus;
  tags: string[];
};

export type UpcomingPublication = {
  title: string;
  category: PublicationCategory | "Discussion Paper";
  note: string;
};

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export type Reviewer = {
  initials: string;
  name: string;
  topics: string[];
};

export type ReviewPrinciple = {
  label: string;
  desc: string;
};
