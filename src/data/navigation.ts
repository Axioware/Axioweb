import { Bone, Smile, Sparkles, Workflow } from "lucide-react";

export const solutions = {
  chiropractors: {
    label: "AI Receptionists for Chiropractors",
    footerLabel: "Chiropractors",
    href: "/ai-receptionist-for-chiropractors",
    description: "Handle patient calls, bookings and appointment changes.",
    icon: Bone,
  },
  dentists: {
    label: "AI Receptionists for Dentists",
    footerLabel: "Dentists",
    href: "/ai-receptionist-for-dentists",
    aliases: ["/ai-receptionist-for-dental-clinics"],
    description: "Answer dental enquiries and manage appointments.",
    icon: Smile,
  },
  spas: {
    label: "AI Receptionists for Beauty & Med Spas",
    footerLabel: "Beauty & Med Spas",
    href: "/ai-receptionist-for-spas",
    description: "Answer treatment enquiries and help clients book.",
    icon: Sparkles,
  },
  customAi: {
    label: "Custom AI Solutions",
    footerLabel: "Custom AI Solutions",
    href: "/custom-ai-solutions",
    aliases: ["/custom-ai-workflows"],
    description: "Build AI agents, automations and software around your business.",
    icon: Workflow,
  },
};

export const solutionLinks = Object.values(solutions);

const companyLinks = {
  caseStudies: { label: "Case Studies", href: "/case-studies" },
  about: { label: "About Us", href: "/about" },
  faq: { label: "FAQ", href: "/faq" },
  contact: { label: "Contact", href: "/contact" },
};

export const primaryLinks = [companyLinks.caseStudies, companyLinks.about, companyLinks.faq];

export const demoLabel = "Book a Free Demo";

export const footerGroups = [
  {
    title: "Solutions",
    links: solutionLinks.map((solution) => ({ ...solution, label: solution.footerLabel })),
  },
  {
    title: "Company",
    links: [companyLinks.about, companyLinks.caseStudies, companyLinks.faq, companyLinks.contact],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function isNavigationActive(pathname: string, link: { href: string; aliases?: string[] }) {
  const path = pathname.replace(/\/$/, "");
  return path === link.href || path.startsWith(`${link.href}/`) || Boolean(link.aliases?.includes(path));
}
