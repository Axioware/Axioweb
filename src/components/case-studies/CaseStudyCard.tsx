import { ArrowRight, Play } from "lucide-react";
import { Link } from "@/components/SiteLink";
import { Button } from "@/components/ui/button";
import type { CaseStudy, ServiceSlug } from "@/data/caseStudies";
import FlowDiagram from "./FlowDiagram";

const serviceLabels: Record<ServiceSlug, string> = {
  "ai-receptionist": "AI Receptionist",
  "ai-lead-generation": "AI Lead Generation",
  "linkedin-bdr": "LinkedIn BDR",
  "automated-follow-ups": "Automated Follow-Ups",
  "outbound-ai-calling": "Outbound AI Calling",
  "whatsapp-and-chat-agents": "WhatsApp and Chat Agents",
  "crm-and-workflow-setup": "CRM and Workflow Setup",
};

interface CaseStudyCardProps {
  study: CaseStudy;
  showVideoReview?: boolean;
}

export default function CaseStudyCard({ study, showVideoReview = false }: CaseStudyCardProps) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm flex flex-col">
      <div className="p-4 pb-0">
        {study.hero.preview?.image ? (
          <img {...study.hero.preview.image} loading="lazy" className="aspect-video w-full rounded-xl object-cover object-top" />
        ) : (
          <FlowDiagram nodes={study.flow} />
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-sm font-medium text-accent mb-3">{study.clientLabel}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {study.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground">
              {serviceLabels[tag]}
            </span>
          ))}
        </div>
        <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3">{study.title}</h2>
        <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{study.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3">
          <Link
            to={`/case-studies/${study.slug}`}
            className="inline-flex min-h-9 items-center gap-2 font-semibold text-primary hover:underline"
          >
            View case study
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {showVideoReview && (study.videoReviewUrl ? (
            <Button asChild variant="outline" size="sm">
              <a href={study.videoReviewUrl}><Play aria-hidden="true" />Watch video review</a>
            </Button>
          ) : (
            <Button type="button" disabled variant="outline" size="sm" className="border-border text-muted-foreground">
              <Play aria-hidden="true" />Watch video review
            </Button>
          ))}
        </div>
      </div>
    </article>
  );
}
