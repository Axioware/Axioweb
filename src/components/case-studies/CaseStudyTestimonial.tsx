import { ArrowUpRight, Star } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";

export default function CaseStudyTestimonial({ testimonial }: { testimonial: CaseStudy["testimonial"] }) {
  if (!testimonial?.approved || !testimonial.quote.trim() || !testimonial.name.trim()) return null;

  return (
    <section aria-labelledby="case-testimonial" className="bg-secondary/60 py-14 md:py-20">
      <div className="container-custom max-w-4xl">
        <h2 id="case-testimonial" className="mb-5 font-display text-3xl font-bold text-primary-dark md:text-4xl">What the client says</h2>
        <figure className="border-l-2 border-accent pl-5 sm:pl-7">
          {testimonial.rating && (
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-800">
              <Star className="size-4 fill-current" aria-hidden="true" /> {testimonial.rating}
            </p>
          )}
          <blockquote className="text-xl leading-relaxed text-primary-dark">{testimonial.quote}</blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">
            <p>{testimonial.name}{testimonial.role && `, ${testimonial.role}`}</p>
            {testimonial.source && (
              <a
                href={testimonial.source.href}
                className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-primary underline underline-offset-4"
              >
                {testimonial.source.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
