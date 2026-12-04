export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What services do you provide?",
    answer:
      "We provide end-to-end digital product development across website development, custom web applications and SaaS platforms, custom business software, UI/UX design, e-commerce development, SEO & search optimization, and ongoing maintenance & technical support.",
  },
  {
    question: "What types of projects do you accept?",
    answer:
      "We work on business websites, custom web applications, internal operations tools, customer portals, e-commerce stores, and complex website redesigns—whether starting from scratch or modernizing an existing system.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes. We partner with early-stage and growing startups to scope practical MVPs, design clean user interfaces, and build maintainable codebases that can scale without requiring an immediate rewrite.",
  },
  {
    question: "Can you develop custom web applications?",
    answer:
      "Yes. Custom web applications—including admin dashboards, client portals, booking systems, and API-connected business platforms—are a core part of our engineering work.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We audit your current site's UX, performance, and technical SEO, then redesign and rebuild it with modern architecture while preserving existing search equity and content.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "Our primary web stack centers on TypeScript, React.js, Next.js, Node.js, PostgreSQL, Tailwind CSS, Laravel, and Vue/Nuxt.js, alongside payment platforms like Stripe and Razorpay.",
  },
  {
    question: "How do you estimate project costs?",
    answer:
      "We estimate based on clear functional scope, technical complexity, integrations, and timeline after a short discovery call—providing transparent milestone breakdowns rather than vague ballpark numbers.",
  },
  {
    question: "How long does development take?",
    answer:
      "Focused marketing websites typically take 3–6 weeks, while custom web applications and e-commerce platforms range from 6–14+ weeks depending on integrations and workflow complexity.",
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. We offer ongoing maintenance and technical support covering dependency and security updates, performance monitoring, bug fixes, and incremental feature enhancements.",
  },
  {
    question: "How can we start a project?",
    answer:
      "Share your goals and requirements through the project inquiry form below. We will review your brief, schedule a direct technical discovery call, and outline a clear plan and estimate.",
  },
];
