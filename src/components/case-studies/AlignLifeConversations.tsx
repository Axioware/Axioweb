import { Fragment, useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CheckCircle2, MessageSquare, Pause, Play } from "lucide-react";
import IPhoneMockup from "@/components/IPhoneMockup";
import { missedVisitConversation } from "@/data/alignLifeConversations";
import { cn } from "@/lib/utils";

const pixelsPerMillisecond = 0.024;
const bottomPauseMs = 2000;

function RedactedMessage({ text }: { text: string }) {
  return text.split(/(█+)/u).map((part, index) =>
    part.startsWith("█") ? (
      <span key={index} role="img" aria-label="Redacted" className="inline-block h-[0.85em] w-[3.25em] rounded-[1px] bg-black align-baseline" />
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

function ConversationViewer({ playing }: { playing: boolean }) {
  const { title, messages, outcome } = missedVisitConversation;
  const viewportRef = useRef<HTMLDivElement>(null);
  const transcriptRef = useRef<HTMLOListElement>(null);
  const position = useRef(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const transcript = transcriptRef.current;
    if (!playing || !viewport || !transcript) return;

    let frame: number;
    let previousTime: number | undefined;
    let bottomSince: number | undefined;
    let distance = 0;
    const measure = () => {
      distance = Math.max(0, transcript.offsetHeight - viewport.clientHeight);
      position.current = Math.min(position.current, distance);
      transcript.style.transform = `translateY(${-position.current}px)`;
    };
    const animate = (time: number) => {
      const elapsed = previousTime === undefined ? 0 : Math.min(time - previousTime, 50);
      previousTime = time;

      if (distance > 0 && position.current >= distance) {
        bottomSince ??= time;
        if (time - bottomSince >= bottomPauseMs) {
          position.current = 0;
          bottomSince = undefined;
        }
      } else {
        bottomSince = undefined;
        position.current = Math.min(distance, position.current + elapsed * pixelsPerMillisecond);
      }

      transcript.style.transform = `translateY(${-position.current}px)`;
      frame = requestAnimationFrame(animate);
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    resize.observe(transcript);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previousTime = undefined;
      bottomSince = undefined;
      if (entry.intersectionRatio >= 0.5) frame = requestAnimationFrame(animate);
    }, { threshold: 0.5 });
    visibility.observe(viewport);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
    };
  }, [playing]);

  return (
    <>
      <div
        role="region"
        aria-label={`${title} messages`}
        ref={viewportRef}
        className="min-h-0 flex-1 overflow-clip bg-secondary/45"
      >
        <ol ref={transcriptRef} role="list" className="grid gap-3 px-3 py-3.5">
          {messages.map(([sender, text], index) => (
            <li
              key={index}
              className={cn(
                "w-fit max-w-[94%] rounded-2xl px-3 py-2.5 text-left text-sm leading-relaxed text-primary-dark [overflow-wrap:anywhere]",
                sender === "patient"
                  ? "justify-self-start rounded-bl-md bg-white shadow-sm"
                  : "justify-self-end rounded-br-md bg-accent/15",
              )}
            >
              <p className={index < 2 ? "mb-1 text-xs font-semibold text-primary" : "sr-only"}>{sender === "patient" ? "Patient" : "AI receptionist"}</p>
              <p className="whitespace-pre-wrap"><RedactedMessage text={text} /></p>
            </li>
          ))}
        </ol>
      </div>

      <footer className="shrink-0 space-y-1 border-t border-border/70 px-4 pb-3.5 pt-2.5">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-primary-dark">
          <CheckCircle2 className="size-4 shrink-0 text-teal-700" aria-hidden="true" />
          {outcome}
        </p>
        <p className="text-xs text-muted-foreground">Personal information redacted.</p>
      </footer>
    </>
  );
}

export default function AlignLifeConversations() {
  const headingId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [playOverride, setPlayOverride] = useState<boolean>();
  const playing = playOverride ?? !prefersReducedMotion;

  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <h3 id={headingId} className="mb-4 text-balance text-center font-display text-2xl font-bold text-primary-dark md:text-3xl">
        Real patient conversation
      </h3>
      <IPhoneMockup className="[&>div]:max-w-full">
        <div className="flex h-full flex-col bg-white">
          <div className="flex shrink-0 items-center gap-2.5 bg-primary-dark px-4 pb-3 pt-11 text-white">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-teal-100">
              <MessageSquare className="size-4" aria-hidden="true" />
            </span>
            <p className="flex-1 font-display text-sm font-bold">AlignLife Chiropractic</p>
            <button
              type="button"
              aria-label={playing ? "Pause conversation animation" : "Play conversation animation"}
              className="grid size-11 shrink-0 place-items-center rounded-full text-teal-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-100"
              onClick={() => setPlayOverride(!playing)}
            >
              {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            </button>
          </div>
          <ConversationViewer playing={playing} />
        </div>
      </IPhoneMockup>
    </section>
  );
}
