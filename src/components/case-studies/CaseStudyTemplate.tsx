import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link } from "@/components/SiteLink";
import Layout from "@/components/Layout";
import SEO, { generateBreadcrumbSchema } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import type { CaseStudy } from "@/data/caseStudies";
import { useBookCallHref } from "@/lib/booking";
import { cn } from "@/lib/utils";
import CaseStudyEvidenceGallery from "./CaseStudyEvidenceGallery";
import CaseStudyScreenshot from "./CaseStudyScreenshot";
import CaseStudyTestimonial from "./CaseStudyTestimonial";
import FlowDiagram from "./FlowDiagram";

const headingClass = "text-balance font-display text-3xl font-bold tracking-tight md:text-4xl";
const bookingButton = "h-auto min-h-12 whitespace-normal rounded-xl bg-[#FFB703] text-center font-semibold text-[#102A43] hover:bg-[#E6A500]";

export default function CaseStudyTemplate({ study, related = [] }: { study: CaseStudy; related?: CaseStudy[] }) {
  const bookingHref = useBookCallHref();
  const canonical = `/case-studies/${study.slug}`;
  const { hero, clientOverview, challenge, solution, implementation, cta, seo } = study;
  const meta = [study.industry, study.location, study.solutionType].filter(Boolean);
  const results = (study.results ?? []).filter(({ metrics }) => metrics.length > 0);

  return (
    <Layout>
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={canonical}
        ogType="article"
        ogImage={seo.image ? new URL(seo.image.src, "https://axioware.tech").href : undefined}
        ogImageDimensions={seo.image}
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Case Studies", url: "/case-studies" },
          { name: study.clientLabel, url: canonical },
        ])}
      />

      <section aria-labelledby="case-heading" className="bg-primary-dark pb-12 pt-6 text-white md:pb-16 md:pt-8">
        <div className="container-custom">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-white/80 md:mb-10">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link to="/" className="inline-block py-2 hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li><Link to="/case-studies" className="inline-block py-2 hover:text-white hover:underline">Case Studies</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-teal-200">{study.clientLabel}</li>
            </ol>
          </nav>
          <div className={cn("grid items-center gap-8 lg:gap-12", hero.preview?.image && "lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)]")}>
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3">
                {study.logo && (
                  <img
                    {...study.logo}
                    className={cn("size-14 shrink-0 rounded-lg object-contain p-1.5 sm:size-16", study.logo.background === "dark" ? "border border-white/15 bg-white/5" : "bg-white")}
                  />
                )}
                <p className="font-display text-base font-semibold text-teal-200">{study.clientLabel}</p>
              </div>
              <ul aria-label="Project details" className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
                {meta.map((label) => (
                  <li key={label} className="border-l border-teal-200/40 pl-2.5">{label}</li>
                ))}
              </ul>
              <h1 id="case-heading" className="text-balance font-display text-4xl font-bold tracking-tight md:text-5xl xl:text-[3.35rem] xl:leading-[1.06]">
                {hero.headline}
              </h1>
              <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/85 md:text-lg">{hero.description}</p>
            </div>
            {hero.preview?.image && (
              <figure className="mx-auto w-full max-w-2xl lg:max-w-none">
                <CaseStudyScreenshot screenshot={hero.preview} kind="dashboard" />
                <figcaption className="mt-2 text-sm text-white/75">{hero.preview.title}</figcaption>
              </figure>
            )}
          </div>
          {Boolean(hero.metrics?.length) && (
            <dl className="mt-8 grid gap-x-6 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-3 md:mt-10">
              {hero.metrics?.slice(0, 3).map(({ value, label, period, source }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm font-medium text-white/85">{label}{period && ` ${period.toLowerCase()}`}</dt>
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-teal-200 sm:text-4xl">{value}</dd>
                  {source && <dd className="order-3 text-xs text-white/75">{source}</dd>}
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {(clientOverview || challenge) && (
        <section aria-label="Client and challenge" className="bg-background py-14 md:py-20">
          <div className={cn("container-custom grid gap-8", clientOverview && challenge && "lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16")}>
            {clientOverview && (
              <div className="max-w-md">
                <h2 className="font-display text-2xl font-bold text-primary-dark">About the client</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{clientOverview.description}</p>
                {clientOverview.link && (
                  <a href={clientOverview.link.href} className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:underline">
                    {clientOverview.link.label} <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            {challenge && (
              <div className={cn("border-t border-border pt-6", clientOverview && "lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0")}>
                <p className="mb-2 text-sm font-semibold text-teal-800">The challenge</p>
                <h2 className={cn(headingClass, "text-primary-dark")}>{challenge.heading}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{challenge.description}</p>
                {Boolean(challenge.points?.length) && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-teal-800 md:text-base">
                    {challenge.points?.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {(solution || study.flow.length > 0) && (
        <section aria-labelledby="case-solution" className="bg-background pb-14 md:pb-20">
          <div className="container-custom">
            <div className="border-t border-border pt-8">
              <p className="mb-2 text-sm font-semibold text-teal-800">The solution</p>
              <h2 id="case-solution" className={cn(headingClass, "text-primary-dark")}>{solution?.heading ?? "How it works"}</h2>
              {solution && <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{solution.description}</p>}
              {study.flow.length > 0 && (
                <div className="mt-6"><FlowDiagram nodes={study.flow} /></div>
              )}
              {Boolean(solution?.capabilities?.length) && (
                <ul aria-label="Implemented capabilities" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-primary-dark">
                  {solution?.capabilities?.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />{item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      <CaseStudyEvidenceGallery groups={study.evidence} />

      {results.length > 0 && (
        <section aria-labelledby="case-results" className="bg-primary-dark py-14 text-white md:py-20">
          <div className="container-custom">
            <h2 id="case-results" className="font-display text-3xl font-bold tracking-tight md:text-5xl">Results and business impact</h2>
            <div className={cn("mt-8 grid gap-4", results.length > 2 && "lg:grid-cols-2")}>
              {results.map(({ title, metrics, source }) => (
                <div key={title} className={cn("rounded-xl border border-white/20 p-5 sm:p-6", metrics.length > 1 && "lg:col-span-2")}>
                  <h3 className="font-display text-xl font-bold">{title}</h3>
                  <dl className={cn("mt-4 grid gap-5", metrics.length > 1 && "sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]")}>
                    {metrics.map(({ value, label, description, period, source: metricSource }) => (
                      <div key={label} className="min-w-0 border-l-2 border-teal-200/45 pl-3.5">
                        <dt className="font-medium text-white/85">{label}</dt>
                        <dd className="mt-1 font-display text-3xl font-extrabold tracking-tight text-teal-200 sm:text-4xl">{value}</dd>
                        {(period || description || metricSource) && (
                          <dd className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">
                            {period && <span className="block font-semibold">{period}</span>}
                            {description}
                            {metricSource && <span className="block">{metricSource}</span>}
                          </dd>
                        )}
                      </div>
                    ))}
                  </dl>
                  {source && <p className="mt-4 text-xs leading-relaxed text-white/75">{source}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {implementation && Boolean(implementation.integrations?.length || implementation.details?.length) && (
        <section aria-labelledby="case-implementation" className="bg-background py-14 md:py-20">
          <div className="container-custom">
            <h2 id="case-implementation" className={cn(headingClass, "text-primary-dark")}>Integration and implementation</h2>
            {Boolean(implementation.integrations?.length) && (
              <ul aria-label="Confirmed integrations" className="mt-5 flex flex-wrap gap-3">
                {implementation.integrations?.map(({ name, logo }) => (
                  <li key={name} className="flex items-center gap-3 font-semibold text-primary-dark">
                    {logo && <img src={logo} alt="" loading="lazy" className="h-10 w-24 rounded-lg bg-primary-dark object-contain p-2" />}
                    {name}
                  </li>
                ))}
              </ul>
            )}
            {Boolean(implementation.details?.length) && (
              <dl className="mt-7 grid gap-x-6 gap-y-4 md:grid-cols-3">
                {implementation.details?.map(({ title, description }) => (
                  <div key={title} className="border-t border-border pt-3.5">
                    <dt className="font-display text-lg font-bold text-primary-dark">{title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      <CaseStudyTestimonial testimonial={study.testimonial} />

      <section aria-labelledby="case-next-step" className="bg-primary-dark py-14 text-center text-white md:py-20">
        <div className="container-custom">
          <h2 id="case-next-step" className={cn(headingClass, "mx-auto max-w-3xl md:text-5xl")}>{cta.heading}</h2>
          {cta.description && <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/85 md:text-lg">{cta.description}</p>}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className={bookingButton}>
              <Link to={bookingHref}>{cta.primaryLabel} <ArrowRight aria-hidden="true" /></Link>
            </Button>
            {cta.secondary && (
              <Button asChild size="lg" variant="hero-outline" className="h-auto min-h-12 whitespace-normal py-2.5 text-center">
                <Link to={cta.secondary.href}>{cta.secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="case-related-studies" className="bg-background py-14 md:py-20">
          <div className="container-custom">
            <h2 id="case-related-studies" className={cn(headingClass, "text-primary-dark")}>Related case studies</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((item) => (
                <li key={item.slug}>
                  <Link to={`/case-studies/${item.slug}`} className="group block h-full overflow-hidden rounded-xl border border-border bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    {item.hero.preview?.image && <img {...item.hero.preview.image} loading="lazy" className="aspect-video w-full object-cover object-top" />}
                    <div className="p-4">
                      <p className="text-sm font-medium text-teal-800">{item.industry}</p>
                      <h3 className="mt-1 font-display text-lg font-bold text-primary-dark group-hover:underline">{item.clientLabel}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.hero.headline}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </Layout>
  );
}
