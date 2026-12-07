export interface NavItem {
  label: string;
  href: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const company = {
  name: "GenPixel",
  legalName: "GenPixel Software Studio",
  tagline: "Engineering Reliable Web Platforms & Custom Software.",
  altTagline: "We Design, Build & Maintain Software That Moves Your Business.",
  heroDescription:
    "We partner with businesses to design and build dependable websites, mobile-ready web applications, SaaS MVPs, and custom software.",
  aboutHeadline: "Good Technology Starts With Understanding What Matters.",
  aboutSummary:
    "GenPixel is an independent team of software engineers and web developers partnering directly with businesses to design, engineer, and maintain reliable digital products.",
  aboutPhilosophy: [
    "We work directly with founders, product owners, and operations teams—without layers of account managers translating technical decisions.",
    "Every engagement starts with understanding your business constraints, user workflows, and long-term maintenance needs before writing a single line of code.",
    "We favor clean architecture, maintainable codebases, and measurable performance over short-lived visual gimmicks.",
  ],
  location: "Remote-First Engineering Team",
  contact: {
    email: "genpixalteam@gmail.com",
    phone: "+91 8128464988 / +91 8866164138",
    phones: ["+91 8128464988", "+91 8866164138"],
    whatsappUrl: "",
    linkedinUrl: "",
    githubUrl: "",
    xUrl: "",
    isPlaceholder: false,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  studioMetrics: [
    { value: "8+", label: "Production Platforms Shipped" },
    { value: "Direct", label: "Engineer-to-Client Access" },
    { value: "< 24h", label: "Discovery Response SLA" },
  ],
  whyChooseUs: [
    {
      id: "direct-access",
      number: "01",
      title: "Direct communication with engineers",
      description:
        "You speak directly with the developers architecting and writing your software—faster decisions, zero lost context.",
    },
    {
      id: "custom-fit",
      number: "02",
      title: "Built around your actual requirements",
      description:
        "Custom software and websites engineered for your specific workflows instead of forcing your business into rigid templates.",
    },
    {
      id: "maintainable-code",
      number: "03",
      title: "Structured, maintainable codebases",
      description:
        "Clean TypeScript, clear documentation, and modular architecture so your product can evolve without costly rewrites.",
    },
    {
      id: "performance-first",
      number: "04",
      title: "Performance & responsiveness by default",
      description:
        "Fast initial loads, accessible markup, and intentional mobile layouts treated as core engineering requirements.",
    },
    {
      id: "transparent-process",
      number: "05",
      title: "Transparent milestones & delivery",
      description:
        "Clear scope, staged previews, and predictable weekly progress so you always know what is built and what comes next.",
    },
    {
      id: "post-launch",
      number: "06",
      title: "Reliable post-launch support",
      description:
        "Ongoing maintenance, security updates, and iterative feature enhancements long after initial deployment.",
    },
  ] satisfies WhyChooseItem[],
} as const;
