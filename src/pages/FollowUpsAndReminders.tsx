import { Link } from "react-router-dom";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  RefreshCcw,
  Send,
  PhoneMissed,
  Settings2,
  TestTube2,
  Rocket,
} from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import SEO, { generateFAQSchema } from "@/components/SEO";
import IPhoneMockup from "@/components/IPhoneMockup";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBookCallHref } from "@/lib/booking";

const lifecycle = [
  { icon: PhoneMissed, title: "Answered", text: "Every call and message is picked up, day or night." },
  { icon: CalendarCheck, title: "Booked", text: "The appointment goes into the calendar where direct booking is supported." },
  { icon: BellRing, title: "Reminded", text: "SMS reminders arrive the day before and hour before, and cancelled slots can be offered to someone else." },
  { icon: Send, title: "Followed up", text: "Missed calls get a text back and enquiries receive a follow-up." },
  { icon: RefreshCcw, title: "Brought back", text: "Customers who have not returned get a rebooking nudge." },
];

const faqs = [
  {
    question: "Are reminders included with the receptionist?",
    answer: "Yes. Reminders are part of the receptionist setup. We confirm your calendar workflow and configure approved day-before and hour-before messages.",
  },
  {
    question: "Which reminder channels are available?",
    answer: "The demonstrated reminder channel today is SMS. Channel availability depends on the setup, permissions, and customer preferences we confirm before launch.",
  },
  {
    question: "Can it reduce no-shows?",
    answer: "Timed SMS reminders and confirmation requests can help customers remember or reschedule. We do not promise a specific reduction because results depend on your schedule and callers.",
  },
  {
    question: "Can a cancelled appointment be offered to someone else?",
    answer: "Waitlist or cancelled-slot handling can be configured where your calendar and team workflow support it. We confirm the exact rules before it goes live.",
  },
  {
    question: "Are missed-call and rebooking follow-ups live?",
    answer: "Missed-call text-back and rebooking journeys can be included in a configured pilot. We confirm the exact scope before launch.",
  },
];

export default function FollowUpsAndReminders() {
  const bookingHref = useBookCallHref();

  return (
    <Layout>
      <SEO
        title="Follow-Ups and Reminders | Axioware"
        description="Reduce no-shows and recover missed enquiries with appointment reminders and the receptionist lifecycle."
        keywords="ai receptionist, ai phone receptionist, ai answering service, ai voicemail, ai appointment setter, ai calling agent"
        canonical="/follow-ups-and-reminders"
        structuredData={generateFAQSchema(faqs)}
      />

      <section className="relative flex min-h-[440px] items-center overflow-hidden py-16">
        <AnimatedHeroBackground />
        <div className="container-custom relative z-10 text-center text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-primary-light">
            The second half of the receptionist
          </p>
          <h1 className="mx-auto mb-5 max-w-4xl font-display text-4xl font-bold md:text-5xl">
            Fewer no-shows. More recovered enquiries.
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/85">
            This AI phone agent handles timely appointment reminders, SMS follow-ups, and AI voicemail or missed-call recovery to give every enquiry a clear next step.
          </p>
          <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
            <Link to={bookingHref}>Book a Free Demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">The five-step lifecycle</p>
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">One receptionist keeps the appointment moving</h2>
            <p className="leading-relaxed text-muted-foreground">
              Answering, booking, reminding, and following up are parts of the same customer journey.
            </p>
          </div>
          <ol className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-5">
            {lifecycle.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                      <span className="text-xs font-bold text-accent">0{index + 1}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding overflow-hidden bg-secondary/30">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Reminder texts</p>
            <h2 className="mb-5 font-display text-3xl font-bold md:text-4xl">
              Clear messages before the appointment
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Customers receive a day-before reminder and an hour-before reminder, with a simple way to confirm or reschedule.
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><BellRing className="h-5 w-5 shrink-0 text-accent" />Approved wording and timing</li>
              <li className="flex gap-3"><CalendarCheck className="h-5 w-5 shrink-0 text-accent" />Confirmation and rescheduling rules</li>
              <li className="flex gap-3"><Send className="h-5 w-5 shrink-0 text-accent" />SMS delivery in the configured pilot</li>
            </ul>
          </div>
          <div className="mx-auto">
            <IPhoneMockup>
              <div className="h-full bg-[#f7f7f7] px-4 pb-4 pt-14 text-left text-gray-900">
                <div className="mb-5 border-b border-gray-200 pb-3 text-center">
                  <p className="text-xs text-gray-500">Messages</p>
                  <p className="font-semibold">Axioware Receptionist</p>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#007aff] px-3 py-2 text-white">
                    Reminder: you have an appointment tomorrow at 10:30 AM. Reply Y to confirm or C to reschedule.
                  </div>
                  <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3 py-2 shadow-sm">
                    Y
                  </div>
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#007aff] px-3 py-2 text-white">
                    Confirmed. Your appointment is tomorrow at 10:30 AM.
                  </div>
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#007aff] px-3 py-2 text-white">
                    Final reminder: your appointment is in one hour.
                  </div>
                </div>
              </div>
            </IPhoneMockup>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">How it works</p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Three steps to a tested reminder flow</h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              [Settings2, "Learn your process", "We map your calendar, reminder timing, customer preferences, and handoffs."],
              [TestTube2, "Build and test", "We configure approved text and test reminders, confirmations, and rescheduling."],
              [Rocket, "Launch and improve", "We agree the pilot, go live, review outcomes, and adjust the flow."],
            ].map(([Icon, title, text], index) => {
              const StepIcon = Icon as typeof Settings2;
              return (
                <Card key={title as string}>
                  <CardHeader>
                    <p className="text-sm font-bold text-accent">0{index + 1}</p>
                    <StepIcon className="h-6 w-6 text-accent" aria-hidden="true" />
                    <CardTitle className="text-xl">{title as string}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text as string}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30">
        <div className="container-custom max-w-3xl">
          <h2 className="mb-8 text-center font-display text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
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
          <h2 className="mb-5 font-display text-3xl font-bold md:text-4xl">Keep every appointment from slipping away</h2>
          <p className="mb-7 text-primary-foreground/80">
            Book a free demo to review your reminder flow and the rest of the receptionist journey.
          </p>
          <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
            <Link to={bookingHref}>Book a Free Demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm">
            <Link to="/" className="font-medium text-primary-foreground underline underline-offset-4">AI Receptionist</Link>
            <Link to="/ai-receptionist-for-chiropractors" className="font-medium text-primary-foreground underline underline-offset-4">Chiropractors</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
