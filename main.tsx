import { Layers, SearchCode, ShieldCheck, Eye } from "lucide-react";
import type { Framework } from "@/types";

/**
 * Sentinel string used in section content to render the "Download Framework"
 * placeholder UI instead of a text block.
 */
export const DOWNLOAD_PLACEHOLDER = "DOWNLOAD_PLACEHOLDER" as const;

/**
 * Tailwind classes applied to the status badge on each framework panel.
 */
export const STATUS_BADGE_STYLES: Record<string, string> = {
  Active: "bg-primary/10 text-primary border border-primary/30",
  "In Development": "bg-muted text-muted-foreground border border-border/60",
};

/**
 * All AIMS Guard frameworks.
 *
 * Each framework contains ordered sections displayed in the left-hand
 * section navigator. The "discussion" section id and DOWNLOAD_PLACEHOLDER
 * content value trigger specialised rendering in the Frameworks page.
 */
export const FRAMEWORKS: Framework[] = [
  // -------------------------------------------------------------------------
  // ATF — Accountability Trigger Framework
  // -------------------------------------------------------------------------
  {
    id: "atf",
    abbr: "ATF",
    title: "Accountability Trigger Framework",
    icon: Layers,
    status: "Active",
    sections: [
      {
        id: "summary",
        label: "Executive Summary",
        content:
          "The Accountability Trigger Framework (ATF) is a practical governance framework derived from ongoing research into governance assurance. It provides organisations with an operational approach for recognising when previously sufficient governance assurance should be reconsidered before AI-enabled activities proceed. The ATF establishes explicit, documented conditions — discrete governance checkpoints that require human review at defined points in AI operations — and is designed to be applicable across public and private organisations deploying AI in consequential contexts.",
      },
      {
        id: "problem",
        label: "Governance Problem",
        content:
          "Most AI governance policies articulate a commitment to human oversight without specifying when that oversight should occur. The result is governance that is either permanently deferred — oversight in principle but not in practice — or applied inconsistently, subject to operational pressure, resource constraints, or individual judgement. In regulated environments, this creates audit exposure. In high-stakes AI deployments, it creates safety and accountability risk. The absence of defined trigger conditions means that oversight failures are typically only identified after a harm has occurred.",
      },
      {
        id: "shortfall",
        label: "Why Existing Approaches Fall Short",
        content: [
          "Risk registers identify risk categories but do not specify the operational conditions that activate review obligations.",
          "Responsible AI principles provide normative guidance without procedural precision.",
          "ISO/IEC 42001 establishes a management system structure but leaves trigger definition to the implementing organisation.",
          "Regulatory requirements (EU AI Act, DSIT guidance) impose human oversight obligations without prescribing implementation mechanisms.",
          "Internal review processes are often applied at project level rather than embedded within operational AI pipelines.",
        ],
      },
      {
        id: "approach",
        label: "AIMS Guard Approach",
        content:
          "The ATF introduces a typology of Accountability Triggers — categorised by impact domain, decision consequence, and AI confidence threshold. Each trigger type is associated with defined review obligations: who must be notified, what documentation is required, what conditions must be met before a decision proceeds, and how the review is recorded for audit purposes. The ATF is structured to support both pre-deployment governance design and post-deployment operational embedding, ensuring that human oversight is not a retrospective control but an integral part of AI operations.",
      },
      {
        id: "applications",
        label: "Practical Applications",
        content: [
          "Defining review gates in automated decision workflows affecting individuals (lending, hiring, benefits assessment).",
          "Establishing escalation conditions in AI-assisted clinical or public safety systems.",
          "Structuring oversight obligations within ISO/IEC 42001 management systems.",
          "Providing auditable evidence of human oversight for regulatory compliance.",
          "Designing human-in-the-loop architectures for high-risk AI systems under the EU AI Act.",
        ],
      },
      {
        id: "audience",
        label: "Who Should Use It",
        content: [
          "AI Governance professionals designing organisational oversight structures.",
          "Responsible AI practitioners embedding controls within AI development pipelines.",
          "ISO/IEC 42001 Lead Implementers seeking operational specificity.",
          "Internal auditors and compliance teams requiring documented oversight evidence.",
          "Regulators and public sector bodies defining oversight requirements for AI deployments.",
        ],
      },
      {
        id: "future",
        label: "Future Development",
        content:
          "Future ATF development includes a trigger taxonomy aligned to EU AI Act risk classifications, sector-specific trigger libraries for healthcare, financial services and public administration, and integration guidance for common AI deployment architectures. A practitioner validation programme is planned to refine trigger definitions based on operational experience.",
      },
      {
        id: "discussion",
        label: "Practitioner Discussion",
        content:
          "This section will host structured practitioner commentary and peer review of the ATF. Submissions are accepted through the Practitioner Reviews process. Reviewed contributions from named practitioners will be published here.",
      },
      {
        id: "download",
        label: "Download Framework",
        content: DOWNLOAD_PLACEHOLDER,
      },
    ],
  },

  // -------------------------------------------------------------------------
  // ATE — Accountability Trigger Engine
  // -------------------------------------------------------------------------
  {
    id: "ate",
    abbr: "ATE",
    title: "Accountability Trigger Engine",
    icon: SearchCode,
    status: "Active",
    sections: [
      {
        id: "summary",
        label: "Executive Summary",
        content:
          "The Accountability Trigger Engine (ATE) is the operational counterpart to the ATF. Where the ATF defines the conditions under which human oversight is required, the ATE provides the implementation architecture for executing those conditions in practice. The ATE translates governance policy into functional oversight machinery — ensuring that trigger conditions are evaluated in real time, that review obligations are surfaced to the appropriate decision-makers, and that all oversight activity is logged for audit purposes.",
      },
      {
        id: "problem",
        label: "Governance Problem",
        content:
          "Governance frameworks, however well-designed, remain theoretical until they are operationally embedded. Organisations frequently invest in governance documentation without a corresponding investment in governance execution. AI systems continue to operate outside the parameters defined by policy because no mechanism exists to enforce oversight obligations at runtime. The gap between what governance documents require and what AI systems actually do is one of the most consequential, and least examined, failure modes in responsible AI deployment.",
      },
      {
        id: "shortfall",
        label: "Why Existing Approaches Fall Short",
        content: [
          "Policy documents cannot enforce themselves; they require implementation layers that most governance frameworks do not specify.",
          "Manual review processes are inconsistently applied, especially under operational pressure or at scale.",
          "AI system logging typically captures model outputs but not governance-relevant decision events.",
          "Audit trails for human oversight are rarely structured to meet the evidentiary standards required by regulators.",
          "Technical teams and governance teams operate in separate disciplines, with no shared mechanism for embedding controls in AI pipelines.",
        ],
      },
      {
        id: "approach",
        label: "AIMS Guard Approach",
        content:
          "The ATE defines a modular implementation architecture comprising three functional layers: a Trigger Evaluation Layer that assesses real-time AI outputs against ATF-defined conditions; a Review Routing Layer that surfaces triggered decisions to designated reviewers with relevant context; and an Audit Capture Layer that records all trigger events, review actions and outcomes in a structured, retrievable format. The ATE is designed to be integrated into existing AI pipelines without requiring full system redesign, and to generate oversight records that meet both internal governance standards and external regulatory expectations.",
      },
      {
        id: "applications",
        label: "Practical Applications",
        content: [
          "Embedding oversight gates within automated decision systems that process individual cases at volume.",
          "Creating structured review queues for AI-assisted decisions in regulated environments.",
          "Generating auditable oversight logs for ISO/IEC 42001 compliance and regulatory reporting.",
          "Enabling real-time governance dashboards that surface trigger activity to governance teams.",
          "Supporting post-incident analysis by providing a complete record of oversight decisions.",
        ],
      },
      {
        id: "audience",
        label: "Who Should Use It",
        content: [
          "AI architects and engineers responsible for implementing governance controls in AI systems.",
          "Governance teams requiring assurance that oversight obligations are operationally embedded.",
          "Compliance officers designing audit evidence frameworks for AI deployments.",
          "Technology leaders in regulated sectors aligning AI operations with regulatory requirements.",
          "ISO/IEC 42001 implementers seeking operational controls for Annex A requirements.",
        ],
      },
      {
        id: "future",
        label: "Future Development",
        content:
          "Future ATE development includes reference implementation specifications for common AI pipeline architectures, integration patterns for MLOps platforms, and a standardised audit log schema designed for regulatory export. Collaborative development with technical practitioners is planned through the AIMS Guard GitHub repository.",
      },
      {
        id: "discussion",
        label: "Practitioner Discussion",
        content:
          "This section will host structured practitioner commentary and peer review of the ATE. Submissions are accepted through the Practitioner Reviews process. Reviewed contributions from named practitioners will be published here.",
      },
      {
        id: "download",
        label: "Download Framework",
        content: DOWNLOAD_PLACEHOLDER,
      },
    ],
  },

  // -------------------------------------------------------------------------
  // HORF — Human Oversight Review Framework
  // -------------------------------------------------------------------------
  {
    id: "horf",
    abbr: "HORF",
    title: "Human Oversight Review Framework",
    icon: ShieldCheck,
    status: "In Development",
    sections: [
      {
        id: "summary",
        label: "Executive Summary",
        content:
          "The Human Oversight Review Framework (HORF) provides a structured methodology for evaluating the quality, consistency and effectiveness of human oversight within AI systems. Most organisations assert that human oversight is in place; few have mechanisms for assessing whether that oversight is meaningful. The HORF addresses this gap by defining what constitutes effective oversight, how it should be measured, and how oversight quality should be reported to governance bodies and external stakeholders.",
      },
      {
        id: "problem",
        label: "Governance Problem",
        content:
          "Human oversight is frequently treated as a binary condition: either it exists or it does not. This framing obscures the significant variation in oversight quality that exists in practice. Reviewers may lack sufficient context to make informed decisions. Review processes may be structured in ways that create confirmation bias or time pressure that undermines genuine scrutiny. Oversight records may be incomplete or inconsistently maintained. Without a framework for evaluating oversight quality, organisations cannot determine whether their oversight arrangements are achieving their intended governance purpose.",
      },
      {
        id: "shortfall",
        label: "Why Existing Approaches Fall Short",
        content: [
          "Governance audits typically verify the existence of oversight processes rather than their quality or effectiveness.",
          "Reviewer competency requirements are rarely defined in relation to the AI systems being reviewed.",
          "Review documentation standards vary widely, making cross-system or cross-period comparison difficult.",
          "Oversight effectiveness metrics are absent from most AI governance management systems.",
          "Regulators increasingly require evidence of meaningful oversight, a standard that process-level documentation alone does not meet.",
        ],
      },
      {
        id: "approach",
        label: "AIMS Guard Approach",
        content:
          "The HORF defines a multi-dimensional evaluation model for human oversight, assessing: reviewer qualification and independence; decision context sufficiency; review process design; documentation completeness; and outcome consistency. The framework provides structured review instruments, a scoring methodology, and reporting templates that enable governance teams to assess oversight quality across AI deployments, identify systemic weaknesses, and demonstrate oversight effectiveness to audit and regulatory bodies.",
      },
      {
        id: "applications",
        label: "Practical Applications",
        content: [
          "Conducting structured oversight quality assessments across AI deployment portfolios.",
          "Designing reviewer qualification and training requirements aligned to AI risk levels.",
          "Generating evidence of meaningful oversight for regulatory submissions and audits.",
          "Identifying and remediating structural weaknesses in existing oversight arrangements.",
          "Supporting ISO/IEC 42001 performance evaluation requirements.",
        ],
      },
      {
        id: "audience",
        label: "Who Should Use It",
        content: [
          "Internal audit teams assessing the effectiveness of AI governance controls.",
          "AI Governance professionals designing oversight quality assurance processes.",
          "Regulators and accreditation bodies evaluating organisational oversight capabilities.",
          "ISO/IEC 42001 Lead Implementers addressing performance monitoring requirements.",
          "Boards and senior leadership requiring assurance on oversight effectiveness.",
        ],
      },
      {
        id: "future",
        label: "Future Development",
        content:
          "The HORF is currently in development. Initial publication will include the evaluation model and core review instruments. Subsequent releases will address sector-specific oversight quality standards, integration with ATF trigger records, and a maturity model for oversight capability development.",
      },
      {
        id: "discussion",
        label: "Practitioner Discussion",
        content:
          "This section will host structured practitioner commentary and peer review of the HORF. Submissions are accepted through the Practitioner Reviews process. Reviewed contributions from named practitioners will be published here.",
      },
      {
        id: "download",
        label: "Download Framework",
        content: DOWNLOAD_PLACEHOLDER,
      },
    ],
  },

  // -------------------------------------------------------------------------
  // AGVF — AI Governance Visibility Framework
  // -------------------------------------------------------------------------
  {
    id: "agvf",
    abbr: "AGVF",
    title: "AI Governance Visibility Framework",
    icon: Eye,
    status: "In Development",
    sections: [
      {
        id: "summary",
        label: "Executive Summary",
        content:
          "The AI Governance Visibility Framework (AGVF) addresses the legibility problem in AI governance: the difficulty that internal stakeholders, external auditors, regulators and affected parties face in understanding the governance arrangements that apply to a given AI system. Effective governance requires not only that controls are in place, but that those controls are visible, comprehensible and verifiable. The AGVF provides a structured approach to making AI governance processes legible to the full range of stakeholders who have a legitimate interest in them.",
      },
      {
        id: "problem",
        label: "Governance Problem",
        content:
          "AI governance work is frequently performed but rarely communicated. Risk assessments, oversight records, impact assessments and governance decisions exist in internal documentation systems that are inaccessible or incomprehensible to external parties. Regulators cannot assess what they cannot see. Affected communities cannot exercise scrutiny rights over processes they cannot understand. Boards cannot provide effective oversight of governance arrangements they have not been equipped to interpret. The invisibility of governance work is a systemic accountability failure.",
      },
      {
        id: "shortfall",
        label: "Why Existing Approaches Fall Short",
        content: [
          "AI transparency requirements focus primarily on algorithmic explainability rather than governance process visibility.",
          "Model cards and datasheets document technical properties but do not address governance arrangements.",
          "Regulatory disclosures are typically compliance-oriented rather than genuinely informative.",
          "Governance documentation is designed for internal use and rarely structured for external comprehension.",
          "Accountability reporting for AI systems lacks standardised formats that enable meaningful comparison or scrutiny.",
        ],
      },
      {
        id: "approach",
        label: "AIMS Guard Approach",
        content:
          "The AGVF defines a layered visibility model, distinguishing governance information that should be visible to internal stakeholders, governance information that should be visible to external auditors and regulators, and governance information that should be publicly accessible. For each layer, the AGVF specifies what information should be disclosed, in what format, at what frequency, and through what mechanisms. The framework is designed to complement existing AI transparency requirements while addressing the governance process visibility gap that those requirements do not cover.",
      },
      {
        id: "applications",
        label: "Practical Applications",
        content: [
          "Designing governance disclosure regimes for high-risk AI systems under the EU AI Act.",
          "Structuring AI governance reporting for boards and senior leadership.",
          "Creating governance transparency mechanisms for public sector AI deployments.",
          "Supporting regulatory reporting requirements for AI systems in regulated industries.",
          "Enabling meaningful public accountability for consequential AI applications.",
        ],
      },
      {
        id: "audience",
        label: "Who Should Use It",
        content: [
          "Governance and compliance teams designing accountability reporting for AI systems.",
          "Public sector organisations subject to transparency and accountability obligations.",
          "Regulators developing disclosure requirements for AI deployments.",
          "Organisations seeking to build stakeholder trust through governance transparency.",
          "AI Governance professionals designing communications strategies for responsible AI deployment.",
        ],
      },
      {
        id: "future",
        label: "Future Development",
        content:
          "The AGVF is currently in development. The initial framework will address the core visibility model and disclosure architecture. Future releases will include sector-specific disclosure templates, integration with ATF audit records, and guidance on translating technical governance documentation into stakeholder-accessible formats.",
      },
      {
        id: "discussion",
        label: "Practitioner Discussion",
        content:
          "This section will host structured practitioner commentary and peer review of the AGVF. Submissions are accepted through the Practitioner Reviews process. Reviewed contributions from named practitioners will be published here.",
      },
      {
        id: "download",
        label: "Download Framework",
        content: DOWNLOAD_PLACEHOLDER,
      },
    ],
  },
];
