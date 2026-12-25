import { ArrowRight } from "lucide-react";
import { Link } from "@/components/SiteLink";
import Layout from "@/components/Layout";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import TeamProfile from "@/components/about/TeamProfile";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { aboutProjectSteps, companyMetrics, industries, teamMembers, workingPrinciples } from "@/data/aboutCompany";
import { alignLifeCaseStudy } from "@/data/homepageCaseStudy";
import { useBookCallHref } from "@/lib/booking";

const description = "Axioware is an AI solutions and software development company focused on helping businesses reduce repetitive work, improve customer experiences and build more efficient operations.";
const headingClass = "text-balance font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl";
const bookingButton = "h-auto min-h-12 whitespace-normal rounded-xl bg-[#FFB703] text-center font-semibold text-[#102A43] hover:bg-[#E6A500]";
const consultationLabel = "Book a Free Consultation";

export default function About() {
  const bookingHref = useBookCallHref();

  return (
    <Layout>
      <SEO
        title="About Axioware | AI Solutions Architecture & Software Development"
        titleIsComplete
        description={description}
        keywords="Axioware, AI solutions architecture, AI software development, business automation"
        canonical="/about"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ])}
      />

      <section className="bg-primary-dark py-12 text-center text-white md:py-16">
        <div className="container-custom">
          <h1 className="mx-auto max-w-3xl text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
            We build AI that works in the real world.
          </h1>
          <p className="mx-auto mt-4 max-w-[42rem] text-pretty leading-relaxed text-white/85 md:text-lg">{description}</p>
          <Button asChild size="lg" className={`mt-6 ${bookingButton}`}>
            <Link to={bookingHref}>{consultationLabel} <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="about-philosophy-heading" className="bg-background py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <h2 id="about-philosophy-heading" className={`${headingClass} max-w-2xl`}>Technology should solve problems, not create new ones.</h2>
          <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {workingPrinciples.map(({ title, description: detail }) => (
              <div key={title} className="border-t border-accent/40 pt-3.5">
                <dt className="font-display text-lg font-bold text-primary-dark">{title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="about-track-record-heading" className="bg-secondary/65 py-8 md:py-10">
        <div className="container-custom max-w-6xl">
          <h2 id="about-track-record-heading" className="font-display text-2xl font-bold text-primary-dark">Our track record</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyMetrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1 border-l-2 border-accent/50 pl-3.5">
                <dt className="order-2 text-sm leading-snug text-muted-foreground">{label}</dt>
                <dd className="font-display text-2xl font-extrabold tracking-tight text-teal-800 md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="about-founder-heading" className="bg-secondary/35 py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <h2 id="about-founder-heading" className={headingClass}>
            {teamMembers.length > 1 ? "Meet the people behind Axioware." : "Meet the person behind Axioware."}
          </h2>
          <div className="mt-7 space-y-9">
            {teamMembers.map((member) => <TeamProfile key={member.name} member={member} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-industries-heading" className="bg-background py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <h2 id="about-industries-heading" className={headingClass}>Industries we&apos;ve worked with</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
            {industries.map(({ icon: Icon, name }) => (
              <li key={name} className="flex min-h-12 items-center gap-2 border-t border-border py-2 text-sm font-semibold text-primary-dark">
                <Icon className="size-4 shrink-0 text-teal-700" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-process-heading" className="bg-secondary/60 py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <h2 id="about-process-heading" className={`${headingClass} max-w-3xl`}>From understanding your business to delivering results.</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutProjectSteps.map(({ title, description: detail }, index) => (
              <li key={title} className="flex items-start gap-3 border-t border-border pt-3.5">
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-primary">{index + 1}</span>
                <div>
                  <h3 className="font-display font-bold text-primary-dark">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-work-heading" className="bg-background py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <h2 id="about-work-heading" className={headingClass}>See what we&apos;ve built.</h2>
          <Card role="article" className="mt-6 grid gap-5 rounded-xl p-5 shadow-none sm:p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <h3 className="font-display text-lg font-bold text-primary-dark">{alignLifeCaseStudy.client}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{alignLifeCaseStudy.description}</p>
              <Link to={`/case-studies/${alignLifeCaseStudy.slug}`} className="mt-3 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-primary hover:underline">
                View case study <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <dl className="grid items-start gap-3 border-l-2 border-accent/50 pl-3 sm:grid-cols-2">
              {alignLifeCaseStudy.metrics.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm leading-snug text-muted-foreground">{label}</dt>
                  <dd className="font-display text-xl font-bold text-teal-800">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Button asChild variant="outline" className="mt-6 min-h-11 border-primary/25 text-primary hover:bg-secondary hover:text-primary">
            <Link to="/case-studies">Explore Our Case Studies <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="about-closing-heading" className="bg-primary-dark py-12 text-center text-white md:py-16">
        <div className="container-custom">
          <h2 id="about-closing-heading" className="mx-auto max-w-3xl text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s build something that makes your business work better.
          </h2>
          <Button asChild size="lg" className={`mt-5 ${bookingButton}`}>
            <Link to={bookingHref}>{consultationLabel} <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
