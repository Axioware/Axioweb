import { CheckCircle2, ChevronDown, MessageSquare } from "lucide-react";
import { missedVisitConversation } from "@/data/alignLifeConversations";
import { cn } from "@/lib/utils";
import RedactedMessage from "./RedactedMessage";

export default function MissedVisitTranscript() {
  const { messages, outcome } = missedVisitConversation;

  return (
    <details className="group rounded-2xl border border-white/15 bg-white/[0.06]">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-4 transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200 sm:flex-nowrap sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-teal-200">
          <MessageSquare className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold">Missed visit follow-up</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-sm text-teal-200">
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            {outcome}
          </span>
        </span>
        <span className="flex basis-full items-center gap-2 pl-14 text-sm font-semibold text-white sm:basis-auto sm:pl-0">
          <span className="group-open:hidden">Read conversation</span>
          <span className="hidden group-open:inline">Hide conversation</span>
          <ChevronDown className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </summary>
      <div className="border-t border-white/15 px-4 pb-6 pt-5 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-sm text-white/75">Personal information redacted.</p>
          <ol aria-label="Missed visit follow-up messages" role="list" className="space-y-3">
            {messages.map(([sender, text], index) => (
              <li key={index} className={cn("flex", sender === "ai" && "justify-end")}>
                <div className={cn(
                  "w-fit max-w-[94%] rounded-xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] sm:max-w-[85%]",
                  sender === "patient" ? "rounded-bl-sm bg-white/10" : "rounded-br-sm bg-teal-200 text-primary-dark",
                )}>
                  <p className="mb-1 text-xs font-bold">{sender === "patient" ? "Patient" : "AI receptionist"}</p>
                  <p className="whitespace-pre-wrap"><RedactedMessage text={text} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </details>
  );
}
