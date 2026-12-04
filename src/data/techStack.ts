export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

/**
 * Technologies actively used across Genpixel's delivered projects.
 */
export const techStack: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    description: "Accessible, responsive interfaces across web and mobile viewports.",
    items: [
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Radix UI",
      "jQuery",
      "HTML5 / CSS3",
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    description: "Modern reactive UI frameworks, state management, and validation.",
    items: [
      "Next.js",
      "React.js",
      "Vue.js",
      "Nuxt.js",
      "TanStack Query",
      "Zustand",
      "Zod & React Hook Form",
    ],
  },
  {
    id: "backend",
    label: "Backend & Real-Time",
    description: "Reliable APIs, background workers, queues, and real-time messaging.",
    items: [
      "Node.js",
      "Express",
      "PHP",
      "Laravel",
      "REST / OpenAPI",
      "RabbitMQ",
      "Socket.IO",
    ],
  },
  {
    id: "databases",
    label: "Databases & Geospatial",
    description: "Structured relational storage, ORMs, and geospatial querying.",
    items: ["PostgreSQL", "PostGIS", "MySQL", "Prisma ORM", "Redis"],
  },
  {
    id: "cms-commerce",
    label: "Payments & Integrations",
    description: "Marketplace payouts, gateways, maps, CRM, and notifications.",
    items: [
      "Stripe & Stripe Connect",
      "Razorpay (UPI / Cards)",
      "HubSpot CRM",
      "Google Maps & Leaflet",
      "Firebase & Nodemailer",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Deployment",
    description: "Monorepos, edge delivery, process management, and hosting.",
    items: ["Vercel", "Cloudflare Workers", "AWS", "PM2", "npm Workspaces"],
  },
  {
    id: "tools",
    label: "SEO & Engineering Tools",
    description: "Analytics, localization, PDF generation, and quality tooling.",
    items: [
      "Technical & Local SEO",
      "Google Tag Manager",
      "next-intl (i18n)",
      "PDFKit",
      "Git & Postman",
    ],
  },
];
