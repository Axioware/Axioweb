import { Link } from "@/components/SiteLink";
import { useLocation } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { customAiEnquirySource } from "@/lib/booking";

const FALLBACK_CALENDAR_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2TfRZRR7I_uTI6zZg509Az5X8M1BiXooiHdsxSnP3FP6u844Z3ucQxxO9v-Mn2PBkn83juFg9_?gv=true";

export default function BookDemo() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isCustomAiEnquiry = params.get("enquiry_source") === customAiEnquirySource;
  const calendarUrl = new URL(import.meta.env.VITE_BOOKING_CALENDAR_URL || FALLBACK_CALENDAR_URL);
  params.forEach((value, key) => calendarUrl.searchParams.set(key, value));

  return (
    <Layout>
      <SEO
        title="Book an AI Receptionist Consultation"
        description="Choose a time to discuss your call flow, appointment process, follow-ups, and the outcome you want for your business."
        keywords="ai receptionist, ai phone receptionist, ai answering service, ai appointment setter, ai voice agent"
        canonical="/book-demo"
      />
      <section className="bg-primary py-12 text-white md:py-14">
        <div className="container-custom text-center">
          <CalendarDays className="mx-auto mb-4 h-8 w-8 text-primary-light" aria-hidden="true" />
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary-light">
            {isCustomAiEnquiry ? "Custom AI Solutions consultation" : "Book a consultation"}
          </p>
          <h1 className="mx-auto mb-4 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            Choose a time to talk with us.
          </h1>
          <p className="mx-auto max-w-2xl text-white/75">
            {isCustomAiEnquiry
              ? "Pick an available time to discuss your project, the systems you use and the work you want to automate."
              : "Pick an available time to discuss your calls, scheduling, follow-ups, and setup."}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70">
            20 minutes, no obligation. Reminders are included.
          </p>
        </div>
      </section>
      <section className="bg-background pb-12 pt-6 md:pb-16 md:pt-8">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <iframe
              title={isCustomAiEnquiry ? "Choose a time for your custom AI consultation" : "Choose a time for your AI receptionist consultation"}
              src={calendarUrl.toString()}
              className="h-[720px] w-full border-0 md:h-[760px]"
              loading="lazy"
            />
            <div className="border-t border-border p-4 text-center text-sm text-muted-foreground">
              Having trouble booking?{" "}
              <a
                href={calendarUrl.toString()}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent underline underline-offset-4"
              >
                Open the calendar in a new tab
              </a>
              {" or "}
              <Link to="/contact" className="font-medium text-accent underline underline-offset-4">
                contact us
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
