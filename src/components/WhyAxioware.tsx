import { ArrowRight, HeartPulse, LifeBuoy, Plug, SlidersHorizontal, UserRoundCheck } from "lucide-react";
import { Link } from "@/components/SiteLink";

const reasons = [
  {
    icon: HeartPulse,
    title: "Healthcare experience",
    description: "We’ve built patient messaging and appointment workflows for real clinics.",
  },
  {
    icon: Plug,
    title: "Custom integrations",
    description: "We connect the tools your team already uses.",
  },
  {
    icon: UserRoundCheck,
    title: "Human oversight",
    description: "Your team sets the rules for when an enquiry goes to a person.",
  },
  {
    icon: LifeBuoy,
    title: "Ongoing support",
    description: "We monitor your setup and make adjustments as your needs change.",
  },
  {
    icon: SlidersHorizontal,
    title: "Your existing workflow",
    description: "We build around your hours, booking rules and day-to-day processes.",
  },
];

export default function WhyAxioware() {
  return (
    <section aria-labelledby="why-axioware-heading" className="bg-white py-14 md:py-20">
      <div className="container-custom">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="why-axioware-heading" className="font-display text-3xl font-bold tracking-tight text-primary-dark md:text-4xl">
            Why Axioware?
          </h2>
          <Link to="/about" className="group inline-flex max-w-full items-center gap-3 rounded-xl px-1 py-1 text-primary hover:underline">
            <img src="/images/founder-abdulrauf-avatar.webp" alt="" width={44} height={44} loading="lazy" className="size-11 shrink-0 rounded-full object-cover object-top" />
            <span className="text-sm">
              <span className="block font-semibold">AbdulRauf Siddiqui</span>
              <span className="block text-muted-foreground">Founder and CEO</span>
            </span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">About Axioware</span>
          </Link>
        </div>
        <ul className="mt-7 grid gap-x-7 gap-y-5 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon className="mb-2 size-5 text-primary-light" aria-hidden="true" />
              <h3 className="font-display font-bold text-primary-dark">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
