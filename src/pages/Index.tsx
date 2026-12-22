import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Headphones,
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
import SEO, { generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import IPhoneMockup from "@/components/IPhoneMockup";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBookCallHref } from "@/lib/booking";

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

const sampleCalls = [
  {
    title: "Appointment request",
    transcript: [
      ["Customer", "Hi, do you have anything available Tuesday afternoon?"],
      ["Receptionist", "Yes, I can help with that. Are you a new or existing customer?"],
      ["Customer", "I'm new."],
      ["Receptionist", "I can collect a few details and show you the next available appointment."],
    ],
  },
  {
    title: "Missed call",
    transcript: [
      ["Customer", "Sorry, I missed your call. Can I book an appointment?"],
      ["Receptionist", "Of course. What day usually works for you?"],
      ["Customer", "Thursday morning."],
      ["Receptionist", "I'll check the available time and send the booking details by text."],
    ],
  },
  {
    title: "After-hours message",
    transcript: [
      ["Customer", "I'm hoping to move my appointment."],
      ["Receptionist", "I can help start that request. What is your name and preferred new time?"],
      ["Customer", "Alex, Friday afternoon."],
      ["Receptionist", "Thank you. I will record that request and send the confirmed option next."],
    ],
  },
];

const faqs = [
  {
    question: "Is this a chatbot?",
    answer:
      "It is more than a chatbot. The receptionist takes calls, handles messages, books into your approved calendar workflow, sends reminders, follows up, and hands over to staff when a person is needed.",
  },
  {
    question: "Can it answer every call?",
    answer:
      "It can cover calls during busy periods and outside opening hours according to the call flow we configure. We confirm exactly which situations it handles and when a person should take over.",
  },
  {
    question: "Does it replace my front desk?",
    answer:
      "No. It is designed to handle routine enquiries and capture clear next steps so your team can focus on people already in front of them.",
  },
  {
    question: "Can it book directly into my calendar?",
    answer:
      "Only when your calendar or practice system supports a secure connection and your booking rules allow it. Otherwise, it collects details and creates a callback or confirmation request.",
  },
  {
    question: "How do reminders and follow-ups work?",
    answer:
      "Reminders are included in the receptionist setup. We configure approved day-before and hour-before messages, confirmation rules, and stop rules around your supported calendar.",
  },
];

export default function Index() {
  const bookingHref = useBookCallHref();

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

      <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 md:min-h-[calc(100svh-5rem)] md:py-20">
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
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
                <Link to={bookingHref}>
                  Book a free demo <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="hero-outline">
                <a href="#hear-it"><Headphones className="mr-2 h-5 w-5" />Hear a sample call</a>
              </Button>
            </div>
            <div className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/80">
              {[["Phone", Phone], ["SMS", Send], ["WhatsApp", MessageCircle], ["Instagram", Instagram]].map(([label, Icon]) => (
                <span key={label as string} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" aria-hidden="true" />{label as string}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding overflow-hidden bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">After the call</p>
            <h2 className="mb-5 font-display text-3xl font-bold md:text-5xl">
              One receptionist completes the full appointment lifecycle.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Answering is the first step. A useful receptionist keeps the conversation moving until the customer is confirmed, reminded, or brought back.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <ol className="space-y-4">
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

            <div className="mx-auto w-full max-w-sm">
              <IPhoneMockup>
                <div className="h-full bg-[#f7f7f7] px-4 pb-4 pt-14 text-left text-gray-900">
                  <div className="mb-5 border-b border-gray-200 pb-3 text-center">
                    <p className="text-xs text-gray-500">Messages</p>
                    <p className="font-semibold">Axioware Receptionist</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#007aff] px-3 py-2 text-white">
                      Your appointment is Thursday at 10:30 AM. We will remind you tomorrow and one hour before.
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3 py-2 shadow-sm">
                      Thanks — please remind me tomorrow.
                    </div>
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#007aff] px-3 py-2 text-white">
                      Reminder: your visit is tomorrow at 10:30 AM. Reply Y to confirm or C to reschedule.
                    </div>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-xs text-gray-400">
                    iMessage <Send className="ml-auto h-4 w-4 text-[#007aff]" />
                  </div>
                </div>
              </IPhoneMockup>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>Book a free demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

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

      <section id="hear-it" className="scroll-mt-24 section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Hear it</p>
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">Illustrative sample calls</h2>
            <p className="text-muted-foreground">These transcripts show expected handling patterns. They are not recordings or claims from real customers.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {sampleCalls.map((sample) => (
              <Card key={sample.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{sample.title}</CardTitle>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Illustrative transcript</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sample.transcript.map(([speaker, line]) => (
                      <p key={line} className="text-sm leading-relaxed">
                        <span className="font-semibold">{speaker}: </span>
                        <span className="text-muted-foreground">{line}</span>
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>Book a free demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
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
