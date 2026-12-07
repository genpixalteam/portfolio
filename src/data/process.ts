export interface ScrollytellingStage {
  id: string;
  number: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const scrollytellingStages: ScrollytellingStage[] = [
  {
    id: "discover-design",
    number: "01",
    label: "Stage 01 — Discover & Design",
    headline: "Great digital products begin with understanding the problem.",
    description:
      "We focus on understanding business requirements and designing digital experiences around real user needs.",
    highlights: ["Business Goals", "Clear User Journey", "Visual Prototype"],
  },
  {
    id: "engineer-develop",
    number: "02",
    label: "Stage 02 — Engineer & Develop",
    headline: "Behind every great experience is reliable engineering.",
    description:
      "We develop structured, scalable, and maintainable software solutions using the right technologies.",
    highlights: ["Customer Interface", "Business Rules", "Secure Data", "Tool Integrations"],
  },
  {
    id: "build-products",
    number: "03",
    label: "Stage 03 — Build Digital Products",
    headline: "From websites to complex business applications.",
    description:
      "We turn ideas and requirements into functional digital products that solve real business challenges.",
    highlights: ["Websites", "Client Portals", "Mobile Experiences"],
  },
  {
    id: "launch-grow",
    number: "04",
    label: "Stage 04 — Launch & Grow",
    headline: "Built for reliability and long-term growth.",
    description:
      "We deliver, deploy, and support solutions that help businesses move forward.",
    highlights: ["Smooth Launch", "Fast & Search-Ready", "Ongoing Support"],
  },
];

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discovery & Requirements",
    summary:
      "Understanding the business, target audience, objectives, and project requirements before scoping technical decisions.",
    outputs: ["Stakeholder interviews", "Functional specification", "Success criteria"],
  },
  {
    number: "02",
    title: "Planning & Architecture",
    summary:
      "Defining the project scope, structure, functionality, data models, and technical direction.",
    outputs: ["System architecture", "Database & API schema", "Milestone roadmap"],
  },
  {
    number: "03",
    title: "UI/UX Design",
    summary:
      "Designing intuitive, responsive, and visually polished interfaces built around clear user journeys.",
    outputs: ["Wireframes", "Design system tokens", "Interactive prototypes"],
  },
  {
    number: "04",
    title: "Development",
    summary:
      "Building the website or software using appropriate technologies with clean, maintainable code.",
    outputs: ["Frontend & backend modules", "API integrations", "Staging previews"],
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    summary:
      "Testing functionality, responsiveness, performance, accessibility, and edge-case reliability.",
    outputs: ["Cross-device QA", "Performance profiling", "Security & validation checks"],
  },
  {
    number: "06",
    title: "Deployment & Launch",
    summary:
      "Deploying the final product to production infrastructure and verifying DNS, SSL, analytics, and uptime.",
    outputs: ["Zero-downtime release", "SEO & metadata check", "Handover documentation"],
  },
  {
    number: "07",
    title: "Maintenance & Support",
    summary:
      "Supporting ongoing improvements, dependency maintenance, monitoring, and technical updates.",
    outputs: ["Security & package updates", "Performance tuning", "Feature iterations"],
  },
];
