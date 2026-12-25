import { useId, useState, type ReactNode } from "react";
import { ArrowRight, Check, Pause, Play } from "lucide-react";
import { Link } from "@/components/SiteLink";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CaseStudyScreenshot as Screenshot, HomepageCaseStudy } from "@/data/homepageCaseStudy";
import { cn } from "@/lib/utils";
import CaseStudyScreenshot from "./CaseStudyScreenshot";
import "./DashboardStack.css";

function DashboardStack({ dashboards }: { dashboards: HomepageCaseStudy["dashboards"] }) {
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(ellipse_at_42%_35%,hsl(var(--primary)),hsl(var(--primary-dark))_75%)]">
      <ul
        role="list"
        aria-label="Dashboard screenshots"
        className="dashboard-stack relative aspect-[5/4] w-full"
        data-paused={paused || lightboxOpen}
      >
        {dashboards.map((screenshot) => (
          <li key={screenshot.id} className="dashboard-stack__card">
            <CaseStudyScreenshot screenshot={screenshot} kind="dashboard" onOpenChange={setLightboxOpen} />
          </li>
        ))}
      </ul>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={paused ? "Play dashboard animation" : "Pause dashboard animation"}
        className="absolute bottom-2 right-2 z-10 size-11 rounded-full bg-white text-primary shadow-soft hover:bg-secondary motion-reduce:hidden"
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </Button>
    </div>
  );
}

function DashboardGallery({ dashboards }: { dashboards: HomepageCaseStudy["dashboards"] }) {
  if (dashboards.length === 1) {
    return <CaseStudyScreenshot screenshot={dashboards[0]} kind="dashboard" />;
  }
  if (dashboards.length === 3 && dashboards.every(({ image }) => image)) {
    return <DashboardStack dashboards={dashboards} />;
  }

  return (
    <Tabs defaultValue={dashboards[0].id}>
      <TabsList aria-label="Dashboard screenshots" className="flex h-auto w-full flex-wrap items-stretch gap-1 rounded-xl bg-secondary">
        {dashboards.map(({ id, title }) => (
          <TabsTrigger key={id} value={id} className="min-h-11 min-w-0 flex-1 basis-20 whitespace-normal rounded-lg px-2 text-center text-xs leading-snug sm:text-sm motion-reduce:transition-none">
            {title}
          </TabsTrigger>
        ))}
      </TabsList>
      {dashboards.map((screenshot) => (
        <TabsContent key={screenshot.id} value={screenshot.id}>
          <CaseStudyScreenshot screenshot={screenshot} kind="dashboard" />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function ConversationGallery({ conversations }: { conversations: Screenshot[] }) {
  const headingId = useId();
  const hasImages = conversations.some(({ image }) => image);

  return (
    <div>
      <h3 id={headingId} className="mb-6 max-w-2xl text-balance font-display text-2xl font-bold text-white md:text-4xl">
        See how it handles real patient conversations.
      </h3>
      <Carousel
        aria-labelledby={headingId}
        opts={{
          align: "start",
          breakpoints: {
            "(min-width: 1024px)": { active: false },
            "(prefers-reduced-motion: reduce)": { duration: 0 },
          },
        }}
      >
        <CarouselContent className="-ml-4 [touch-action:pan-y_pinch-zoom] lg:-ml-6">
          {conversations.map((screenshot) => (
            <CarouselItem
              key={screenshot.id}
              className={cn("basis-[84%] pl-4 sm:basis-1/2 lg:pl-6", conversations.length === 4 ? "lg:basis-1/4" : "lg:basis-1/3")}
            >
              <figure>
                <CaseStudyScreenshot screenshot={screenshot} kind="conversation" />
                <figcaption className="mt-3 text-sm font-semibold text-white">{screenshot.title}</figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4 flex gap-2 lg:hidden">
          <CarouselPrevious className="static size-11 translate-y-0 border-border" />
          <CarouselNext className="static size-11 translate-y-0 border-border" />
        </div>
      </Carousel>
      <p className="mt-4 text-sm text-white/75">
        {hasImages
          ? "Identifying patient information has been removed from the screenshots."
          : "Screenshots will be added after identifying patient information has been removed."}
      </p>
    </div>
  );
}

export default function FeaturedCaseStudy({
  study,
  bookingHref,
  caseStudyHref,
  context,
  children,
}: {
  study: HomepageCaseStudy;
  bookingHref: string;
  caseStudyHref?: string;
  context?: string;
  children?: ReactNode;
}) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="section-padding bg-primary-dark text-white">
      <div className="container-custom space-y-14 md:space-y-20">
        <div data-home-reveal>
          <h2 id={headingId} className="mb-8 font-display text-3xl font-bold tracking-tight md:mb-10 md:text-5xl">
            Real businesses. Real impact.
          </h2>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                {study.logo ? (
                  <img
                    src={study.logo.src}
                    alt={study.logo.alt}
                    width={study.logo.width}
                    height={study.logo.height}
                    loading="lazy"
                    className={cn(
                      "shrink-0 object-contain",
                      study.logo.background === "dark"
                        ? "size-20 rounded-xl border border-white/15 bg-white/5 p-2.5"
                        : "h-auto max-h-12 w-auto max-w-[9rem]",
                    )}
                  />
                ) : (
                  <span className="rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-white/80">
                    Client logo pending
                  </span>
                )}
                <p className="text-sm font-semibold text-teal-200">{study.client}</p>
              </div>
              <h3 className="font-display text-2xl font-bold md:text-3xl">{study.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-white/80">{study.description}</p>
              {context && <p className="mt-2 max-w-xl text-sm leading-relaxed text-teal-100">{context}</p>}
              <Link to={caseStudyHref ?? `/case-studies/${study.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 font-semibold text-teal-200 hover:underline">
                View case study <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:gap-6 sm:p-7">
              {study.metrics.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-2">
                  <dt className="order-2 text-sm font-medium leading-snug text-white/80">{label}</dt>
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-teal-200 md:text-5xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-home-reveal className="grid items-center gap-7 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <DashboardGallery dashboards={study.dashboards} />
          <div>
            <h3 className="text-balance font-display text-2xl font-bold md:text-3xl">
              {study.dashboardHeading}
            </h3>
            <ul className="mt-5 space-y-4">
              {study.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3 leading-relaxed text-white/80">
                  <Check className="mt-1 size-4 shrink-0 text-teal-200" aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {children ?? (study.conversations?.length ? <ConversationGallery conversations={study.conversations} /> : null)}

        <div data-home-reveal className="flex flex-col items-center gap-5 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-8 text-center md:py-10 lg:flex-row lg:justify-between lg:gap-8 lg:px-10 lg:text-left">
          <h3 className="text-balance font-display text-2xl font-bold md:text-3xl">
            Imagine what this could do for your practice.
          </h3>
          <Button asChild size="xl" className="bg-[#FFB703] px-6 text-[#102A43] hover:bg-[#E6A500] sm:px-10">
            <Link to={bookingHref}>Book a Free Demo <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
