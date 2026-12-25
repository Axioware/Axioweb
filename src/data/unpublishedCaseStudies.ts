import type { CaseStudy } from "./caseStudies";

type CaseStudyDraft = Pick<CaseStudy, "slug" | "clientLabel" | "solutionType"> &
  Partial<Omit<CaseStudy, "slug" | "clientLabel" | "solutionType">> & {
    missing: string[];
  };

// Editorial drafts only. Keep these out of the published route data until the evidence is ready.
export const unpublishedCaseStudies: CaseStudyDraft[] = [
  {
    slug: "retention-for-brands",
    clientLabel: "Retention for Brands",
    industry: "E-commerce retention",
    solutionType: "CRM and sales workflow automation",
    missing: [
      "Approved client branding and project assets.",
      "Confirmed implementation details and workflow diagram.",
      "Outcome source, measurement method and reporting period.",
    ],
  },
  {
    slug: "ai-lms-tutor",
    clientLabel: "AI-powered LMS tutor",
    industry: "Education",
    solutionType: "Custom AI software development",
    results: [{
      title: "Usage",
      source: "Reported in Axioware’s About page. Reporting dates and measurement source pending.",
      metrics: [{ value: "220+", label: "Reported daily users" }],
    }],
    missing: [
      "Approved client or product identity and project screenshots.",
      "Confirmed implementation details and workflow diagram.",
      "Usage source, measurement method and reporting period.",
    ],
  },
];
