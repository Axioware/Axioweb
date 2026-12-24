import { alignLifeCaseStudy } from "./homepageCaseStudy";

export type ServiceSlug =
  | "ai-receptionist"
  | "ai-lead-generation"
  | "linkedin-bdr"
  | "automated-follow-ups"
  | "outbound-ai-calling"
  | "whatsapp-and-chat-agents"
  | "crm-and-workflow-setup";

export interface CaseStudy {
  slug: string;
  clientLabel: string;
  tags: ServiceSlug[];
  title: string;
  summary: string;
  problem: string;
  built: string[];
  facts: { label: string; value: string }[];
  stack: string[];
  flow: string[];
  videoReviewUrl?: string;
}

export const featuredCaseStudies: CaseStudy[] = [
  {
    slug: alignLifeCaseStudy.slug,
    clientLabel: alignLifeCaseStudy.client,
    tags: ["ai-receptionist", "automated-follow-ups"],
    title: alignLifeCaseStudy.title,
    summary: alignLifeCaseStudy.description,
    problem: "Patient messages and routine appointment changes needed to be handled alongside AlignLife’s existing practice workflow.",
    built: alignLifeCaseStudy.capabilities,
    facts: alignLifeCaseStudy.metrics,
    stack: ["SMS", "Practice management software"],
    flow: ["Patient message", "AI receptionist", "Appointment update or team follow-up"],
  },
];
