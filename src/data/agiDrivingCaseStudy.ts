import type { CaseStudy } from "./caseStudies";
import type { CaseStudyScreenshot } from "./homepageCaseStudy";

const websiteAssistant: CaseStudyScreenshot = {
  id: "website-assistant",
  title: "AGI website assistant",
  image: {
    src: "/images/case-studies/agi-driving-academy/website-assistant.png",
    alt: "AGI Driving Academy’s website with Ava, its virtual assistant, open beside the enquiry form.",
    width: 3730,
    height: 2005,
  },
};

const callDashboard: CaseStudyScreenshot = {
  id: "call-dashboard",
  title: "Call and booking dashboard",
  image: {
    src: "/images/case-studies/agi-driving-academy/call-dashboard.png",
    alt: "Dashboard snapshot showing 232 received calls, 31 scheduled lessons and an average call duration of one minute and 30 seconds.",
    width: 1900,
    height: 1251,
  },
};

const acquisitionIncrease = { value: "+18%", label: "Reported increase in phone acquisitions" };

export const agiDrivingCaseStudy: CaseStudy = {
  slug: "agi-driving-academy",
  clientLabel: "AGI Driving Academy",
  industry: "Driving education",
  location: "Lake Charles, Louisiana, USA",
  solutionType: "AI voice receptionist",
  tags: ["ai-receptionist"],
  title: "24/7 call answering and lesson booking",
  summary: "An AI voice receptionist answers calls, handles common questions and books driving lessons through AGI’s existing calendar.",
  hero: {
    headline: "AGI Driving Academy can answer calls and book lessons 24/7",
    description: "Axioware built a 24/7 voice receptionist that answers inbound calls, responds to frequently asked questions and books lesson slots through Google Calendar.",
    metrics: [acquisitionIncrease],
    preview: callDashboard,
  },
  clientOverview: {
    description: "AGI Driving Academy provides driver education, behind-the-wheel training and road skills tests in Lake Charles, Louisiana.",
    link: { label: "Visit AGI Driving Academy", href: "https://www.agidrivingmb.com/" },
  },
  challenge: {
    heading: "Answer calls and book lessons around the clock.",
    description: "AGI approached Axioware in August 2025. The school needed a way to answer inbound calls at any hour, respond to common questions and book available lesson slots.",
  },
  solution: {
    heading: "From an incoming call to a calendar booking.",
    description: "AbdulRauf Siddiqui built the system as the project’s AI engineer. Twilio handles inbound phone calls, Vapi powers the voice conversation, and Make connects the booking workflow to Google Calendar.",
    capabilities: ["24/7 inbound call answering", "Answers to frequently asked questions", "Google Calendar availability and lesson booking"],
  },
  flow: [
    "Caller phones AGI",
    "Twilio receives the call",
    "Vapi handles the conversation",
    "Make checks availability in Google Calendar",
    "The system books the selected slot",
  ],
  evidence: [{
    title: "Project screenshots",
    items: [
      { kind: "image", screenshot: websiteAssistant, caption: "Ava, AGI’s virtual assistant, shown on the school’s website." },
      { kind: "image", screenshot: callDashboard, caption: "A dashboard snapshot of inbound call activity, lesson bookings and average call duration." },
    ],
  }],
  results: [
    {
      title: "Phone acquisitions",
      source: "Source: Project summary. The reporting period for this result is unavailable.",
      metrics: [acquisitionIncrease],
    },
    {
      title: "Call activity and bookings",
      source: "Source: Supplied dashboard snapshot. The reporting period for these totals is unavailable.",
      metrics: [
        { value: "232", label: "Inbound calls received" },
        { value: "31", label: "Lessons booked or scheduled" },
        { value: "1:30", label: "Average call duration", description: "One minute and 30 seconds." },
      ],
    },
  ],
  implementation: {
    integrations: [{ name: "Vapi" }, { name: "Make" }, { name: "Twilio" }, { name: "Google Calendar" }],
  },
  testimonial: {
    quote: "AbdulRauf did a great job creating our AI assistant. He took my vision and turned it into a product that met my high expectations. I was pleasantly surprised. Highly recommended!",
    name: "AGI Driving Academy",
    rating: "5.0 out of 5",
    source: { label: "View the Upwork project", href: "https://www.upwork.com/jobs/~021942938282722822760" },
    approved: true,
  },
  cta: {
    heading: "What happens when your team is too busy to answer?",
    description: "See how an AI voice receptionist could answer calls, handle common questions and book appointments into your existing calendar.",
    primaryLabel: "Book a Free Demo",
    secondary: { label: "Explore AI Voice Agents", href: "/services/voice-agents" },
  },
  relatedSlugs: ["alignlife"],
  seo: {
    title: "AGI Driving Academy Case Study | AI Voice Receptionist",
    description: "See how Axioware built a 24/7 AI voice receptionist with Vapi, Make, Twilio and Google Calendar for AGI Driving Academy, which reported 18% more phone acquisitions.",
    image: callDashboard.image,
  },
};
