import { ArrowDown, ArrowRight, CheckCircle2, Cpu, Database, FileText, Inbox, ListChecks, Plug, ShieldCheck } from "lucide-react";
import { Link } from "@/components/SiteLink";
import { useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import CaseStudyScreenshot from "@/components/case-studies/CaseStudyScreenshot";
import WorkflowShowcase from "@/components/custom-ai/WorkflowShowcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { customAiFaqs, customAiServices, deliverySteps, engineeringPractices, technologyGroups } from "@/data/customAiSolutions";
import { alignLifeCaseStudy } from "@/data/homepageCaseStudy";
import { solutions } from "@/data/navigation";
import { customAiEnquirySource, getBookCallHref } from "@/lib/booking";
import { cn } from "@/lib/utils";

const heroDescription = "We design and build custom AI agents, intelligent workflows and software integrations that eliminate repetitive work and improve how your business operates.";
const headingClass = "text-balance font-display text-3xl font-bold tracking-tight md:text-5xl";
const projectButton = "h-auto min-h-12 whitespace-normal rounded-xl bg-[#FFB703] text-center font-semibold text-[#102A43] hover:bg-[#E6A500]";
const diagramInputs = [
  { icon: Inbox, label: "Enquiries" },
  { icon: FileText, label: "Documents" },
  { icon: Plug, label: "App events" },
];
const diagramOutputs = [
  { icon: Database, label: "Update records" },
  { icon: ShieldCheck, label: "Request approval" },
  { icon: ListChecks, label: "Log outcomes" },
];

function SystemIllustration() {
  return (
    <figure
      aria-label="A connected system takes enquiries, documents and app events, applies AI and business rules, then updates records, requests approval and logs outcomes."
      className="relative isolate overflow-hidden rounded-2xl border border-white/20 bg-[#102F54] p-3 shadow-medium sm:p-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse,black_32%,transparent_85%)]" />
      <div aria-hidden="true" className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {diagramInputs.map(({ icon: Icon, label }) => (
          <div key={label} className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-white/15 bg-primary-dark px-1 py-2 text-center text-[11px] font-semibold leading-snug sm:min-h-24 sm:text-sm">
            <Icon className="size-5 text-teal-200" />
            {label}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="relative mx-auto grid h-9 w-2/3 grid-cols-3 text-teal-200/65">
        <span className="absolute left-0 right-0 top-1/2 border-t border-teal-200/40" />
        <span className="absolute left-0 h-1/2 border-l border-teal-200/40" />
        <span className="absolute right-0 h-1/2 border-l border-teal-200/40" />
        <ArrowDown className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2" />
      </div>
      <div aria-hidden="true" className="mx-auto flex w-fit items-center justify-center gap-3 rounded-xl border border-teal-200/50 bg-[#153B58] px-5 py-3.5 text-left sm:px-8 sm:py-4">
        <Cpu className="size-6 text-teal-200" />
        <p className="font-display text-sm font-bold sm:text-lg">AI and business rules</p>
      </div>
      <div aria-hidden="true" className="relative mx-auto h-9 w-2/3 text-teal-200/65">
        <span className="absolute left-1/2 h-full border-l border-teal-200/40" />
        <span className="absolute left-0 right-0 top-1/2 border-t border-teal-200/40" />
        <span className="absolute bottom-0 left-0 h-1/2 border-l border-teal-200/40" />
        <span className="absolute bottom-0 right-0 h-1/2 border-l border-teal-200/40" />
      </div>
      <div aria-hidden="true" className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {diagramOutputs.map(({ icon: Icon, label }) => (
          <div key={label} className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-teal-200/25 bg-primary-dark px-1 py-2 text-center text-[11px] font-semibold leading-snug sm:min-h-24 sm:text-sm">
            <Icon className="size-5 text-teal-200" />
            {label}
          </div>
        ))}
      </div>
    </figure>
  );
}

export default function CustomAiSolutions() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  params.set("enquiry_source", customAiEnquirySource);
  const bookingHref = getBookCallHref(`?${params}`);
  const { label, href } = solutions.customAi;
  const showProjectMetrics = import.meta.env.VITE_PUBLISH_CUSTOM_AI_PROJECT_METRICS !== "false";

  return (
    <Layout>
      <SEO
        title="Custom AI Solutions, Agents & Software Development"
        description={heroDescription}
        keywords="custom AI solutions, custom AI agents, business automation, AI software development, workflow automation, API integrations"
        canonical={href}
        structuredData={{
          "@graph": [
            generateBreadcrumbSchema([{ name: "Home", url: "/" }, { name: label, url: href }]),
          ],
        }}
      />

      <section className="bg-primary-dark py-14 text-white md:py-20 lg:py-24">
        <div className="container-custom grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
            <p className="mb-4 text-sm font-semibold text-teal-200">{label}</p>
            <h1 className="text-balance font-display text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl">
              AI built around your business. Not the other way around.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">{heroDescription}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className={projectButton}>
                <Link to={bookingHref}>Discuss Your Project <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="hero-outline">
                <a href="#custom-ai-case-studies">Explore Our Work <ArrowDown aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
          <SystemIllustration />
        </div>
      </section>

      <section aria-labelledby="custom-ai-services-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom">
          <h2 id="custom-ai-services-heading" className={cn(headingClass, "max-w-3xl text-primary-dark")}>Practical AI solutions for real business operations.</h2>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {customAiServices.map(({ icon: Icon, title, description }) => (
              <li key={title} className="border-t border-border py-5">
                <Icon className="mb-3 size-6 text-primary-light" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-primary-dark">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
              </li>
            ))}
          </ul>
          <Link to="/services" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">
            Browse all AI services <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <WorkflowShowcase />

      <section id="custom-ai-case-studies" aria-labelledby="custom-ai-case-studies-heading" className="scroll-mt-20 bg-secondary/60 py-14 md:scroll-mt-24 md:py-20">
        <div className="container-custom">
          <h2 id="custom-ai-case-studies-heading" className={cn(headingClass, "text-primary-dark")}>Real projects. Measurable impact.</h2>
          <article className="mt-8 grid items-center gap-6 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
            <div>
              <h3 className="font-display text-xl font-bold text-primary-dark sm:text-2xl">{alignLifeCaseStudy.client}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{alignLifeCaseStudy.description}</p>
              {showProjectMetrics && (
                <dl className="mt-5 grid gap-4 border-l-2 border-accent/60 pl-3.5 sm:grid-cols-2">
                  {alignLifeCaseStudy.metrics.map(({ value, label }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <dt className="order-2 text-sm leading-snug text-muted-foreground">{label}</dt>
                      <dd className="font-display text-2xl font-extrabold leading-tight tracking-tight text-teal-800 sm:text-3xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Link to={`/case-studies/${alignLifeCaseStudy.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 font-semibold text-primary hover:underline">
                View case study <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="w-full max-w-72 lg:justify-self-end">
              <CaseStudyScreenshot screenshot={alignLifeCaseStudy.dashboards[0]} kind="dashboard" />
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="custom-ai-tools-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom">
          <h2 id="custom-ai-tools-heading" className={cn(headingClass, "max-w-3xl text-primary-dark")}>Built with the right tools for your business.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            We choose technologies around your requirements, existing systems and the way your team will run the solution.
          </p>
          <div className="mt-8 grid gap-y-6 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-6">
            {technologyGroups.map(({ title, tools }) => (
              <div key={title} className="border-t border-border pt-4">
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <ul className="mt-3 space-y-2">
                  {tools.map(([name, file]) => {
                    const wordmark = name === "ElevenLabs" || name === "GoHighLevel";
                    return (
                      <li key={name} className="flex min-h-10 w-fit items-center gap-3 text-sm font-medium text-primary-dark">
                        <img src={`/images/technology/${file}`} alt="" loading="lazy" className={cn("object-contain", wordmark ? "h-5 w-28 object-left" : "size-6")} />
                        <span className={wordmark ? "sr-only" : undefined}>{name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="custom-ai-delivery-heading" className="bg-secondary/60 py-14 md:py-20">
        <div className="container-custom">
          <h2 id="custom-ai-delivery-heading" className={cn(headingClass, "max-w-3xl text-primary-dark")}>From a business problem to a working solution.</h2>
          <ol className="mt-8 grid gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map(({ title, description }, index) => (
              <li key={title} className="border-t border-accent/45 py-4">
                <span aria-hidden="true" className="mb-3 inline-grid size-8 place-items-center rounded-full bg-accent/15 text-sm font-bold text-primary">{index + 1}</span>
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="custom-ai-why-heading" className="bg-primary-dark py-14 text-white md:py-20">
        <div className="container-custom grid gap-7 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-12">
          <div>
            <h2 id="custom-ai-why-heading" className={headingClass}>Why Axioware?</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-white/80">We agree on what to measure and build the controls your team needs to run the system day to day.</p>
          </div>
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {engineeringPractices.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3 border-t border-white/15 pt-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-teal-200" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="custom-ai-faq-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom max-w-3xl">
          <h2 id="custom-ai-faq-heading" className={cn(headingClass, "mb-5 text-primary-dark")}>Frequently asked questions</h2>
          <Accordion type="single" collapsible>
            {customAiFaqs.map(({ question, answer }) => (
              <AccordionItem key={question} value={question}>
                <AccordionTrigger className="text-left text-primary-dark">{question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section aria-labelledby="custom-ai-final-heading" className="bg-primary-dark py-14 text-center text-white md:py-20">
        <div className="container-custom max-w-3xl">
          <CheckCircle2 className="mx-auto mb-4 size-8 text-teal-200" aria-hidden="true" />
          <h2 id="custom-ai-final-heading" className={headingClass}>What would you automate if you could?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
            Tell us which processes are consuming your team&apos;s time. We&apos;ll help you identify where AI can make a meaningful difference.
          </p>
          <Button asChild size="lg" className={cn(projectButton, "mt-6")}>
            <Link to={bookingHref}>Discuss Your Project <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
