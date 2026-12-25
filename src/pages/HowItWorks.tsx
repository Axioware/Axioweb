import { Link } from "@/components/SiteLink";
import { ArrowRight, CalendarCheck, Check, Headset, Phone, Settings, RefreshCcw, Send, BellRing } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBookCallHref } from "@/lib/booking";

const steps = [
  { icon: Phone, title: "Learn your business", text: "We map how calls arrive, why customers call, and what a successful appointment looks like." },
  { icon: Settings, title: "Build and test", text: "We configure approved answers, booking rules, reminders, and handoffs, then test real scenarios with your team." },
  { icon: Headset, title: "Launch and improve", text: "We launch agreed call flows and review outcomes so we can improve the process." },
];

const lifecycle = [
  { icon: Phone, title: "Answered", text: "Every call and message is picked up, day or night." },
  { icon: CalendarCheck, title: "Booked", text: "Appointments go into the supported calendar." },
  { icon: BellRing, title: "Reminded", text: "Day-before and hour-before SMS reminders reduce no-shows." },
  { icon: Send, title: "Followed up", text: "Missed calls and enquiries receive the next step." },
  { icon: RefreshCcw, title: "Brought back", text: "A rebooking nudge brings past customers back." },
];

export default function HowItWorks() {
  const bookingHref = useBookCallHref();

  return (
    <Layout>
      <SEO
        title="How It Works | Axioware"
        description="Learn how Axioware maps, builds, tests, launches, and improves an AI receptionist for your appointment-based business."
        keywords="ai receptionist, ai phone receptionist, ai answering service, ai call answering service, ai voice agent, ai phone agent, ai appointment setter"
        canonical="/how-it-works"
      />
      <section className="relative flex min-h-[440px] items-center overflow-hidden py-16">
        <AnimatedHeroBackground />
        <div className="container-custom relative z-10 text-center text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-primary-light">How it works</p>
          <h1 className="mx-auto mb-5 max-w-4xl font-display text-4xl font-bold md:text-5xl">Learn, build, test, launch, improve.</h1>
          <p className="mx-auto mb-8 max-w-3xl leading-relaxed text-white/85">
            We start with your real call and booking process, configuring an AI voice agent or AI call agent around your team, then test every important path before launch.
          </p>
          <Button asChild size="xl" className="bg-[#FFB703] text-[#102A43] hover:bg-[#E6A500]">
            <Link to={bookingHref}>Start with a consultation <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>
      <section className="section-padding bg-background">
        <div className="container-custom">
          <ol className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                      <span className="text-sm font-bold text-accent">0{index + 1}</span>
                    </div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                  </CardHeader>
                  <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">The receptionist lifecycle</p>
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">One journey from call to rebooking</h2>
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
                  <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-padding bg-secondary/30">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="mb-4 font-display text-3xl font-bold">What your team provides</h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            Your business hours and time zone, common questions, appointment rules, calendar access, phone routing, approved handoffs, and a point of contact for testing.
          </p>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
            We confirm integrations and deliverable scope before launch. The consultation is a fit check, with no obligation.
          </p>
          <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90">
            <Link to={bookingHref}>Book a consultation</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
