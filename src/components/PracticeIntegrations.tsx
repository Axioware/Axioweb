import { ArrowDown, ArrowRight, CalendarCheck, CalendarClock, ClipboardList, Plug, UserRoundSearch } from "lucide-react";
import { Link } from "@/components/SiteLink";
import { Button } from "@/components/ui/button";
import { practiceIntegrations } from "@/data/practiceIntegrations";
import { cn } from "@/lib/utils";

const sectionId = "practice-management-integrations";

const capabilities = [
  {
    icon: CalendarClock,
    title: "Real-time appointment availability",
    description: "Check live openings in your practice calendar.",
  },
  {
    icon: CalendarCheck,
    title: "Booking, rescheduling and cancellations",
    description: "Make appointment changes directly in your software.",
  },
  {
    icon: UserRoundSearch,
    title: "Existing patient lookup",
    description: "Find an existing patient record when handling an enquiry.",
  },
  {
    icon: ClipboardList,
    title: "Automatic appointment and conversation logging",
    description: "Record appointment changes and conversations where supported.",
  },
];

const clinicCapabilities = [
  { icon: UserRoundSearch, title: "Practitioners and locations", description: "Find the right calendar and match existing patient records where supported." },
  { icon: CalendarClock, title: "Appointment types and durations", description: "Use your rules for initial consultations, adjustments and follow-up visits." },
  { icon: CalendarCheck, title: "Live booking and changes", description: "Check real-time availability and create, move or cancel appointments where supported." },
];

export function HeroIntegrationStrip({ className }: { className?: string }) {
  return (
    <a
      href={`#${sectionId}`}
      aria-labelledby="hero-integration-caption hero-integration-logos"
      className={cn("group mx-auto mt-5 grid max-w-sm items-center gap-y-2.5 border-t border-white/25 pt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-6 md:max-w-[43rem] md:grid-cols-[17rem_minmax(0,1fr)] md:gap-x-7 md:gap-y-1 md:pt-4 md:text-left", className)}
    >
      <span
        id="hero-integration-caption"
        className="mx-auto flex max-w-[18rem] items-center justify-center gap-2 text-balance text-sm font-semibold leading-snug text-white/95 group-hover:underline group-hover:underline-offset-4 md:mx-0 md:justify-start"
      >
        Built to work with your existing practice management software.
        <ArrowDown className="size-3.5 shrink-0 text-white/65 group-hover:text-white" aria-hidden="true" />
      </span>
      <span id="hero-integration-logos" className="grid auto-cols-fr grid-flow-col items-center gap-2.5 md:gap-4">
        {practiceIntegrations.map(({ name, logo }) => (
          <img key={name} src={logo} alt={name} className="h-5 w-full min-w-0 object-contain opacity-90 group-hover:opacity-100 md:h-6" />
        ))}
      </span>
    </a>
  );
}

export function PracticeIntegrationsSection({ bookingHref, chiropractic = false }: { bookingHref: string; chiropractic?: boolean }) {
  return (
    <section
      id={sectionId}
      tabIndex={-1}
      aria-labelledby="practice-integrations-heading"
      className="section-padding scroll-mt-16 bg-secondary/60 md:scroll-mt-20"
    >
      <div className="container-custom grid items-start gap-9 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div>
          <h2 id="practice-integrations-heading" className="text-balance font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl xl:text-5xl">
            Your practice. Your software. No unnecessary migration.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Our AI receptionist is designed to work alongside your existing practice management software, without unnecessarily changing how your team operates.
          </p>
          <ul aria-label="Capabilities with supported integrations" className="mt-7 space-y-4">
            {(chiropractic ? clinicCapabilities : capabilities).map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold leading-snug text-primary-dark">{title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ul aria-label="Practice software integrations" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary shadow-soft sm:grid-cols-3">
            {practiceIntegrations.map(({ name, logo }) => (
              <li key={name} className="flex min-w-0 items-center justify-center bg-primary-dark px-3 py-5 sm:py-6">
                <img src={logo} alt={name} className="h-8 w-full max-w-28 object-contain" />
              </li>
            ))}
            <li className="flex items-center justify-center gap-1.5 bg-primary-dark px-3 py-5 text-center text-xs font-semibold text-white sm:py-6 sm:text-sm">
              <Plug className="size-4 shrink-0" aria-hidden="true" />
              Custom integrations
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {chiropractic
              ? "The five listed platforms are supported. Custom integrations and available actions depend on your setup."
              : "Available features vary by practice setup."}
          </p>

          <div className="mt-6 rounded-2xl bg-white p-5 shadow-card sm:p-6">
            <h3 className="font-display text-xl font-bold text-primary-dark">Don&apos;t see your software?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We can assess your existing system and explore integration options based on your requirements.
            </p>
            <Button asChild className="mt-4 rounded-xl bg-[#FFB703] font-semibold text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>Check Compatibility <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
