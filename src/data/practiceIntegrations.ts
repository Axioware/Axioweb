type PracticeIntegration =
  | { name: string; logo: string; status: "confirmed" | "potential" }
  | { name: string; status: "assessment" };

// Logos are the original dark-background artwork from the vendors' websites or brand assets.
export const practiceIntegrations: PracticeIntegration[] = [
  { name: "Zurili", logo: "/images/practice-integrations/zurili.png", status: "confirmed" },
  { name: "Cliniko", logo: "/images/practice-integrations/cliniko-light.svg", status: "potential" },
  { name: "PracticeHub", logo: "/images/practice-integrations/practicehub-light.svg", status: "potential" },
  { name: "Nookal", logo: "/images/practice-integrations/nookal.png", status: "potential" },
  { name: "Zanda", logo: "/images/practice-integrations/zanda-light.svg", status: "potential" },
  { name: "Custom integrations", status: "assessment" },
];
