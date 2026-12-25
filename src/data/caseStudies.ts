import { alignLifeCaseStudyConversations, type PatientConversation } from "./alignLifeConversations";
import { agiDrivingCaseStudy } from "./agiDrivingCaseStudy";
import { alignLifeBookingMetrics, alignLifeCaseStudy, type CaseStudyImage, type CaseStudyScreenshot } from "./homepageCaseStudy";
import { solutions } from "./navigation";
import { practiceIntegrations } from "./practiceIntegrations";

export type ServiceSlug =
  | "ai-receptionist"
  | "ai-lead-generation"
  | "linkedin-bdr"
  | "automated-follow-ups"
  | "outbound-ai-calling"
  | "whatsapp-and-chat-agents"
  | "crm-and-workflow-setup";

interface CaseStudyMetric {
  value: string;
  label: string;
  description?: string;
  period?: string;
  source?: string;
}

export type CaseStudyEvidence =
  | { kind: "image"; screenshot: CaseStudyScreenshot; caption?: string }
  | { kind: "transcript"; conversation: PatientConversation }
  | { kind: "video"; title: string; href: string; thumbnail?: CaseStudyImage; caption?: string }
  | { kind: "comparison"; title: string; before: CaseStudyScreenshot; after: CaseStudyScreenshot; caption?: string };

interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  aliases?: string[];
  clientLabel: string;
  logo?: CaseStudyImage & { background?: "dark" };
  industry: string;
  location?: string;
  solutionType: string;
  tags: ServiceSlug[];
  title: string;
  summary: string;
  hero: {
    headline: string;
    description: string;
    metrics?: CaseStudyMetric[];
    preview?: CaseStudyScreenshot;
  };
  clientOverview?: { description: string; link?: CaseStudyLink };
  challenge?: { heading: string; description: string; points?: string[] };
  solution?: { heading: string; description: string; capabilities?: string[] };
  flow: string[];
  evidence?: { title: string; items: CaseStudyEvidence[] }[];
  results?: { title: string; source?: string; metrics: CaseStudyMetric[] }[];
  implementation?: {
    integrations?: { name: string; logo?: string }[];
    details?: { title: string; description: string }[];
  };
  testimonial?: {
    quote: string;
    name: string;
    role?: string;
    rating?: string;
    source?: CaseStudyLink;
    approved: boolean;
  };
  cta: { heading: string; description?: string; primaryLabel: string; secondary?: CaseStudyLink };
  relatedSlugs?: string[];
  seo: { title: string; description: string; image?: CaseStudyImage };
  videoReviewUrl?: string;
}

const outboundMessages: CaseStudyMetric = {
  value: "311",
  label: "Messages sent by AI",
  description: "Outgoing AI messages recorded in the messaging activity dashboard.",
};
const bookedAppointments: CaseStudyMetric = {
  ...alignLifeBookingMetrics.total,
  description: "Total bookings recorded in the dashboard, including 29 booked after hours.",
};
const afterHoursBookings: CaseStudyMetric = {
  ...alignLifeBookingMetrics.afterHours,
  description: "Of the 67 bookings, 29 were made outside reception hours.",
};
const activityDashboard = alignLifeCaseStudy.dashboards[0];
const zurili = practiceIntegrations.find(({ name }) => name === "Zurili");

export const featuredCaseStudies: CaseStudy[] = [
  {
    slug: alignLifeCaseStudy.slug,
    aliases: ["alignlife-chiropractic"],
    clientLabel: alignLifeCaseStudy.client,
    logo: alignLifeCaseStudy.logo,
    industry: "Chiropractic",
    location: "Palmerston, NT, Australia",
    solutionType: "AI SMS receptionist",
    tags: ["ai-receptionist", "automated-follow-ups"],
    title: alignLifeCaseStudy.title,
    summary: alignLifeCaseStudy.description,
    hero: {
      headline: "67 appointments booked for AlignLife, including 29 made after hours",
      description: "An AI-powered SMS receptionist integrated directly with AlignLife’s existing practice management system, handling patient enquiries, appointment management and automated follow-ups.",
      metrics: [bookedAppointments, afterHoursBookings, outboundMessages],
      preview: activityDashboard,
    },
    clientOverview: {
      description: "AlignLife Chiropractic serves patients in Palmerston and the wider Darwin area. Its front desk helps new and returning patients book, change and follow up on appointments.",
      link: { label: "Visit AlignLife Chiropractic", href: "https://www.alignlifechiropractic.com.au/about-us" },
    },
    challenge: {
      heading: "Routine messages took time away from reception.",
      description: "Patient enquiries, appointment changes and missed-visit follow-ups had to be handled alongside the clinic’s day-to-day reception work.",
      points: [
        "Answer recurring enquiries about clinic hours and appointment availability.",
        "Book, reschedule and cancel appointments within the existing practice workflow.",
        "Follow up on missed visits and respond when reception is away from the desk.",
      ],
    },
    solution: {
      heading: "An SMS receptionist connected to Zurili.",
      description: "Axioware built a receptionist that reads patient texts, works out what the patient needs and uses Zurili to check availability or make supported appointment changes. It can reply by SMS with the outcome or flag the conversation for the clinic team.",
      capabilities: ["Availability checks", "Appointment booking", "Rescheduling and cancellations", "Routine patient enquiries", "Missed appointment follow-ups"],
    },
    flow: [
      "Patient sends an SMS",
      "AI receptionist receives it",
      "Identifies the patient’s intent",
      "Selects the lookup or appointment action",
      "Uses Zurili to check or update the appointment",
      "Confirms by SMS or flags for the clinic team",
    ],
    evidence: [
      ...(import.meta.env.VITE_PUBLISH_ALIGNLIFE_CONVERSATIONS !== "false" ? [{
        title: "Patient conversations",
        items: alignLifeCaseStudyConversations.map((conversation) => ({ kind: "transcript" as const, conversation })),
      }] : []),
      {
        title: "Dashboard views",
        items: [
          { kind: "image", screenshot: activityDashboard, caption: "Total and after-hours bookings, outgoing AI messages and missed-appointment reminders." },
          { kind: "image", screenshot: alignLifeCaseStudy.dashboards[1], caption: "Enquiry categories and AI response coverage shown as separate dashboard views." },
          { kind: "image", screenshot: alignLifeCaseStudy.dashboards[2], caption: "Booking, rescheduling and cancellation actions completed by the AI." },
        ],
      },
    ],
    results: [
      {
        title: "Bookings and messaging",
        source: "Source: Messaging activity dashboard. The reporting period for summary totals is unavailable.",
        metrics: [
          bookedAppointments,
          afterHoursBookings,
          outboundMessages,
          { value: "275", label: "Missed-appointment reminders sent", description: "Reminder volume recorded in the messaging activity dashboard." },
        ],
      },
      {
        title: "Patient enquiries",
        source: "Source: Patient Enquiry Categories view. The reporting period is unavailable.",
        metrics: [
          { value: "569", label: "Patient enquiries classified", description: "Total enquiries in the category breakdown, including cases flagged for team follow-up." },
        ],
      },
    ],
    implementation: {
      integrations: zurili && [zurili],
      details: [
        { title: "The clinic kept its existing software", description: "The receptionist works with the clinic’s appointment workflow in Zurili and communicates with patients by SMS." },
        { title: "Conversations and errors are tracked", description: "The team can review conversation activity and monitor processing errors." },
        { title: "Clinic staff handle exceptions", description: "The workflow flags enquiries that need team follow-up, so staff can take over when needed." },
      ],
    },
    cta: {
      heading: "What could this look like for your clinic?",
      description: "Let’s explore how AI can handle your patient enquiries, appointment bookings and follow-ups using your existing systems.",
      primaryLabel: "Book a Free Demo",
      secondary: { label: "Explore AI Receptionists for Chiropractors", href: solutions.chiropractors.href },
    },
    relatedSlugs: [agiDrivingCaseStudy.slug],
    seo: {
      title: "AlignLife Chiropractic Case Study | AI SMS Receptionist",
      description: "See how AlignLife Chiropractic used an AI SMS receptionist connected to Zurili and booked 67 appointments, including 29 made after hours.",
      image: activityDashboard.image,
    },
  },
  agiDrivingCaseStudy,
];
