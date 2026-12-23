import { lazy, Suspense, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Phone,
  PhoneMissed,
  RefreshCcw,
  BellRing,
  Send,
  UserRoundCheck,
} from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import ElisVoiceDemo from "@/components/ElisVoiceDemo";
import SEO, { generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import { HeroIntegrationStrip, PracticeIntegrationsSection } from "@/components/PracticeIntegrations";
import RevenueLossSection from "@/components/RevenueLossSection";
import FeaturedCaseStudy from "@/components/case-studies/FeaturedCaseStudy";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { alignLifeCaseStudy } from "@/data/homepageCaseStudy";
import { useBookCallHref } from "@/lib/booking";
import { elisDemoSectionId } from "@/lib/elisDemo";

// Set VITE_PUBLISH_ALIGNLIFE_CONVERSATIONS=false to withdraw the showcase from a build.
const publishAlignLifeConversations = import.meta.env.VITE_PUBLISH_ALIGNLIFE_CONVERSATIONS !== "false";
const AlignLifeConversations =
  !import.meta.env.SSR && publishAlignLifeConversations
    ? lazy(() => import("@/components/case-studies/AlignLifeConversations"))
    : null;

const lifecycle = [
  {
    icon: PhoneMissed,
    title: "Answered",
    text: "Every call and message is picked up, day or night.",
  },
  {
    icon: CalendarCheck,
    title: "Booked",
    text: "The appointment goes straight into the calendar where direct booking is supported.",
  },
  {
    icon: BellRing,
    title: "Reminded",
    text: "SMS reminders the day before and hour before cut no-shows. Cancelled slots can be offered to another customer.",
  },
  {
    icon: Send,
    title: "Followed up",
    text: "Missed-call text-back and enquiry follow-up.",
  },
  {
    icon: RefreshCcw,
    title: "Brought back",
    text: "A nudge to rebook for patients who have not returned.",
  },
];

const faqs = [
  {
    question: "Will callers know they're speaking to AI?",
    answer:
      "The receptionist uses a natural, conversational voice. It can introduce itself as an AI receptionist, with appropriate disclosure and communication tailored to your business.",
  },
  {
    question: "Can I keep my existing business phone number?",
    answer:
      "Yes, in most cases. We can configure call forwarding or integrate with your existing phone system without requiring you to change your business number.",
  },
  {
    question: "Can the AI answer calls only when my reception is unavailable?",
    answer:
      "Absolutely. You can configure it to answer after-hours calls, missed calls, overflow calls during busy periods, or all incoming calls around the clock.",
  },
  {
    question: "Does it replace my existing receptionist?",
    answer:
      "Not necessarily. It can work alongside your existing reception team, handling repetitive enquiries and appointment-related tasks while your staff focus on customers who need personal attention.",
  },
  {
    question: "Can it integrate with my existing practice management software?",
    answer:
      "We build integrations with existing practice management and booking systems. During your consultation, we'll assess compatibility with your software and determine the best integration approach.",
  },
  {
    question: "Can it book, reschedule and cancel appointments directly?",
    answer:
      "Yes, where supported by your booking system. It can check real-time availability, offer alternative times and manage appointments according to your business rules.",
  },
  {
    question: "What happens if the AI doesn't know the answer?",
    answer:
      "The AI is trained on your approved business information. When it cannot confidently handle an enquiry, it can escalate the conversation to your team rather than guessing.",
  },
  {
    question: "Can callers speak to a human if needed?",
    answer:
      "Yes. Calls can be transferred to your team based on predefined escalation rules. If nobody is available, the AI can capture the enquiry for a follow-up.",
  },
  {
    question: "Can I customise what the AI says and how it responds?",
    answer:
      "Yes. Everything from its voice, tone and greeting to its business knowledge, booking rules and escalation behaviour can be tailored to your business.",
  },
  {
    question: "How is my customer and patient information handled?",
    answer:
      "We design our solutions around secure integrations, restricted access and appropriate data-handling practices. Specific privacy, storage and compliance requirements are discussed before implementation.",
  },
  {
    question: "How long does it take to get started?",
    answer:
      "Most standard implementations can be completed within a few weeks. The exact timeline depends on your requirements, existing software and integration complexity.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Pricing depends on your requirements, call volume, communication channels and software integrations. We'll provide a tailored quote after understanding your business.",
  },
  {
    question: "What happens if I need support or want to make changes?",
    answer:
      "We offer ongoing support, monitoring and improvements based on your agreed service plan. Your receptionist can evolve as your business requirements change.",
  },
];

export default function Index() {
  const bookingHref = useBookCallHref();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hero?.parentElement || motionPreference.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) {
      return;
    }

    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.matches(":focus-within")) continue;

        const animation = target.animate(
          [{ opacity: 0.2, transform: "translateY(20px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        animations.add(animation);
        const forget = () => animations.delete(animation);
        void animation.finished.then(forget, forget);
      }
    }, { rootMargin: "0px 0px -28px 0px" });

    for (const container of hero.parentElement.querySelectorAll(":scope > section > .container-custom")) {
      if (container.parentElement === hero) continue;
      const groups = container.querySelectorAll("[data-home-reveal]");
      if (groups.length) groups.forEach((group) => observer.observe(group));
      else observer.observe(container);
    }

    const stop = () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    motionPreference.addEventListener("change", stop);
    return () => {
      motionPreference.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <Layout>
      <SEO
        title="AI Receptionist for Appointment-Based Businesses | Axioware"
        description="The AI receptionist handles calls and messages 24/7, helps book appointments, and sends reminders and follow-ups that fill your schedule."
        keywords="ai receptionist, ai phone receptionist, ai answering service, ai phone answering service, ai call answering service, ai voice agent, ai phone agent, ai appointment setter, ai voicemail, ai calling agent, ai call agent, ai phone caller"
        canonical="/"
        structuredData={{
          "@graph": [
            generateBreadcrumbSchema([{ name: "Home", url: "/" }]),
            generateFAQSchema(faqs),
            { "@type": "Organization", name: "Axioware", url: "https://axioware.tech" },
          ],
        }}
      />

      <section ref={heroRef} className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 md:min-h-[calc(100svh-5rem)] md:py-20">
        <AnimatedHeroBackground />
        <div className="container-custom relative z-10 text-center">
          <div className="mx-auto max-w-5xl">
            <span className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white">
              AI receptionist
            </span>
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
              The AI receptionist that answers every call and books the appointment.
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">
              This AI phone receptionist acts as an AI answering service for calls and messages 24/7, with an AI appointment setter flow, reminders, and follow-ups that fill your schedule.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
              <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
                <Link to={bookingHref}>
                  Book a free demo <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="hero-outline">
                <a href={`#${elisDemoSectionId}`}><Phone className="mr-2 h-5 w-5" aria-hidden="true" />Talk to Elis</a>
              </Button>
            </div>
            <div className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/80">
              {[["Phone", Phone], ["SMS", Send], ["WhatsApp", MessageCircle], ["Instagram", Instagram]].map(([label, Icon]) => (
                <span key={label as string} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" aria-hidden="true" />{label as string}
                </span>
              ))}
            </div>
            <HeroIntegrationStrip />
          </div>
        </div>
      </section>

      <RevenueLossSection bookingHref={bookingHref} />

      <ElisVoiceDemo bookingHref={bookingHref} />

      <section aria-labelledby="appointment-lifecycle-heading" className="section-padding overflow-hidden bg-background">
        <div className="container-custom">
          <div data-home-reveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">After the call</p>
            <h2 id="appointment-lifecycle-heading" className="mb-5 font-display text-3xl font-bold md:text-5xl">
              One receptionist completes the full appointment lifecycle.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Answering is the first step. A useful receptionist keeps the conversation moving until the customer is confirmed, reminded, or brought back.
            </p>
          </div>

          <div className={publishAlignLifeConversations ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]" : "mx-auto max-w-3xl"}>
            <ol data-home-reveal className="space-y-4">
              {lifecycle.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className="grid grid-cols-[56px_1fr] items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-card p-5">
                    <div className="mb-1 flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">0{index + 1}</span>
                      <h3 className="font-display text-xl font-bold">{title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {AlignLifeConversations && (
              <Suspense fallback={null}>
                <AlignLifeConversations />
              </Suspense>
            )}
          </div>

          <div data-home-reveal className="mt-10 text-center">
            <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>Book a free demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <FeaturedCaseStudy study={alignLifeCaseStudy} bookingHref={bookingHref} />

      <PracticeIntegrationsSection bookingHref={bookingHref} />

      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Who it is for</p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Start with the business you run.</h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <Card className="flex h-full flex-col">
              <CardHeader><CardTitle className="text-xl">Chiropractors</CardTitle></CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Answer new-patient calls, help book visits, send reminders, and follow up with missed appointments.
                </p>
                <Button asChild className="border border-border" variant="outline">
                  <Link to="/ai-receptionist-for-chiropractors">Explore the Chiropractors page <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex h-full flex-col">
              <CardHeader><CardTitle className="text-xl">Other appointment-based businesses</CardTitle></CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Tell us how you take calls, messages, and bookings. We will confirm whether a pilot is a fit.
                </p>
                <Button asChild className="border border-border" variant="outline">
                  <Link to={`${bookingHref}?industry=Other`}>Discuss my business <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">How it works</p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">From your first call to a tested receptionist</h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              ["Learn your business", "We map your calls, messages, appointment rules, hours, and handoffs."],
              ["Build and test", "We configure the receptionist and test real scenarios with your team."],
              ["Launch and improve", "We go live with agreed rules, review outcomes, and improve the flow."],
            ].map(([title, text], index) => (
              <Card key={title}>
                <CardHeader>
                  <p className="text-sm font-bold text-accent">0{index + 1}</p>
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl rounded-3xl border border-accent/20 bg-accent/5 p-7 text-center md:p-10">
            <CheckCircle2 className="mx-auto mb-5 h-9 w-9 text-accent" aria-hidden="true" />
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Pilot offer</p>
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">Run a pilot with us and see the results first.</h2>
            <p className="mx-auto mb-7 max-w-2xl leading-relaxed text-muted-foreground">
              We review a real call and booking flow, agree a measurable pilot, and test the receptionist before making any larger commitment.
            </p>
            <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>Book a free demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30">
        <div className="container-custom max-w-3xl">
          <h2 className="mb-8 text-center font-display text-3xl font-bold md:text-4xl">Common questions</h2>
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="section-padding bg-primary text-center text-white">
        <div className="container-custom max-w-3xl">
          <UserRoundCheck className="mx-auto mb-5 h-9 w-9 text-primary-light" aria-hidden="true" />
          <h2 className="mb-5 font-display text-3xl font-bold md:text-4xl">Ready to stop missing calls?</h2>
          <p className="mb-7 text-primary-foreground/80">Choose a time to discuss your call flow and appointment process.</p>
          <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
            <Link to={bookingHref}>Book a free demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <p className="mt-5 text-sm text-primary-foreground/75">
            Or call <a className="font-semibold underline underline-offset-4" href="tel:+923258988683">+92 325 8988683</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
