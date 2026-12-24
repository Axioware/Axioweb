import { Bot, BookOpen, Code2, Database, FileText, GitBranch, Headphones, Plug, TrendingUp, Workflow } from "lucide-react";

export const customAiServices = [
  { icon: Bot, title: "Custom AI Agents", description: "Retrieve information, make decisions within defined rules and carry out tasks across your business systems." },
  { icon: Workflow, title: "Workflow Automation", description: "Automate repetitive processes, data entry, reporting, notifications and communication." },
  { icon: BookOpen, title: "AI Knowledge Assistants", description: "Give staff and customers answers grounded in company documents, policies and approved knowledge sources." },
  { icon: TrendingUp, title: "Sales & CRM Automation", description: "Qualify leads, prepare personal follow-ups and keep your sales pipeline current." },
  { icon: Plug, title: "API & System Integrations", description: "Connect existing software, synchronise information and reduce manual data transfers." },
  { icon: Code2, title: "Custom AI Software", description: "Build full-stack applications, AI-powered platforms, dashboards, backends and infrastructure for your operations." },
];

export const workflowExamples = [
  {
    id: "sales",
    title: "Sales automation",
    icon: TrendingUp,
    benefit: "Give sales staff a qualified enquiry, an up-to-date CRM record and the context they need before the meeting.",
    steps: [
      "New enquiry received", "AI qualifies the lead", "CRM updated",
      "Personalised follow-up prepared", "Meeting booked", "Sales team notified",
    ],
  },
  {
    id: "support",
    title: "Customer support",
    icon: Headphones,
    benefit: "Use approved information for routine answers and give your team the conversation history when a case needs their help.",
    steps: [
      "Customer enquiry received", "AI retrieves approved information", "Responds or escalates",
      "Conversation logged", "Follow-up task created if required",
    ],
  },
  {
    id: "operations",
    title: "Internal operations",
    icon: GitBranch,
    benefit: "Route work by intent and priority, with an approval step for actions that need a person to sign off.",
    steps: [
      "Email or task received", "AI identifies intent and priority", "Relevant information retrieved",
      "Action prepared or executed", "Human approval where required", "Outcome recorded",
    ],
  },
  {
    id: "documents",
    title: "Document processing",
    icon: FileText,
    benefit: "Reduce rekeying, catch incomplete records and give staff a clear list of exceptions to review.",
    steps: [
      "Document received", "Data extracted", "Information validated",
      "Records updated", "Exceptions flagged", "Report generated",
    ],
  },
];

export const technologyGroups = [
  { title: "AI and agents", tools: [["OpenAI", "openai.svg"], ["Claude", "claude.svg"], ["ElevenLabs", "elevenlabs.svg"]] },
  { title: "Workflow automation", tools: [["n8n", "n8n.svg"], ["Make", "make.svg"], ["Zapier", "zapier.svg"], ["GoHighLevel", "gohighlevel.png"]] },
  { title: "Software development", tools: [["Python", "python.svg"], ["FastAPI", "fastapi.svg"], ["React", "react.svg"], ["Next.js", "nextjs.svg"]] },
  { title: "Databases and infrastructure", tools: [["PostgreSQL", "postgresql.svg"], ["Supabase", "supabase.svg"], ["Docker", "docker.svg"]] },
];

export const deliverySteps = [
  { title: "Understand your operations", description: "Map existing processes, repetitive work and bottlenecks with the people who handle them." },
  { title: "Identify the highest-value opportunities", description: "Prioritise changes by business impact, feasibility and implementation risk. Agree on what to measure." },
  { title: "Build and integrate", description: "Develop the agreed solution, connect your systems and test realistic scenarios, including exceptions." },
  { title: "Deploy and support", description: "Document the system, hand it over and provide monitoring and improvements where agreed." },
];

export const engineeringPractices = [
  { icon: Workflow, title: "Built for your operation", description: "Design around your team’s existing process, rules and tools." },
  { icon: Code2, title: "Full-stack engineering", description: "Build the applications, backends and integrations the project needs." },
  { icon: Plug, title: "Works with existing systems", description: "Connect your business software using the access it supports." },
  { icon: Headphones, title: "Human approval and escalation", description: "Route sensitive actions and uncertain cases to the right person." },
  { icon: Database, title: "Monitoring and error handling", description: "Log outcomes, flag failures and agree how incidents are handled." },
  { icon: FileText, title: "Documentation and handover", description: "Explain how to operate the system and what your team can maintain." },
  { icon: GitBranch, title: "Ongoing technical support", description: "Agree on support, monitoring and improvements for the live system." },
];

export const customAiFaqs = [
  { question: "Can you integrate with our existing software?", answer: "We review APIs, webhooks, permissions and vendor restrictions before proposing an integration. Where access is limited, we discuss which steps your team can keep in its current workflow." },
  { question: "Do you build custom software or only use automation tools?", answer: "We build custom applications, APIs and backends, and use workflow tools where they fit. The choice depends on complexity, the systems you already operate and how the solution needs to be maintained." },
  { question: "Can AI agents perform tasks independently?", answer: "Yes, within agreed permissions and rules. We define what an agent can read or change, when it should stop and which actions need staff involvement." },
  { question: "Can we require human approval before certain actions?", answer: "Yes. A workflow can prepare an action for review, route it to an approver and wait for a decision before proceeding." },
  { question: "How do you handle errors and inaccurate AI responses?", answer: "We use approved sources, validate outputs where possible and test edge cases. Workflows can handle expected failures, log outcomes and route uncertain cases to staff." },
  { question: "How is sensitive business information handled?", answer: "We agree which data the system needs, where it can be processed and stored, and who can access it. Provider choices, retention and other requirements are reviewed for your project." },
  { question: "Who owns the solution after implementation?", answer: "Ownership and handover terms are agreed in writing before work starts. We specify what applies to custom code, documentation, accounts and third-party components." },
  { question: "How long does development take?", answer: "Timing depends on project scope, system access and testing. We agree milestones after reviewing your requirements, starting with the smallest useful release where appropriate." },
  { question: "How much does a custom solution cost?", answer: "We scope the work before quoting. Complexity, integrations, hosting, usage and agreed support can all affect the cost." },
  { question: "Do you provide ongoing support?", answer: "Yes, where agreed. The support scope can cover monitoring, maintenance, incident response and improvements after launch." },
];
