import { useEffect, useRef, useState } from "react";
import { ArrowRight, AudioLines, CalendarClock, CalendarPlus, CalendarRange, MessageCircle, Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { Link } from "@/components/SiteLink";
import { Button } from "@/components/ui/button";
import { useElisCall } from "@/hooks/useElisCall";
import { elisDemoSectionId, trackElisEvent } from "@/lib/elisDemo";

const starters = [
  { icon: CalendarPlus, text: "Book a chiropractic appointment." },
  { icon: CalendarRange, text: "Check a practitioner’s availability." },
  { icon: CalendarClock, text: "Reschedule an existing appointment." },
  { icon: MessageCircle, text: "Answer a question about the clinic." },
];

const chiropracticStarters = [
  { icon: CalendarPlus, text: "Book an initial consultation." },
  { icon: CalendarPlus, text: "Schedule an adjustment." },
  { icon: CalendarRange, text: "Check a specific chiropractor’s availability." },
  { icon: CalendarClock, text: "Reschedule an existing appointment." },
  { icon: MessageCircle, text: "Ask about practice services and opening hours." },
];

const waveformHeights = [9, 15, 11, 20, 25, 16, 29, 19, 25, 13, 18, 10, 7];

function Waveform({ speaking, muted, getLevel }: {
  speaking: boolean;
  muted: boolean;
  getLevel: (output: boolean) => number;
}) {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLevel(!speaking && muted ? 0 : Math.min(1, Math.max(0, getLevel(speaking)) * 2.5));
    }, 80);
    return () => window.clearInterval(timer);
  }, [speaking, muted, getLevel]);

  return (
    <div aria-hidden="true" className="flex h-9 items-center justify-center gap-1">
      {waveformHeights.map((height, index) => (
        <span
          key={index}
          className="w-[3px] rounded-full bg-teal-200/80 motion-safe:transition-[height] motion-safe:duration-100"
          style={{ height: `${4 + Math.round(height * level)}px` }}
        />
      ))}
    </div>
  );
}

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
}

function CallTimer({ connectedAt }: { connectedAt: number }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - connectedAt) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [connectedAt]);
  return <span role="timer" aria-label="Call duration" className="tabular-nums text-white/75">{formatDuration(seconds)}</span>;
}

function ElisPhone({ bookingHref }: { bookingHref: string }) {
  const { view, busy, speaking, muted, accept, end, toggleMute, getLevel, decline } = useElisCall();
  const statusRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (view.phase !== "incoming" && document.activeElement === document.body) {
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [view.phase]);

  const status = view.phase === "incoming" ? "Incoming call"
    : view.phase === "connecting" ? "Connecting…"
      : view.phase === "active" ? (speaking ? "Elis is speaking" : muted ? "Microphone muted" : "Elis is listening")
        : view.title;

  return (
    <div className="mx-auto flex min-h-[580px] w-[280px] max-w-full rounded-[44px] border-2 border-slate-600 bg-slate-950 p-2 shadow-2xl sm:min-h-[660px] sm:w-[320px] sm:rounded-[48px]">
      <div className="relative flex w-full flex-col items-center overflow-hidden rounded-[34px] bg-[radial-gradient(ellipse_at_top,hsl(187_55%_24%),hsl(var(--primary-dark))_58%,hsl(217_65%_12%))] px-5 pb-9 pt-16 text-center text-white sm:rounded-[38px] sm:pb-11 sm:pt-20">
        <div className="absolute left-1/2 top-3 h-1 w-9 -translate-x-1/2 rounded-full bg-white/25" aria-hidden="true" />
        <div className="relative grid size-20 shrink-0 place-items-center sm:size-24">
          {view.phase === "incoming" && (
            <span className="absolute -inset-1 rounded-full border border-teal-200/35 motion-safe:animate-pulse-ring" aria-hidden="true" />
          )}
          <span className="relative grid size-full place-items-center rounded-full border border-teal-100/30 bg-teal-200/10 text-teal-100">
            <AudioLines className="size-9" strokeWidth={1.5} aria-hidden="true" />
          </span>
        </div>

        <p className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">Elis</p>
        <p className="mt-1 text-sm text-white/75">AI Receptionist</p>
        <p ref={statusRef} role="status" tabIndex={-1} className="mt-6 rounded-sm text-sm font-semibold text-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          {status}
        </p>

        {view.phase === "incoming" && (
          <div className="mt-auto flex w-full justify-center gap-8 pt-8">
            <Button type="button" onClick={decline} className="flex h-auto min-w-20 flex-col gap-2 rounded-xl bg-transparent px-1 py-1 text-white hover:bg-white/10 focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
              <span className="grid size-14 place-items-center rounded-full bg-red-600"><PhoneOff className="!size-5" aria-hidden="true" /></span>
              Decline
            </Button>
            <Button type="button" onClick={() => void accept()} className="flex h-auto min-w-20 flex-col gap-2 rounded-xl bg-transparent px-1 py-1 text-white hover:bg-white/10 focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
              <span className="grid size-14 place-items-center rounded-full bg-emerald-400 text-emerald-950"><Phone className="!size-5" aria-hidden="true" /></span>
              Accept
            </Button>
          </div>
        )}

        {view.phase === "connecting" && (
          <>
            <p className="mt-2 max-w-[14rem] text-sm leading-relaxed text-white/75">Allow microphone access when prompted.</p>
            <Button type="button" onClick={end} className="mt-auto bg-red-600 text-white hover:bg-red-700 focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
              <PhoneOff aria-hidden="true" /> Cancel call
            </Button>
          </>
        )}

        {view.phase === "active" && (
          <>
            <div className="mt-1 text-sm"><CallTimer connectedAt={view.connectedAt} /></div>
            <Waveform speaking={speaking} muted={muted} getLevel={getLevel} />
            <div className="mt-auto flex w-full justify-center gap-5 pt-4">
              <Button type="button" aria-label="Mute microphone" aria-pressed={muted} onClick={toggleMute} className="flex h-auto min-w-20 flex-col gap-2 rounded-xl bg-transparent px-1 py-1 text-white hover:bg-white/10 focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
                <span className="grid size-14 place-items-center rounded-full bg-white/15">
                  {muted ? <MicOff className="!size-5" aria-hidden="true" /> : <Mic className="!size-5" aria-hidden="true" />}
                </span>
                {muted ? "Unmute" : "Mute"}
              </Button>
              <Button type="button" onClick={end} className="flex h-auto min-w-20 flex-col gap-2 rounded-xl bg-transparent px-1 py-1 text-white hover:bg-white/10 focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
                <span className="grid size-14 place-items-center rounded-full bg-red-600"><PhoneOff className="!size-5" aria-hidden="true" /></span>
                End call
              </Button>
            </div>
          </>
        )}

        {view.phase === "completed" && (
          <>
            {view.duration !== undefined && <p className="mt-1 text-sm tabular-nums text-white/75">{formatDuration(view.duration)}</p>}
            {view.message && <p className="mt-2 text-sm leading-relaxed text-white/80">{view.message}</p>}
            <div className="mt-auto grid w-full gap-2 pt-5">
              <Button type="button" variant="hero-outline" disabled={busy} onClick={() => void accept()} className="focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
                <Phone aria-hidden="true" /> {busy ? "Closing call…" : "Call Again"}
              </Button>
              <Button asChild className="bg-[#FFB703] font-semibold text-[#102A43] hover:bg-[#E6A500] focus-visible:ring-teal-100 focus-visible:ring-offset-primary-dark">
                <Link to={bookingHref} onClick={() => trackElisEvent("elis_demo_cta_clicked")}>
                  Book a Free Demo <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ElisVoiceDemo({ bookingHref, chiropractic = false }: { bookingHref: string; chiropractic?: boolean }) {
  return (
    <section
      id={elisDemoSectionId}
      tabIndex={-1}
      aria-labelledby="elis-demo-heading"
      className="section-padding scroll-mt-16 bg-white md:scroll-mt-20"
    >
      <div className="container-custom grid items-center gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div>
          <h2 id="elis-demo-heading" className="max-w-xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-primary-dark md:text-5xl">
            {chiropractic ? "Meet Elis. Your AI chiropractic receptionist." : "Meet Elis, your AI receptionist."}
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {chiropractic
              ? "Try a patient call and hear how Elis responds to everyday reception requests."
              : "Don't just take our word for it. Experience how Elis handles a real conversation."}
          </p>
          <p className="mt-4 flex items-center gap-2.5 text-sm font-semibold text-primary sm:text-base">
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            Accept the call to speak with Elis live.
          </p>

          <h3 className="mt-7 font-display text-lg font-bold text-primary-dark">
            {chiropractic ? "Try a fictional practice scenario" : "Try asking Elis to:"}
          </h3>
          <ul className="mt-3 max-w-lg divide-y divide-border">
            {(chiropractic ? chiropracticStarters : starters).map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-2.5 text-sm font-medium text-primary-dark sm:text-base">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {chiropractic
              ? "This live demonstration uses a fictional chiropractic practice. Use made-up patient details."
              : "This live demonstration uses a fictional chiropractic practice."}
          </p>
        </div>
        <ElisPhone bookingHref={bookingHref} />
      </div>
    </section>
  );
}
