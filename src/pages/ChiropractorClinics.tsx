import { useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, BellRing, CalendarCheck, Headphones, MessageCircle, Phone, RefreshCcw, UserRoundCheck, Users } from "lucide-react";
import Layout from "@/components/Layout";
import ElisVoiceDemo from "@/components/ElisVoiceDemo";
import FeaturedCaseStudy from "@/components/case-studies/FeaturedCaseStudy";
import MissedVisitTranscript from "@/components/case-studies/MissedVisitTranscript";
import { HeroIntegrationStrip, PracticeIntegrationsSection } from "@/components/PracticeIntegrations";
import RevenueLossSection from "@/components/RevenueLossSection";
import SEO, { generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { alignLifeCaseStudy } from "@/data/homepageCaseStudy";
import { readAnalyticsConsent, trackAnalyticsEvent } from "@/lib/analytics";
import { useBookCallHref } from "@/lib/booking";
import { elisDemoSectionId } from "@/lib/elisDemo";

const pagePath = "/ai-receptionist-for-chiropractors";
const demoButton = "bg-[#FFB703] font-semibold text-[#102A43] hover:bg-[#E6A500]";
const publishAlignLifeConversations = import.meta.env.VITE_PUBLISH_ALIGNLIFE_CONVERSATIONS !== "false";

const capabilities = [
  { icon: Phone, title: "24/7 call answering", text: "Handle enquiries during and outside opening hours." },
  { icon: CalendarCheck, title: "Appointment management", text: "Book, reschedule and cancel visits where your calendar supports it." },
  { icon: UserRoundCheck, title: "Patient identification", text: "Distinguish new and existing patients where supported." },
  { icon: BellRing, title: "Appointment reminders", text: "Send reminders and manage confirmations." },
  { icon: RefreshCcw, title: "Missed appointment recovery", text: "Follow up with patients who miss a visit." },
  { icon: Users, title: "Patient reactivation", text: "Reach out to inactive patients using approved communications." },
  { icon: MessageCircle, title: "Multichannel communication", text: "Handle calls, SMS and other supported channels." },
  { icon: Headphones, title: "Human handover", text: "Escalate enquiries that require staff attention." },
];

const frontDesk = [
  { title: "Keep your practice number", text: "Use your existing number where supported, with call forwarding or a connection to your phone system." },
  { title: "Choose when Elis answers", text: "Start after hours, cover overflow on busy days, or extend coverage as your practice needs it." },
  { title: "Set your own rules", text: "Approve the receptionist’s responses, booking rules and practice policies before launch." },
  { title: "Hand over to a person", text: "Transfer or flag enquiries for reception. Refer clinical questions to a qualified healthcare professional." },
];

const steps = [
  { title: "Understand your practice", text: "Review your software, scheduling rules, call volumes and reception workflows." },
  { title: "Build and customise", text: "Configure the receptionist around your practice." },
  { title: "Test together", text: "Validate booking scenarios, integrations and escalation rules." },
  { title: "Launch and improve", text: "Monitor performance and refine the system." },
];

const faqs = [
  { question: "Can I keep my existing phone number?", answer: "Yes, in most cases. We can configure call forwarding or integrate with your existing phone system without requiring you to change your practice number." },
  { question: "Can the AI handle only after-hours and overflow calls?", answer: "Yes. You can set it to handle calls outside opening hours, calls that go unanswered, or overflow when reception is busy." },
  { question: "Does it replace my receptionist?", answer: "It can work alongside reception, handling routine enquiries and appointment tasks while staff focus on patients who need personal attention." },
  { question: "Can it integrate with my practice management software?", answer: "We support Zurili, Cliniko, PracticeHub, Nookal and Zanda. During your consultation, we’ll check the actions your setup supports and assess custom options for other systems." },
  { question: "Can it distinguish between new and existing patients?", answer: "Where patient lookup is supported, the receptionist can check whether there’s an existing record and follow the appropriate booking workflow." },
  { question: "Can patients book appointments with specific chiropractors?", answer: "Yes, where your booking system provides practitioner availability. We configure which practitioners can be booked for each appointment type." },
  { question: "Can it handle different appointment types and durations?", answer: "Yes, where supported. We configure your rules for initial consultations, adjustments and other visits, including how long each appointment takes." },
  { question: "Can it manage missed appointments and reminders?", answer: "It can send approved reminders and follow up after a missed visit. The timing and rebooking rules are agreed with your practice." },
  { question: "Can it handle multiple practice locations?", answer: "Yes, when your setup supports separate locations and calendars. We check how calls are routed and how bookings are assigned to each location." },
  { question: "What happens when a patient asks a clinical question?", answer: "The receptionist refers clinical questions to a qualified healthcare professional. We agree with your team how those enquiries should be transferred or flagged for follow-up." },
  { question: "How is patient information handled?", answer: "We design around restricted access and appropriate data-handling practices. We discuss your privacy, storage, access and compliance requirements before implementation." },
  { question: "How long does implementation take?", answer: "Most standard implementations can be completed within a few weeks. Timing depends on your requirements, existing software and integration complexity." },
  { question: "How much does it cost?", answer: "Pricing depends on call volume, communication channels, and the integrations and workflows you need. We provide a tailored quote after reviewing your practice." },
  { question: "Can I start with a pilot?", answer: "Yes. A focused pilot can begin with after-hours calls. You can review the results with us before deciding whether to expand coverage." },
];

function trackEngagement(event: string) {
  if (readAnalyticsConsent()?.analytics) trackAnalyticsEvent(event, { page_path: pagePath });
}

export default function ChiropractorClinics() {
  const bookingHref = useBookCallHref();
  const { search } = useLocation();
  const calculatorTracked = useRef(false);
  const caseStudyHref = `/case-studies/${alignLifeCaseStudy.slug}${search}`;

  function trackCalculator() {
    if (calculatorTracked.current || !readAnalyticsConsent()?.analytics) return;
    calculatorTracked.current = true;
    trackEngagement("chiropractic_calculator_used");
  }

  return (
    <Layout>
      <SEO
        title="AI Receptionist for Chiropractors | Axioware"
        description="Answer patient calls after hours, manage chiropractic appointments and follow up by SMS with Axioware’s AI receptionist. See the live demo and check practice software compatibility."
        canonical={pagePath}
        structuredData={{
          "@graph": [
            generateBreadcrumbSchema([{ name: "Home", url: "/" }, { name: "AI Receptionist for Chiropractors", url: pagePath }]),
            generateFAQSchema(faqs),
          ],
        }}
      />
      <section className="bg-primary-dark pb-8 pt-12 text-white md:pb-10 md:pt-20">
        <div className="container-custom">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 text-sm font-semibold text-teal-200">AI receptionist for chiropractors</p>
            <h1 className="text-balance font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl xl:text-6xl">
              <span className="xl:block">More booked appointments.</span>{" "}
              <span className="xl:block">Less pressure on your front desk.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[39rem] text-pretty text-base leading-relaxed text-white/85 md:text-lg">
              Answer patient calls around the clock, manage appointments and follow up with patients, directly through your existing practice software.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className={demoButton}>
                <Link to={bookingHref}>Book a Free Demo <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="hero-outline">
                <a href={`#${elisDemoSectionId}`} onClick={() => trackEngagement("chiropractic_talk_to_elis_click")}>
                  <Phone aria-hidden="true" /> Talk to Elis
                </a>
              </Button>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl items-center justify-items-center gap-6 border-t border-white/15 pt-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
            <a href="#alignlife-evidence" className="group rounded-lg text-center text-sm text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <span className="mb-2 block font-bold text-teal-200 group-hover:underline group-hover:underline-offset-4">{alignLifeCaseStudy.client}</span>
              <span className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                {alignLifeCaseStudy.metrics.map(({ value, label }) => (
                  <span key={label}><strong className="font-bold text-white">{value}</strong> {label}</span>
                ))}
              </span>
            </a>
            <HeroIntegrationStrip className="mt-0 w-full border-t-0 pt-0 text-center md:mt-0 md:max-w-sm md:grid-cols-1 md:gap-y-2.5 md:pt-0 md:text-center [&_#hero-integration-caption]:mx-auto [&_#hero-integration-caption]:justify-center" />
          </div>
        </div>
      </section>

      <RevenueLossSection bookingHref={bookingHref} chiropractic onInteraction={trackCalculator} />

      <div id="call-answering" className="scroll-mt-20">
        <ElisVoiceDemo bookingHref={bookingHref} chiropractic />
      </div>

      <section id="features" aria-labelledby="chiropractic-capabilities" className="scroll-mt-20 bg-secondary/45 py-14 md:py-20">
        <div className="container-custom">
          <h2 id="chiropractic-capabilities" className="font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
            More than answering calls.
          </h2>
          <ul className="mt-7 grid grid-cols-1 gap-x-7 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-border py-4">
                <Icon className="mb-2.5 size-5 text-primary-light" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="alignlife-evidence" className="scroll-mt-20">
        <FeaturedCaseStudy
          study={alignLifeCaseStudy}
          bookingHref={bookingHref}
          caseStudyHref={caseStudyHref}
          context="This implementation shows what patient SMS and appointment follow-up can look like in a chiropractic practice."
        >
          {publishAlignLifeConversations && <MissedVisitTranscript />}
        </FeaturedCaseStudy>
      </div>

      <PracticeIntegrationsSection bookingHref={bookingHref} chiropractic />

      <section aria-labelledby="front-desk-heading" className="bg-white py-14 md:py-20">
        <div className="container-custom">
          <div className="rounded-3xl border border-border bg-secondary/25 p-5 sm:p-8 lg:p-10">
            <h2 id="front-desk-heading" className="max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
              Support your reception team, not replace it.
            </h2>
            <dl className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {frontDesk.map(({ title, text }) => (
                <div key={title} className="border-l-2 border-accent/35 pl-3.5">
                  <dt className="font-display font-bold text-primary-dark">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="implementation-heading" className="scroll-mt-20 bg-background py-14 md:py-20">
        <div className="container-custom">
          <h2 id="implementation-heading" className="font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
            How it works
          </h2>
          <ol className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="border-t border-border pt-4">
                <span className="mb-2 inline-grid size-8 place-items-center rounded-full bg-secondary text-sm font-bold text-primary">{index + 1}</span>
                <h3 className="font-display text-lg font-bold text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="pilot-heading" className="bg-secondary py-12 md:py-16">
        <div className="container-custom flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-2xl">
            <h2 id="pilot-heading" className="text-balance font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
              Start with after-hours calls. Expand when you&apos;re ready.
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Start with a focused pilot. Review how calls, appointment requests and handovers are handled with your team before adding more workflows.
            </p>
          </div>
          <Button asChild size="lg" className={demoButton}>
            <Link to={bookingHref}>Book a Free Demo <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section id="faq" aria-labelledby="chiropractic-faq-heading" className="scroll-mt-20 bg-white py-14 md:py-20">
        <div className="container-custom max-w-3xl">
          <h2 id="chiropractic-faq-heading" className="mb-5 font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
            Questions from chiropractic practices
          </h2>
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

      <section aria-labelledby="chiropractic-final-cta" className="bg-primary-dark py-14 text-center text-white md:py-20">
        <div className="container-custom max-w-3xl">
          <h2 id="chiropractic-final-cta" className="text-balance font-display text-3xl font-bold tracking-tight md:text-5xl">
            Your next patient could be calling after you close.
          </h2>
          <p className="mt-4 text-lg text-white/80">See how an AI receptionist could work for your chiropractic practice.</p>
          <Button asChild size="lg" className={`mt-6 ${demoButton}`}>
            <Link to={bookingHref}>Book a Free Demo <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
