import { ArrowDown, ArrowRight, CalendarCheck, CalendarClock, ClipboardList, Plug, UserRoundSearch } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { practiceIntegrations } from "@/data/practiceIntegrations";
import { cn } from "@/lib/utils";

const sectionId = "practice-management-integrations";

const statusLabels = {
  confirmed: "Confirmed integration",
  potential: "Potential option",
  assessment: "By assessment",
};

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

export function HeroIntegrationStrip() {
  const confirmedPlatforms = practiceIntegrations
    .filter(({ status }) => status === "confirmed")
    .map(({ name }) => name)
    .join(", ");

  return (
    <a
      href={`#${sectionId}`}
      aria-labelledby="hero-integration-caption hero-integration-logos"
      aria-describedby="hero-integration-compatibility"
      className="group mx-auto mt-5 grid max-w-sm items-center gap-y-2.5 border-t border-white/25 pt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-6 md:max-w-[43rem] md:grid-cols-[17rem_minmax(0,1fr)] md:gap-x-7 md:gap-y-1 md:pt-4 md:text-left"
    >
      <span
        id="hero-integration-caption"
        className="mx-auto flex max-w-[18rem] items-center justify-center gap-2 text-balance text-sm font-semibold leading-snug text-white/95 group-hover:underline group-hover:underline-offset-4 md:mx-0 md:justify-start"
      >
        Built to work with your existing practice management software.
        <ArrowDown className="size-3.5 shrink-0 text-white/65 group-hover:text-white" aria-hidden="true" />
      </span>
      <span id="hero-integration-logos" className="grid auto-cols-fr grid-flow-col items-center gap-2.5 md:col-start-2 md:row-span-2 md:row-start-1 md:gap-4">
        {practiceIntegrations.map((integration) => (
          integration.status !== "assessment" && (
            <img key={integration.name} src={integration.logo} alt={integration.name} className="h-5 w-full min-w-0 object-contain opacity-90 group-hover:opacity-100 md:h-6" />
          )
        ))}
      </span>
      <span id="hero-integration-compatibility" className="text-xs leading-snug text-white/75 md:col-start-1 md:row-start-2">
        {confirmedPlatforms} confirmed.
      </span>
    </a>
  );
}

export function PracticeIntegrationsSection({ bookingHref }: { bookingHref: string }) {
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
            {capabilities.map(({ icon: Icon, title, description }) => (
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
          <ul aria-label="Practice software compatibility" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary shadow-soft sm:grid-cols-3">
            {practiceIntegrations.map((integration) => (
              <li key={integration.name} className="flex min-w-0 flex-col items-center justify-center gap-2 bg-primary-dark px-3 py-4 text-center sm:py-5">
                {integration.status === "assessment" ? (
                  <span className="flex h-8 items-center justify-center gap-1.5 text-xs font-semibold leading-tight text-white sm:text-sm">
                    <Plug className="size-4 shrink-0" aria-hidden="true" />
                    {integration.name}
                  </span>
                ) : (
                  <img src={integration.logo} alt={integration.name} className="h-8 w-full max-w-28 object-contain" />
                )}
                <span className={cn("text-xs leading-tight", integration.status === "confirmed" ? "font-semibold text-accent" : "text-white/80")}>
                  {statusLabels[integration.status]}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Available features vary by practice setup.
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
