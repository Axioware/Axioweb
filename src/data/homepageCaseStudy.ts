export interface CaseStudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudyScreenshot {
  id: string;
  title: string;
  image?: CaseStudyImage;
}

export interface HomepageCaseStudy {
  slug: string;
  client: string;
  logo?: CaseStudyImage & { background?: "dark" };
  title: string;
  description: string;
  metrics: { value: string; label: string }[];
  dashboardHeading: string;
  capabilities: string[];
  dashboards: [CaseStudyScreenshot, ...CaseStudyScreenshot[]];
  conversations?: CaseStudyScreenshot[];
}

// Add only authorised branding and anonymised screenshots, with their original dimensions.
export const alignLifeCaseStudy: HomepageCaseStudy = {
  slug: "alignlife-chiropractic",
  client: "AlignLife Chiropractic",
  logo: {
    src: "/images/case-studies/alignlife/logo.webp",
    alt: "",
    width: 300,
    height: 292,
    background: "dark",
  },
  title: "AI-powered patient communication for AlignLife",
  description:
    "The system handles routine patient messages and manages bookings, rescheduling and cancellations through AlignLife’s existing practice management software.",
  metrics: [
    { value: "311", label: "AI-handled messages in 30 days" },
    { value: "~15 hours", label: "Reported staff time saved per week" },
  ],
  dashboardHeading: "Patient communication, managed automatically.",
  capabilities: [
    "Appointment booking, rescheduling and cancellations.",
    "Automated patient communication.",
    "Integration with existing practice management software.",
    "Conversation tracking and error monitoring.",
  ],
  dashboards: [
    {
      id: "activity",
      title: "Messaging activity",
      image: {
        src: "/images/case-studies/alignlife/dashboard-activity.png",
        alt: "Dashboard showing 311 messages sent by AI, 275 missed appointment reminders sent, 67 appointments scheduled, and charts of incoming and outgoing SMS.",
        width: 2145,
        height: 1681,
      },
    },
    {
      id: "enquiries",
      title: "Enquiries and coverage",
      image: {
        src: "/images/case-studies/alignlife/dashboard-enquiries.png",
        alt: "Dashboard showing 569 patient enquiries by category and a response coverage chart for 438 enquiries, with 71% receiving an AI reply and 29% needing team follow-up.",
        width: 1879,
        height: 1481,
      },
    },
    {
      id: "actions",
      title: "Completed actions",
      image: {
        src: "/images/case-studies/alignlife/dashboard-actions.png",
        alt: "Dashboard bar chart comparing cancellations, reschedules, and appointments scheduled by the AI.",
        width: 2309,
        height: 771,
      },
    },
  ],
};
