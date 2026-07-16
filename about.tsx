import {
  FileText,
  ScrollText,
  BookOpen,
  MessageSquare,
  BarChart2,
} from "lucide-react";
import type {
  Publication,
  UpcomingPublication,
  FilterCategory,
  PublicationStatus,
} from "@/types";

// ---------------------------------------------------------------------------
// Category filter options (shown in the UI filter bar)
// ---------------------------------------------------------------------------

export const CATEGORIES: { label: FilterCategory; icon: React.ElementType }[] = [
  { label: "All", icon: FileText },
  { label: "Framework Paper", icon: ScrollText },
  { label: "Implementation Guide", icon: BookOpen },
  { label: "Governance Article", icon: MessageSquare },
  { label: "Discussion Paper", icon: BarChart2 },
];

// ---------------------------------------------------------------------------
// Tailwind classes for each publication status badge
// ---------------------------------------------------------------------------

export const STATUS_BADGE_STYLES: Record<PublicationStatus, string> = {
  "Research in Progress":
    "bg-blue-900/20 text-blue-300 border border-blue-800/40",
  Published:
    "bg-primary/10 text-primary border border-primary/30",
  "Pre-Publication":
    "bg-muted text-muted-foreground border border-border/60",
  "Under Review":
    "bg-amber-900/20 text-amber-400 border border-amber-800/40",
};

// ---------------------------------------------------------------------------
// Research in progress — the five AIMS Guard framework and theory papers.
// These are listed to document ongoing work, not to represent available texts.
// ---------------------------------------------------------------------------

export const PUBLICATIONS: Publication[] = [
  {
    id: "pub-theory",
    title: "The Foundational Theory of Governance Assurance",
    category: "Discussion Paper",
    abstract:
      "This paper examines the conditional nature of governance assurance in AI systems — specifically, the circumstances under which previously sufficient governance assurance may no longer adequately support the continuation of AI-enabled activities. It proposes a conceptual account of governance assurance as a dynamic rather than static property of AI deployment, subject to revision in response to changes in system behaviour, operating context or consequence profile. The paper establishes the theoretical basis from which the Accountability Trigger Framework is derived.",
    status: "Research in Progress",
    tags: ["Governance Assurance", "Human Oversight", "Accountability", "Theory"],
  },
  {
    id: "pub-atf",
    title: "Accountability Trigger Framework",
    category: "Framework Paper",
    abstract:
      "This paper presents the Accountability Trigger Framework (ATF), a practical governance framework for operationalising human oversight in AI systems. The ATF provides a structured methodology for defining when previously sufficient governance assurance should be reconsidered before AI-enabled activities proceed, and for embedding those conditions as auditable governance checkpoints within AI operations. Implementation considerations for regulated environments are addressed alongside the core framework specification.",
    status: "Research in Progress",
    tags: ["ATF", "Accountability Triggers", "Human Oversight", "Governance Assurance"],
  },
  {
    id: "pub-ate",
    title: "Accountability Trigger Engine",
    category: "Framework Paper",
    abstract:
      "This paper presents the Accountability Trigger Engine (ATE), an implementation architecture for operationalising the governance conditions defined in the Accountability Trigger Framework. The ATE specifies a modular approach comprising trigger evaluation, review routing and audit capture layers, designed for integration with existing AI pipelines without requiring full system redesign. Reference implementation patterns for common deployment architectures are discussed.",
    status: "Research in Progress",
    tags: ["ATE", "Implementation Architecture", "AI Pipelines", "ATF"],
  },
  {
    id: "pub-horf",
    title: "Human Oversight Review Framework",
    category: "Framework Paper",
    abstract:
      "This paper introduces the Human Oversight Review Framework (HORF), a structured methodology for evaluating the quality and substantive effectiveness of human oversight arrangements in AI systems. Most governance audits verify that oversight processes exist; the HORF provides criteria and instruments for assessing whether those processes achieve their intended governance purpose, addressing reviewer qualification, review process design, documentation standards and outcome consistency.",
    status: "Research in Progress",
    tags: ["HORF", "Human Oversight", "Governance Evaluation", "Audit"],
  },
  {
    id: "pub-agvf",
    title: "AI Governance Visibility Framework",
    category: "Framework Paper",
    abstract:
      "This paper presents the AI Governance Visibility Framework (AGVF), which addresses the governance legibility problem in AI deployment — the difficulty that internal and external stakeholders face in understanding and verifying the governance arrangements that apply to a given AI system. The AGVF proposes a layered disclosure model specifying what governance information should be visible to different stakeholder groups, in what format, and through what mechanisms, with particular attention to regulatory reporting and public accountability contexts.",
    status: "Research in Progress",
    tags: ["AGVF", "Governance Visibility", "Accountability", "Transparency"],
  },
];

// ---------------------------------------------------------------------------
// Forthcoming publications — distinct from the framework papers above.
// These address specific implementation and practitioner themes.
// ---------------------------------------------------------------------------

export const UPCOMING_PUBLICATIONS: UpcomingPublication[] = [
  {
    title: "ISO/IEC 42001 Annex A: A Practitioner Mapping to Accountability Triggers",
    category: "Implementation Guide",
    note: "In preparation",
  },
  {
    title: "Practitioner Perspectives on Human Oversight: Findings from the Review Programme",
    category: "Discussion Paper",
    note: "Planned — subject to practitioner review completion",
  },
];
