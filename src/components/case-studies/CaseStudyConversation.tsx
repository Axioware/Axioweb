import { useId, useState } from "react";
import { ChevronDown, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PatientConversation } from "@/data/alignLifeConversations";
import { cn } from "@/lib/utils";
import { ConversationMessages } from "./ConversationTranscript";

export default function CaseStudyConversation({ conversation }: { conversation: PatientConversation }) {
  const [expanded, setExpanded] = useState(false);
  const headingId = useId();
  const messagesId = useId();
  const { title, outcome, messages } = conversation;
  const hasExcerpt = messages.length > 2;
  const excerpt = hasExcerpt && !expanded;
  const displayedMessages = excerpt ? [messages[0], messages[messages.length - 1]] : messages;

  return (
    <article aria-labelledby={headingId} className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
      <div className="bg-primary-dark p-5 text-white sm:p-7 lg:p-8">
        <MessageSquare className="mb-4 size-6 text-teal-200" aria-hidden="true" />
        <h4 id={headingId} className="font-display text-lg font-semibold text-teal-200">{title}</h4>
        {outcome && <p className="mt-2 max-w-xs text-balance font-display text-3xl font-bold tracking-tight">{outcome}</p>}
        <p className="mt-4 text-sm text-white/80">Patient information redacted.</p>
      </div>
      <div className="min-w-0 p-4 sm:p-6 lg:p-7">
        {hasExcerpt && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-muted-foreground">{excerpt ? "Opening message and confirmation" : "Full SMS exchange"}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-expanded={expanded}
              aria-controls={messagesId}
              className="min-h-10 gap-1.5"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Show excerpt" : "Read full conversation"}
              <ChevronDown className={cn("size-4 transition-transform motion-reduce:transition-none", expanded && "rotate-180")} aria-hidden="true" />
            </Button>
          </div>
        )}
        <div id={messagesId}>
          <ConversationMessages label={`${title} ${excerpt ? "excerpt" : "messages"}`} messages={displayedMessages} />
        </div>
      </div>
    </article>
  );
}
