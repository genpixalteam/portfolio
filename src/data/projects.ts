export interface ProjectCaseStudy {
  slug: string;
  isPlaceholder: boolean;
  name: string;
  category: string;
  industry: string;
  shortDescription: string;
  technologies: string[];
  mainFeatures: string[];
  contribution: string;
  challengesAddressed: string;
  solutionDelivered: string;
  measurableResults?: string[];
  liveUrl?: string;
  secondaryUrl?: { label: string; url: string };
  /** Paths under /public/projects/ */
  screenshots: {
    desktop?: string;
    mobile?: string;
    dashboard?: string;
  };
  caseStudy: {
    introduction: string;
    clientBackground: string;
    requirements: string[];
    challenges: string[];
    strategyAndPlanning: string;
    uiUxApproach: string;
    developmentImplementation: string;
    mainFunctionalities: string[];
  };
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "industry-mart",
    isPlaceholder: false,
    name: "IndustryMart.com – Industrial E-Commerce Platform",
    category: "E-Commerce Platform",
    industry: "Industrial Automation & B2B",
    shortDescription:
      "A full-featured online marketplace for industrial automation and electrical products serving OEMs, panel builders, system integrators, and maintenance teams across India.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Razorpay",
      "Google Tag Manager",
    ],
    mainFeatures: [
      "Dynamic category navigation and brand directory",
      "Homepage merchandising sections and product discovery",
      "Shopping cart, user accounts, and order tracking",
      "Razorpay payment integration (cards, UPI, RuPay)",
      "Seller tools, technical SEO, Open Graph, and Google Tag Manager",
    ],
    contribution:
      "End-to-end full-stack storefront development, payment integration, seller tools, SEO, and analytics",
    challengesAddressed:
      "Structuring a deep industrial catalog of automation and electrical components with fast navigation, multi-method Indian payment support, and B2B buyer clarity.",
    solutionDelivered:
      "Built the complete e-commerce storefront end to end with dynamic category/brand browsing, Razorpay checkout (cards, UPI, RuPay), order tracking, seller tools, and full SEO/GTM tracking.",
    liveUrl: "https://www.industry-mart.com",
    screenshots: {
      desktop: "/projects/industry-mart-v2-desktop.png",
      mobile: "/projects/industry-mart-v2-mobile.png",
    },
    caseStudy: {
      introduction:
        "IndustryMart.com is an industrial automation and electrical products marketplace serving OEMs, panel builders, system integrators, and maintenance teams across India.",
      clientBackground:
        "Industrial buyers need accurate part categorization, trusted brand directories, and reliable online checkout supporting both corporate cards and UPI/RuPay.",
      requirements: [
        "End-to-end storefront with dynamic category navigation and brand directory",
        "Homepage merchandising, cart, user accounts, and live order tracking",
        "Razorpay payment integration supporting cards, UPI, and RuPay",
        "Seller management tools and complete SEO / Open Graph / GTM setup",
      ],
      challenges: [
        "Organizing thousands of technical SKUs into intuitive category and brand paths",
        "Ensuring seamless checkout across cards, UPI, and RuPay on mobile and desktop",
      ],
      strategyAndPlanning:
        "Architected a structured catalog and merchandising system paired with modular account, order-tracking, and seller workflows.",
      uiUxApproach:
        "Designed high-clarity category menus, brand directories, and conversion-focused product and checkout pages tailored for procurement teams.",
      developmentImplementation:
        "Implemented the full storefront end to end including cart and account state, Razorpay payment webhooks, seller tools, structured metadata, Open Graph, and Google Tag Manager.",
      mainFunctionalities: [
        "Dynamic category navigation & brand directory",
        "Homepage merchandising & product search",
        "Cart, user accounts & order tracking",
        "Razorpay integration (cards, UPI, RuPay)",
        "Seller tools & SEO / GTM analytics",
      ],
    },
  },
  {
    slug: "fixsy",
    isPlaceholder: false,
    name: "Fixsy — Local Home Services Marketplace",
    category: "Multi-Portal SaaS Marketplace",
    industry: "Home Services & Marketplace",
    shortDescription:
      "A full-stack, multi-portal Canadian home-services marketplace (EN/FR) connecting homeowners with verified professionals across plumbing, electrical, cleaning, HVAC, and renovation.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Node.js",
      "Express 5",
      "Prisma 8",
      "PostgreSQL / PostGIS",
      "RabbitMQ",
      "Socket.IO",
      "Stripe Connect",
    ],
    mainFeatures: [
      "Three dedicated portals: Customer (EN/FR), Professional (EN/FR), and Admin Operations",
      "Dual booking workflows (urgent on-demand dispatch & scheduled bookings)",
      "Geospatial matching (PostGIS), dynamic IANA timezone resolution, and Google Maps / Leaflet",
      "Multi-revision quote negotiations, real-time status tracking, and Socket.IO in-app chat",
      "Stripe & Stripe Connect deposits, captures, Canadian tax calculation, wallets, payouts, and PDF invoices",
    ],
    contribution:
      "Monorepo architecture, three web portals, REST API, event-driven background worker, geospatial matching, and Stripe Connect financials",
    challengesAddressed:
      "Coordinating urgent and scheduled bookings across bilingual Canadian provinces with accurate geospatial matching, multi-rate tax calculations, quote negotiations, and marketplace payouts.",
    solutionDelivered:
      "Engineered a scalable npm Workspaces monorepo powering three Next.js 16 / React 19 portals backed by an Express 5 + Prisma 8 / PostGIS API, RabbitMQ worker, Socket.IO real-time messaging, and Stripe Connect.",
    liveUrl: "https://staging.fixsypro.com/",
    secondaryUrl: { label: "Professional Portal", url: "https://stagingpro.fixsypro.com/" },
    screenshots: {
      desktop: "/projects/fixsy-desktop.png",
      mobile: "/projects/fixsy-mobile.png",
      dashboard: "/projects/fixsy-pro-desktop.png",
    },
    caseStudy: {
      introduction:
        "Fixsy is a full-stack, multi-portal Canadian home-services marketplace connecting homeowners with verified local service professionals across plumbing, electrical, cleaning, HVAC, and home renovation.",
      clientBackground:
        "Operating across Canada in both English and French, Fixsy required unified customer booking, professional dispatch, and admin operations workflows with compliant multi-rate tax and payout handling.",
      requirements: [
        "Three dedicated web portals: Customer (EN/FR), Professional (EN/FR), and Admin Operations",
        "Dual booking modes: urgent on-demand dispatch and scheduled planned bookings",
        "Geospatial matching via PostGIS, Google Maps, Leaflet, and dynamic IANA timezone resolution",
        "Multi-revision quote negotiation, real-time tracking, Socket.IO chat, PDF invoices, and disputes",
        "Stripe & Stripe Connect deposits, captures, Canadian tax rates, pro wallets, payouts, and refunds",
      ],
      challenges: [
        "Maintaining transactional consistency across bookings, quote revisions, and multi-rate Canadian tax splits",
        "Delivering real-time dispatch, chat, email, and push notifications reliably via background queues",
      ],
      strategyAndPlanning:
        "Structured an npm Workspaces monorepo sharing validation schemas (Zod) and types across Next.js 16 portals, an Express 5 REST API (documented with Swagger/OpenAPI), and a RabbitMQ-backed worker.",
      uiUxApproach:
        "Built accessible Radix UI + Tailwind CSS v4 interfaces localized via next-intl (EN/FR) with TanStack Query, Zustand, and React Hook Form.",
      developmentImplementation:
        "Implemented Prisma 8 with PostgreSQL/PostGIS, Socket.IO real-time booking updates and chat, PDFKit automated invoices, Firebase Admin push notifications, Nodemailer/Pug emails, Pino logging, and Stripe Connect payouts.",
      mainFunctionalities: [
        "Customer, Professional & Admin portals (EN/FR)",
        "Urgent dispatch & scheduled booking workflows",
        "PostGIS geospatial matching & quote negotiation",
        "Socket.IO real-time tracking & in-app chat",
        "Stripe Connect wallets, taxes, payouts & PDF invoices",
      ],
    },
  },
  {
    slug: "krishiva-innovatives",
    isPlaceholder: false,
    name: "Krishiva Innovatives – Electrical & Solar Contracting",
    category: "Website Development",
    industry: "Electrical Engineering & Solar Energy",
    shortDescription:
      "A corporate website for a government-approved electrical contracting company showcasing HT/LT cable laying, solar plant commissioning, industrial green/brownfield projects, and AMC/ARC services.",
    technologies: [
      "React.js",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Google Tag / Ads",
      "Technical SEO",
    ],
    mainFeatures: [
      "Industrial electrical green & brownfield project showcase",
      "Solar plant installation and commissioning presentation",
      "HT/LT cable laying, residential wiring, and AMC/ARC service pages",
      "Google Reviews widget integration and conversion tracking (gtag)",
      "Responsive multi-device layout for desktop and mobile",
    ],
    contribution:
      "End-to-end website design, React/Vite frontend engineering, conversion tracking, and SEO setup",
    challengesAddressed:
      "Presenting specialized industrial electrical contracting, solar commissioning, and government-approved credentials clearly to commercial and industrial decision-makers.",
    solutionDelivered:
      "Built a fast, responsive corporate website highlighting core engineering services, mission/vision, and verified Google Reviews with lead-generation tracking.",
    liveUrl: "https://www.krishivainnovatives.com/",
    screenshots: {
      desktop: "/projects/krishiva-innovatives-v2-desktop.png",
      mobile: "/projects/krishiva-innovatives-v2-mobile.png",
    },
    caseStudy: {
      introduction:
        "Krishiva Innovatives is a government-approved electrical contracting company offering HT/LT cable laying, solar plant installation, residential wiring, and industrial electrical solutions.",
      clientBackground:
        "Krishiva Innovatives delivers industrial greenfield and brownfield electrical projects, engineering project management, AMC/ARC contracts, and solar commissioning.",
      requirements: [
        "Clear presentation of industrial electrical, solar, and AMC/ARC services",
        "Credibility-building layout with mission, vision, and verified client reviews",
        "Fast single-page React experience with Google Ads / gtag conversion tracking",
      ],
      challenges: [
        "Organizing technical electrical engineering and solar offerings into an approachable client journey",
        "Ensuring fast load speed and mobile readability for on-site project managers",
      ],
      strategyAndPlanning:
        "Structured the site around service clarity, government-approved contractor credibility, and direct inquiry conversion paths.",
      uiUxApproach:
        "Combined strong visual hierarchy with scannable service sections and integrated Google Reviews social proof.",
      developmentImplementation:
        "Built as a fast React + Vite SPA styled with Tailwind CSS, paired with Google Tag conversion tracking and responsive mobile layouts.",
      mainFunctionalities: [
        "Electrical engineering & solar service showcase",
        "Industrial green/brownfield & AMC/ARC capabilities",
        "Verified Google Reviews integration",
        "Google Tag conversion tracking & SEO metadata",
      ],
    },
  },
  {
    slug: "raaga-music-therapy",
    isPlaceholder: false,
    name: "Raaga Music Therapy",
    category: "Web Application / Wellness",
    industry: "Healthcare & Wellness",
    shortDescription:
      "A wellness platform rooted in Indian classical music and Raaga-based therapy, connecting users with structured programs, assessments, and practitioners.",
    technologies: ["PHP", "Laravel", "REST APIs", "JavaScript", "MySQL"],
    mainFeatures: [
      "Structured wellness program management",
      "Personalized wellness assessments",
      "Practitioner directory and management",
      "Appointment scheduling workflows",
      "Online payments, subscriptions, and REST API integration",
    ],
    contribution:
      "Platform architecture, assessment & scheduling workflows, subscription payments, and REST API integrations",
    challengesAddressed:
      "Combining personalized wellness assessments, practitioner scheduling, and recurring subscription access into one approachable platform.",
    solutionDelivered:
      "Delivered a cohesive web application connecting users with therapy content, certified practitioners, and structured wellness programs backed by REST APIs.",
    liveUrl: "https://raagamusictherapy.org/",
    screenshots: {
      desktop: "/projects/raaga-music-therapy-desktop.png",
      mobile: "/projects/raaga-music-therapy-mobile.png",
    },
    caseStudy: {
      introduction:
        "Raaga Music Therapy is a digital wellness platform based on Indian classical music and Raaga-based music therapy.",
      clientBackground:
        "The platform bridges traditional Raaga therapy knowledge with modern digital access, connecting individuals to curated therapy content and practitioners.",
      requirements: [
        "Personalized wellness assessment intake and recommendations",
        "Practitioner management and appointment scheduling",
        "Structured wellness program delivery",
        "Online payments, recurring subscriptions, and REST API connectivity",
      ],
      challenges: [
        "Translating personalized wellness assessments into clear program recommendations",
        "Coordinating practitioner availability with appointment booking and subscriptions",
      ],
      strategyAndPlanning:
        "Mapped user journeys from initial wellness assessment through practitioner booking and ongoing program access.",
      uiUxApproach:
        "Created a calm, accessible interface that guides visitors smoothly through assessments, program details, and appointment booking.",
      developmentImplementation:
        "Implemented wellness program management, assessment logic, practitioner scheduling, subscription billing, and REST API integrations.",
      mainFunctionalities: [
        "Wellness program management",
        "Personalized wellness assessments",
        "Practitioner management",
        "Appointment scheduling",
        "Online payments and subscriptions",
        "REST API integration",
      ],
    },
  },
  {
    slug: "findmy-jaguar",
    isPlaceholder: false,
    name: "Findmy Jaguar",
    category: "E-Commerce Platform",
    industry: "Automotive Retail",
    shortDescription:
      "A used luxury vehicle purchase e-commerce platform in South Africa built with Laravel and Vue (Nuxt.js) for fast vehicle discovery and buyer inquiries.",
    technologies: ["Laravel", "PHP", "Vue.js", "Nuxt.js", "MySQL"],
    mainFeatures: [
      "Vehicle inventory catalog with dynamic filtering",
      "Detailed vehicle specification and gallery pages",
      "Online purchase & inquiry workflows",
      "Responsive Nuxt.js storefront backed by Laravel APIs",
    ],
    contribution:
      "Full-stack e-commerce development using Laravel backend APIs and Vue / Nuxt.js frontend",
    challengesAddressed:
      "Delivering fast, SEO-friendly vehicle search and filtering for high-consideration automotive purchases across desktop and mobile.",
    solutionDelivered:
      "Built a responsive Nuxt.js storefront powered by a structured Laravel backend for real-time inventory browsing and lead capture.",
    liveUrl: "https://findmyjaguar.co.za/",
    screenshots: {
      desktop: "/projects/findmy-jaguar-desktop.png",
      mobile: "/projects/findmy-jaguar-mobile.png",
    },
    caseStudy: {
      introduction:
        "Findmy Jaguar is a used cars purchase e-commerce platform serving buyers in South Africa.",
      clientBackground:
        "Automotive buyers expect fast filtering, clear vehicle specifications, and trustworthy photography before submitting an inquiry or purchase request.",
      requirements: [
        "Fast, filterable used Jaguar vehicle catalog",
        "Server-rendered / SEO-friendly vehicle detail pages",
        "Laravel-powered inventory management and lead routing",
      ],
      challenges: [
        "Balancing rich vehicle imagery with fast page loads on mobile networks",
        "Keeping vehicle pricing and availability synchronized with backend inventory",
      ],
      strategyAndPlanning:
        "Paired a Laravel REST backend for inventory and inquiry management with a Vue / Nuxt.js frontend for responsive browsing and SEO.",
      uiUxApproach:
        "Designed clean vehicle listing cards, intuitive filter controls, and prominent buyer inquiry actions.",
      developmentImplementation:
        "Implemented Laravel API endpoints, database filtering, and Nuxt.js SSR/SPA views for smooth vehicle discovery.",
      mainFunctionalities: [
        "Used vehicle e-commerce catalog",
        "Multi-criteria vehicle search & filtering",
        "Vehicle detail galleries & specifications",
        "Buyer inquiry & purchase workflows",
      ],
    },
  },
  {
    slug: "findmy-landrover",
    isPlaceholder: false,
    name: "Findmy Landrover",
    category: "E-Commerce Platform",
    industry: "Automotive Retail",
    shortDescription:
      "A dedicated used Land Rover purchase e-commerce platform in South Africa engineered with Laravel and Vue (Nuxt.js).",
    technologies: ["Laravel", "PHP", "Vue.js", "Nuxt.js", "MySQL"],
    mainFeatures: [
      "Dedicated Land Rover inventory marketplace",
      "Advanced model, year, and price filtering",
      "High-resolution vehicle presentation",
      "Laravel API & Nuxt.js responsive storefront",
    ],
    contribution:
      "Full-stack e-commerce architecture with Laravel backend and Vue / Nuxt.js frontend",
    challengesAddressed:
      "Providing a tailored, fast-loading automotive purchase experience with accurate inventory filtering across mobile and desktop.",
    solutionDelivered:
      "Engineered a scalable Laravel + Nuxt.js e-commerce platform tailored for South African Land Rover buyers.",
    liveUrl: "https://www.findmylandrover.co.za/",
    screenshots: {
      desktop: "/projects/findmy-landrover-desktop.png",
      mobile: "/projects/findmy-landrover-mobile.png",
    },
    caseStudy: {
      introduction:
        "Findmy Landrover is a used cars purchase e-commerce platform in South Africa built with Laravel and Vue (Nuxt.js).",
      clientBackground:
        "Built to give South African Land Rover buyers a specialized, reliable online destination for browsing and purchasing pre-owned vehicles.",
      requirements: [
        "Specialized vehicle catalog with fast model and trim filtering",
        "Responsive mobile and desktop browsing experience",
        "Structured Laravel backend for inventory and buyer leads",
      ],
      challenges: [
        "Maintaining sub-second filter responsiveness across large vehicle inventories",
        "Ensuring clean search-engine indexation for individual vehicle listings",
      ],
      strategyAndPlanning:
        "Leveraged Laravel's structured API architecture together with Nuxt.js for fast rendering and consistent UI patterns.",
      uiUxApproach:
        "Streamlined vehicle comparison, clear specification layouts, and direct buyer conversion paths.",
      developmentImplementation:
        "Developed Laravel backend services, inventory search endpoints, and Nuxt.js frontend components.",
      mainFunctionalities: [
        "Used vehicle e-commerce storefront",
        "Dynamic model & price filtering",
        "Vehicle specification & media views",
        "Direct buyer inquiry handling",
      ],
    },
  },
  {
    slug: "kpj-travels",
    isPlaceholder: false,
    name: "KP&J Travels – Innova Taxi & Cab Rental",
    category: "Website Development",
    industry: "Travel & Transportation",
    shortDescription:
      "A local-SEO-optimized business website for an Ahmedabad taxi and cab rental service specializing in Innova and Innova Crysta local and outstation trips.",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Vercel", "Technical SEO"],
    mainFeatures: [
      "Vehicle showcase for Innova and Innova Crysta rentals",
      "Direct call-to-book and ride inquiry experience",
      "Local & outstation trip service presentation",
      "Search-optimized structure for Ahmedabad taxi keywords",
    ],
    contribution:
      "End-to-end design, frontend development, local SEO optimization, and deployment",
    challengesAddressed:
      "Making it effortless for mobile travelers in Ahmedabad to evaluate vehicle options and call or book a cab within seconds.",
    solutionDelivered:
      "Designed and built a fast, mobile-first business website tailored for local search visibility and immediate booking inquiries.",
    liveUrl: "https://kpjtravelagency.vercel.app/",
    screenshots: {
      desktop: "/projects/kpj-travels-vercel-desktop.png",
      mobile: "/projects/kpj-travels-vercel-mobile.png",
    },
    caseStudy: {
      introduction:
        "KP&J Travels is a business website for an Ahmedabad-based taxi and cab rental service specializing in Innova and Innova Crysta rentals.",
      clientBackground:
        "KP&J Travels serves local and outstation travelers in Ahmedabad and needed an online presence that converts search traffic into direct phone calls and bookings.",
      requirements: [
        "Clear presentation of Innova and Innova Crysta fleet and trip types",
        "Fast-loading mobile experience with prominent call and booking CTAs",
        "Local SEO targeting keywords such as 'Innova rental Ahmedabad', 'taxi service Ahmedabad', and 'outstation taxi Ahmedabad'",
      ],
      challenges: [
        "Standing out in competitive local search results for Ahmedabad cab rentals",
        "Ensuring instant usability for customers booking on mobile data connections",
      ],
      strategyAndPlanning:
        "Structured dedicated service messaging around local and outstation Innova rentals with semantic HTML and targeted local keywords.",
      uiUxApproach:
        "Built a clear, scannable layout with direct click-to-call and booking triggers visible without clutter.",
      developmentImplementation:
        "Developed a lightweight, responsive website deployed on Vercel for fast edge delivery and strong Core Web Vitals.",
      mainFunctionalities: [
        "Fleet & service showcase",
        "Local & outstation trip details",
        "Direct call & booking conversion flows",
        "Local SEO keyword architecture",
      ],
    },
  },
  {
    slug: "osla-agency",
    isPlaceholder: false,
    name: "Osla Agency",
    category: "Website & Platform Development",
    industry: "Marketing & Ad Analytics",
    shortDescription:
      "A web platform for a Marketing and Ad Analytics Agency built with Laravel, PHP, and jQuery to showcase agency capabilities and analytics services.",
    technologies: ["Laravel", "PHP", "jQuery", "JavaScript", "HTML5", "CSS3"],
    mainFeatures: [
      "Marketing & ad analytics agency web presence",
      "Interactive service & capability presentation",
      "Laravel & PHP server-rendered architecture",
      "Responsive client inquiry workflows",
    ],
    contribution:
      "Full-stack web development using Laravel, PHP, and jQuery",
    challengesAddressed:
      "Communicating data-driven marketing and ad analytics services clearly while maintaining fast, reliable page delivery.",
    solutionDelivered:
      "Built a clean, responsive agency platform powered by Laravel/PHP with interactive jQuery enhancements.",
    liveUrl: "https://oslaagency.com/",
    screenshots: {
      desktop: "/projects/osla-agency-desktop.png",
      mobile: "/projects/osla-agency-mobile.png",
    },
    caseStudy: {
      introduction:
        "Osla Agency is a digital platform for a Marketing and Ad Analytics Agency.",
      clientBackground:
        "Osla Agency provides marketing and advertising analytics services and required a professional web platform to present its offerings and capture client leads.",
      requirements: [
        "Professional agency website highlighting marketing and ad analytics",
        "Reliable Laravel/PHP backend structure",
        "Interactive frontend behaviors and responsive layout across devices",
      ],
      challenges: [
        "Presenting analytics-focused services in a clear, accessible layout",
        "Ensuring smooth responsiveness across desktop and mobile viewports",
      ],
      strategyAndPlanning:
        "Structured service pages and agency positioning around measurable marketing outcomes and clear inquiry paths.",
      uiUxApproach:
        "Balanced clean editorial sections with interactive UI elements built using jQuery.",
      developmentImplementation:
        "Implemented using Laravel and PHP for routing and backend logic paired with jQuery and responsive CSS.",
      mainFunctionalities: [
        "Agency service showcase",
        "Interactive UI components",
        "Responsive multi-device layout",
        "Client inquiry handling",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
