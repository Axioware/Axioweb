import { ArrowDown, ArrowRight, CalendarCheck, ChevronRight, Instagram, MessageCircle, MessageSquare, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import RevenueLossSection from "@/components/RevenueLossSection";
import SEO, { generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { industrySolutions } from "@/data/industrySolutions";
import { demoLabel, solutions } from "@/data/navigation";
import { useBookCallHref } from "@/lib/booking";
import { cn } from "@/lib/utils";

type Industry = keyof typeof industrySolutions;
const demoButton = "h-auto min-h-12 whitespace-normal rounded-xl bg-[#FFB703] text-center font-semibold text-[#102A43] hover:bg-[#E6A500]";
const sectionHeading = "text-balance font-display text-3xl font-bold tracking-tight md:text-4xl";
const setupSteps = [
  { title: "Review your setup", description: "Tell us your software, call or message volume and the requests your team handles most often." },
  { title: "Set the rules", description: "Agree on what Elis can book, what it can say and which enquiries go to your team." },
  { title: "Test real scenarios", description: "Walk through routine bookings, changes and handovers before turning on coverage." },
  { title: "Launch and refine", description: "Review conversations with your team and adjust coverage as needed." },
];

const spaChannels = [
  { name: "Phone", icon: Phone },
  { name: "Instagram", icon: Instagram },
  { name: "WhatsApp", icon: MessageCircle },
  { name: "SMS", icon: MessageSquare },
];

const sampleMessages = [
  { sender: "Client", text: "Hi! Do you have any skin consultation appointments on Saturday?" },
  { sender: "Elis", text: "Yes, there’s a 30-minute consultation available at 11:30 am. Would that suit you?" },
  { sender: "Client", text: "That works. Could you book it for me?" },
  { sender: "Elis", text: "You’re booked for Saturday at 11:30 am. I’ve sent your confirmation by SMS." },
];

function SpaConversation() {
  return (
    <section aria-labelledby="spa-channels-heading" className="bg-primary-dark py-14 text-white md:py-20">
      <div className="container-custom grid min-w-0 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="max-w-md">
          <h2 id="spa-channels-heading" className={sectionHeading}>Meet your clients wherever they reach out.</h2>
          <p className="mt-4 leading-relaxed text-white/80">
            Answer the first question, find a suitable time and confirm the appointment through your connected channels.
          </p>
          <ul aria-label="Communication channels" className="mt-7 grid grid-cols-2 gap-3">
            {spaChannels.map(({ name, icon: Icon }) => (
              <li key={name} className="flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-sm font-medium">
                <Icon className="size-4 shrink-0 text-teal-200" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <figure className="min-w-0 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-6">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/15 pb-4">
            <span className="font-display text-lg font-bold">Booking from an Instagram enquiry</span>
            <span className="text-sm font-medium text-teal-200">Illustrative demonstration</span>
          </figcaption>
          <ol aria-label="Illustrative booking conversation" className="mt-4 space-y-3">
            {sampleMessages.map(({ sender, text }) => (
              <li key={text} className={cn("flex", sender === "Elis" && "justify-end")}>
                <div className={cn(
                  "max-w-[94%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[85%]",
                  sender === "Elis" ? "rounded-br-sm bg-teal-100 text-primary-dark" : "rounded-bl-sm bg-white/10",
                )}>
                  <p className="mb-0.5 text-xs font-semibold">{sender}</p>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-center gap-2 border-t border-white/15 pt-4 text-sm font-semibold text-teal-200">
            <CalendarCheck className="size-4 shrink-0" aria-hidden="true" />
            Consultation confirmed
          </p>
        </figure>
      </div>
    </section>
  );
}

export default function IndustrySolutionPage({ industry }: { industry: Industry }) {
  const { hero, calculator, capabilities, capabilityHeading, scope, integrations, support, faqHeading, faqs, final } = industrySolutions[industry];
  const { href, label } = solutions[industry];
  const bookingHref = useBookCallHref();

  return (
    <Layout>
      <SEO
        title={label}
        description={hero.description}
        canonical={href}
        structuredData={{
          "@graph": [
            generateBreadcrumbSchema([{ name: "Home", url: "/" }, { name: label, url: href }]),
            generateFAQSchema(faqs),
          ],
        }}
      />

      <section className="flex min-h-[calc(100svh-4rem)] items-center bg-primary-dark py-14 text-center text-white md:min-h-[calc(100svh-5rem)] md:py-20">
        <div className="container-custom">
          <p className="mb-4 text-sm font-semibold text-teal-200">{label}</p>
          <h1 className="mx-auto max-w-5xl text-balance font-display text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl">
            {hero.heading}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/85 md:text-lg">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className={demoButton}>
              <Link to={bookingHref}>{demoLabel} <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="hero-outline">
              <a href="#software-compatibility">Explore compatibility <ArrowDown aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>

      <RevenueLossSection bookingHref={bookingHref} copy={calculator} />

      <section aria-labelledby="industry-capabilities-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom">
          <h2 id="industry-capabilities-heading" className={cn(sectionHeading, "text-primary-dark")}>{capabilityHeading}</h2>
          <ul className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <li key={title} className="border-t border-border py-5">
                <Icon className="mb-2.5 size-5 text-primary-light" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-primary-dark sm:px-5">{scope}</p>
        </div>
      </section>

      {industry === "spas" && <SpaConversation />}

      <section id="software-compatibility" aria-labelledby="industry-integrations-heading" className="scroll-mt-16 bg-secondary/60 py-14 md:scroll-mt-20 md:py-20">
        <div className="container-custom grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
          <div>
            <h2 id="industry-integrations-heading" className={cn(sectionHeading, "text-primary-dark")}>{integrations.heading}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{integrations.description}</p>
            <Button asChild size="lg" className={cn(demoButton, "mt-6")}>
              <Link to={bookingHref}>Check Compatibility <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div>
            <ul aria-label="Supported integrations" className="grid gap-3 sm:grid-cols-2">
              {integrations.platforms.map(({ name, detail, source }) => (
                <li key={name} className="flex flex-col items-start rounded-xl border border-border bg-card p-4">
                  <h3 className="font-display text-lg font-bold text-primary-dark">{name}</h3>
                  <p className="mb-2 mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  <a href={source} target="_blank" rel="noreferrer" aria-label={`Vendor documentation for ${name} (opens in a new tab)`} className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline">
                    Vendor documentation <ChevronRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="industry-front-desk-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h2 id="industry-front-desk-heading" className={cn(sectionHeading, "text-primary-dark")}>{support.heading}</h2>
            <dl className="mt-7 grid gap-5 sm:grid-cols-2">
              {support.points.map(({ title, description }) => (
                <div key={title} className="border-l-2 border-accent/40 pl-3.5">
                  <dt className="font-display font-bold text-primary-dark">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={support.image.src}
            alt={support.image.alt}
            width={960}
            height={640}
            loading="lazy"
            decoding="async"
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="industry-setup-heading" className="bg-secondary/60 py-14 md:py-20">
        <div className="container-custom">
          <h2 id="industry-setup-heading" className={cn(sectionHeading, "text-primary-dark")}>How it works</h2>
          <ol className="mt-7 grid gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {setupSteps.map(({ title, description }, index) => (
              <li key={title} className="border-t border-border py-4">
                <span aria-hidden="true" className="mb-2 inline-grid size-8 place-items-center rounded-full bg-accent/15 text-sm font-bold text-primary">{index + 1}</span>
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="industry-faq-heading" className="bg-background py-14 md:py-20">
        <div className="container-custom max-w-3xl">
          <h2 id="industry-faq-heading" className={cn(sectionHeading, "mb-5 text-primary-dark")}>{faqHeading}</h2>
          <Accordion type="single" collapsible>
            {faqs.map(({ question, answer }) => (
              <AccordionItem key={question} value={question}>
                <AccordionTrigger className="text-left text-primary-dark">{question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section aria-labelledby="industry-final-heading" className="bg-primary-dark py-14 text-center text-white md:py-20">
        <div className="container-custom max-w-3xl">
          <h2 id="industry-final-heading" className={cn(sectionHeading, "md:text-5xl")}>{final.heading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{final.description}</p>
          <Button asChild size="lg" className={cn(demoButton, "mt-6")}>
            <Link to={bookingHref}>{demoLabel} <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
