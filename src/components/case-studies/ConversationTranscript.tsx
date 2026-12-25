import { CheckCircle2, ChevronDown, MessageSquare } from "lucide-react";
import type { PatientConversation } from "@/data/alignLifeConversations";
import { cn } from "@/lib/utils";
import RedactedMessage from "./RedactedMessage";

export function ConversationMessages({ label, messages, dark = false }: {
  label: string;
  messages: PatientConversation["messages"];
  dark?: boolean;
}) {
  return (
    <ol aria-label={label} role="list" className="space-y-3">
      {messages.map(([sender, text], index) => (
        <li key={index} className={cn("flex", sender === "ai" && "justify-end")}>
          <div className={cn(
            "w-fit max-w-[94%] rounded-xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] sm:max-w-[85%]",
            sender === "patient"
              ? cn("rounded-bl-sm", dark ? "bg-white/10" : "bg-secondary")
              : cn("rounded-br-sm text-primary-dark", dark ? "bg-teal-200" : "bg-teal-100"),
          )}>
            <p className="mb-1 text-xs font-bold">{sender === "patient" ? "Patient" : "AI receptionist"}</p>
            <p className="whitespace-pre-wrap"><RedactedMessage text={text} /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ConversationTranscript({ conversation, dark = false }: {
  conversation: PatientConversation;
  dark?: boolean;
}) {
  const { title, messages, outcome } = conversation;

  return (
    <details className={cn("group rounded-2xl border", dark ? "border-white/15 bg-white/[0.06] text-white" : "border-border bg-card text-primary-dark")}>
      <summary className={cn("flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:flex-nowrap sm:p-6 [&::-webkit-details-marker]:hidden", dark ? "hover:bg-white/5" : "hover:bg-secondary/50")}>
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", dark ? "bg-white/10 text-teal-200" : "bg-secondary text-teal-800")}>
          <MessageSquare className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold">{title}</span>
          <span className={cn("mt-0.5 flex items-center gap-1.5 text-sm", dark ? "text-teal-200" : "text-teal-800")}>
            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
            {outcome}
          </span>
        </span>
        <span className="flex basis-full items-center gap-2 pl-14 text-sm font-semibold sm:basis-auto sm:pl-0">
          <span className="group-open:hidden">Read conversation</span>
          <span className="hidden group-open:inline">Hide conversation</span>
          <ChevronDown className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </summary>
      <div className={cn("border-t px-4 pb-6 pt-5 sm:px-6", dark ? "border-white/15" : "border-border")}>
        <div className="mx-auto max-w-2xl">
          <p className={cn("mb-4 text-sm", dark ? "text-white/75" : "text-muted-foreground")}>Personal information redacted.</p>
          <ConversationMessages label={`${title} messages`} messages={messages} dark={dark} />
        </div>
      </div>
    </details>
  );
}
