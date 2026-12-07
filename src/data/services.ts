export interface ServiceCategory {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  businessBenefit: string;
  idealFor: string;
  offerings: string[];
  deliverables: string[];
  visualType: "browser" | "dashboard" | "architecture" | "wireframe" | "commerce" | "support" | "seo";
}

export const services: ServiceCategory[] = [
  {
    slug: "website-development",
    code: "01",
    title: "Website Development",
    shortTitle: "Websites",
    summary:
      "Fast, responsive, search-ready websites built to establish credibility and convert visitors into inquiries.",
    businessBenefit:
      "Establishes strong market positioning with fast load times, clear messaging, and straightforward content updates.",
    idealFor: "Growing businesses, B2B firms, studios, and product launches.",
    offerings: [
      "Business Websites",
      "Corporate Websites",
      "Portfolio Websites",
      "Landing Pages",
      "E-commerce Websites",
      "CMS-Based Websites",
      "Custom Website Development",
    ],
    deliverables: [
      "Responsive multi-device implementation",
      "Technical SEO & structured metadata",
      "CMS integration or structured content schemas",
      "Core Web Vitals optimization",
    ],
    visualType: "browser",
  },
  {
    slug: "web-application-development",
    code: "02",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    summary:
      "Interactive, mobile-ready web applications, SaaS/MVP platforms, and customer portals engineered for daily operational reliability.",
    businessBenefit:
      "Streamlines customer self-service, centralizes operations, and scales reliably as your user base grows.",
    idealFor: "SaaS founders, service platforms, and multi-user portals.",
    offerings: [
      "Custom Web Applications",
      "SaaS Platforms",
      "Admin Dashboards",
      "Customer Portals",
      "Business Management Systems",
      "Booking and Reservation Systems",
      "API Integrations",
    ],
    deliverables: [
      "Role-based authentication & permissions",
      "Interactive dashboards & reporting views",
      "REST / GraphQL APIs & third-party webhooks",
      "Automated testing & deployment pipeline",
    ],
    visualType: "dashboard",
  },
  {
    slug: "custom-software-development",
    code: "03",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Tailored internal tools, workflow automation, and database-driven systems that eliminate manual bottlenecks.",
    businessBenefit:
      "Reduces repetitive manual work, connects disconnected tools, and gives teams software built around their exact process.",
    idealFor: "Operations-heavy teams, logistics, finance, and scaling companies.",
    offerings: [
      "Business Software",
      "Internal Management Tools",
      "Workflow Automation",
      "Database-Driven Applications",
      "Enterprise Software Solutions",
      "Third-Party Integrations",
    ],
    deliverables: [
      "System architecture & relational data modeling",
      "Automated background jobs & data sync",
      "Legacy system integration & migration",
      "System and handover documentation",
    ],
    visualType: "architecture",
  },
  {
    slug: "ui-ux-design",
    code: "04",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    summary:
      "Research-backed wireframing, interface systems, and interactive prototypes designed for clarity and usability.",
    businessBenefit:
      "Reduces user friction, shortens onboarding, and ensures engineering builds from validated interface blueprints.",
    idealFor: "New digital products, complex workflows, and website redesigns.",
    offerings: [
      "Website UI/UX Design",
      "Web Application Design",
      "Wireframing",
      "Prototyping",
      "Responsive Interface Design",
      "User Experience Improvements",
    ],
    deliverables: [
      "User flows & information architecture",
      "Interactive clickable prototypes",
      "Reusable design tokens & component library",
      "Accessibility & contrast verification",
    ],
    visualType: "wireframe",
  },
  {
    slug: "ecommerce-development",
    code: "05",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    summary:
      "Custom online stores and headless commerce experiences with reliable checkout, inventory, and order workflows.",
    businessBenefit:
      "Improves conversion rates with fast product browsing, streamlined checkout, and clean back-office order control.",
    idealFor: "D2C brands, B2B catalogs, and specialized retail businesses.",
    offerings: [
      "Online Stores",
      "Custom Shopping Experiences",
      "Payment Gateway Integration",
      "Product Management",
      "Order Management",
      "E-commerce Customization",
    ],
    deliverables: [
      "Custom storefront & product filtering",
      "Secure payment & tax/shipping integration",
      "Inventory & order management workflows",
      "Mobile-first checkout optimization",
    ],
    visualType: "commerce",
  },
  {
    slug: "maintenance-technical-support",
    code: "06",
    title: "Maintenance & Technical Support",
    shortTitle: "Support",
    summary:
      "Proactive monitoring, security patching, bug resolution, and continuous feature evolution for live products.",
    businessBenefit:
      "Protects uptime, prevents technical debt accumulation, and keeps your digital systems reliable as dependencies evolve.",
    idealFor: "Live websites, production SaaS apps, and teams without full-time DevOps.",
    offerings: [
      "Website Maintenance",
      "Application Maintenance",
      "Bug Fixing",
      "Performance Optimization",
      "Security Updates",
      "Feature Enhancements",
      "Ongoing Technical Support",
    ],
    deliverables: [
      "Scheduled dependency & security updates",
      "Performance audits & database tuning",
      "Priority bug triage & resolution",
      "Incremental feature sprints",
    ],
    visualType: "support",
  },
  {
    slug: "seo-services",
    code: "07",
    title: "SEO & Search Optimization",
    shortTitle: "SEO Services",
    summary:
      "Technical SEO, local search optimization, structured schema markup, and Core Web Vitals engineering to grow qualified organic traffic.",
    businessBenefit:
      "Improves search rankings for high-intent customer keywords and turns organic website visits into measurable business inquiries.",
    idealFor: "Local service businesses, e-commerce stores, and B2B platforms.",
    offerings: [
      "Technical SEO Audits & Fixes",
      "Local SEO & Google Business Optimization",
      "On-Page SEO & Keyword Architecture",
      "Structured Data & Schema Markup",
      "Core Web Vitals & Speed Optimization",
      "Google Tag Manager & Analytics Setup",
      "E-Commerce Product & Category SEO",
    ],
    deliverables: [
      "Full technical & indexation audit",
      "Semantic metadata, Open Graph & XML sitemaps",
      "Local keyword targeting & landing page structure",
      "GA4, Search Console & conversion tracking setup",
    ],
    visualType: "seo",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return services.find((service) => service.slug === slug);
}
