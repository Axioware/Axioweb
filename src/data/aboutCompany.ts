import { Building2, GraduationCap, HeartPulse, Megaphone, ShoppingBag, Users } from "lucide-react";

interface ProfileImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Credential {
  title: string;
  url?: string;
  image?: ProfileImage;
}

export interface TeamMember {
  name: string;
  role: string;
  biography: string;
  photo?: ProfileImage;
  profiles: { linkedin?: string; upwork?: string };
  credentials: Credential[];
  certifications: Credential[];
}

// Supply approved profile URLs and certification assets here when available.
export const teamMembers: TeamMember[] = [
  {
    name: "AbdulRauf Siddiqui",
    role: "Founder & CEO | AI Solutions Architect",
    biography: "AbdulRauf is a software engineer and AI solutions architect specialising in intelligent agents, business automation, system integrations and custom AI-powered applications. His experience spans healthcare, sales operations, education and other business sectors, with a focus on building reliable systems that deliver practical results.",
    photo: {
      src: "/images/founder-abdulrauf.webp",
      alt: "AbdulRauf Siddiqui, founder of Axioware",
      width: 840,
      height: 1176,
    },
    profiles: {},
    credentials: [
      { title: "Bachelor’s degree in Computer Science" },
      { title: "Upwork Top Rated credential" },
    ],
    certifications: [],
  },
];

export const companyMetrics = [
  { value: "15+ businesses", label: "Worked with" },
  { value: "3+ years", label: "AI development experience" },
  { value: "220+ daily users", label: "Reported usage of an AI-powered learning solution" },
  { value: "Top Rated", label: "Founder’s Upwork credential" },
];

export const workingPrinciples = [
  { title: "Business problems first", description: "We understand how your team works before recommending technology." },
  { title: "Built around your business", description: "We work with the tools you already rely on and only suggest replacing them when there’s a clear reason." },
  { title: "Designed for reliability", description: "We test everyday scenarios and exceptions before launch." },
  { title: "Measurable outcomes", description: "We agree what to measure and look for changes in time spent, service quality and business results." },
];

export const industries = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: ShoppingBag, name: "E-commerce" },
  { icon: GraduationCap, name: "Education" },
  { icon: Building2, name: "Real estate" },
  { icon: Users, name: "Recruitment" },
  { icon: Megaphone, name: "Sales and marketing" },
];

export const aboutProjectSteps = [
  { title: "Understand", description: "Learn how the business operates and where work gets held up." },
  { title: "Prioritise", description: "Identify opportunities with measurable business value." },
  { title: "Build and test", description: "Develop and integrate the solution, then validate it in realistic scenarios." },
  { title: "Deliver and support", description: "Provide documentation, hand over the system and deliver the support we’ve agreed." },
];
