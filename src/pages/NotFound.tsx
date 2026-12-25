import { ArrowRight, Home } from "lucide-react";
import { Link } from "@/components/SiteLink";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Layout>
      <SEO
        title="Page not found"
        description="We couldn’t find this page. Return to the Axioware homepage or browse our case studies."
        canonical={null}
        noIndex
      />
      <section aria-labelledby="not-found-heading" className="flex min-h-[calc(100svh-8rem)] items-center bg-primary-dark py-14 text-center text-white md:min-h-[calc(100svh-5rem)] md:py-20">
        <div className="container-custom">
          <p className="mb-4 font-display text-6xl font-extrabold leading-none tracking-tight text-teal-200 sm:text-7xl">404</p>
          <h1 id="not-found-heading" className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-white/85">
            The link may be outdated or the address may have been entered incorrectly.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-xl bg-[#FFB703] font-semibold text-[#102A43] hover:bg-[#E6A500]">
              <Link to="/"><Home aria-hidden="true" /> Back to home</Link>
            </Button>
            <Button asChild size="lg" variant="hero-outline">
              <Link to="/case-studies">View case studies <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <Link to="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-teal-200 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200">
            Contact us
          </Link>
        </div>
      </section>
    </Layout>
  );
}
