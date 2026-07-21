import { ROUTES } from "./routes";

export type ProjectStatus = "live" | "ongoing" | "archived" | "concept";

export type ProjectSummary = {
  slug: string;
  title: string;
  client?: string;
  excerpt: string;
  descriptor: string;
  year: number;
  status: ProjectStatus;
  role: string;
  categories: string[];
  industries: string[];
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  featured: boolean;
  accentColor?: string;
};

export const PROJECTS: ProjectSummary[] = [
  {
    slug: "sbx",
    title: "SBX",
    client: "Revision3",
    descriptor: "Crypto iGaming Platform",
    excerpt:
      "Joined while the product team was still small and helped build core player experiences—sports betting, in-platform chat, and player tiers—as the org grew from 7 to 50.",
    year: 2024,
    status: "live",
    role: "Full-Stack Product Engineer",
    categories: ["Product Engineering", "Full-Stack"],
    industries: ["iGaming"],
    technologies: ["React", "TypeScript", "Node.js"],
    thumbnail: "/images/work/sbx/01.png",
    gallery: [
      "/images/work/sbx/02.png",
      "/images/work/sbx/03.png",
      "/images/work/sbx/04.png",
      "/images/work/sbx/05.png",
      "/images/work/sbx/06.png",
      "/images/work/sbx/07.png",
      "/images/work/sbx/08.png",
      "/images/work/sbx/09.png",
      "/images/work/sbx/10.png",
    ],
    featured: true,
    accentColor: "#C7FF3E",
  },
  {
    slug: "chatsi",
    title: "Chatsi AI",
    descriptor: "AI Customer Support Platform",
    excerpt:
      "Built AI-enabled chat experiences across the customer widget, admin portal, training workflows, and multi-tenant analytics planning.",
    year: 2025,
    status: "ongoing",
    role: "Product Engineer",
    categories: ["AI & Automation", "Product Engineering"],
    industries: ["AI", "SaaS"],
    technologies: ["Next.js", "TypeScript", "AI"],
    thumbnail: "/images/work/chatsi/01.jpg",
    gallery: [
      "/images/work/chatsi/02.jpg",
      "/images/work/chatsi/03.jpg",
      "/images/work/chatsi/04.jpg",
      "/images/work/chatsi/05.png",
      "/images/work/chatsi/06.png",
    ],
    featured: true,
  },
  {
    slug: "ourmoneymarket",
    title: "OurMoneyMarket",
    descriptor: "Fintech Customer Portal",
    excerpt:
      "Next.js portal development with Salesforce API integration for customer-facing financial workflows.",
    year: 2024,
    status: "live",
    role: "Frontend Engineer",
    categories: ["Frontend", "Platforms"],
    industries: ["Fintech"],
    technologies: ["Next.js", "Salesforce API", "TypeScript"],
    thumbnail: "/images/work/ourmoneymarket/01.png",
    gallery: ["/images/work/ourmoneymarket/02.png", "/images/work/ourmoneymarket/03.png"],
    featured: true,
  },
  {
    slug: "iress",
    title: "Iress",
    client: "Iress",
    descriptor: "Interactive Engineering Project",
    excerpt:
      "React and TypeScript interactive tooling with command parsing, validation, and real-time feedback for financial-services engineering.",
    year: 2023,
    status: "archived",
    role: "Full-Stack Developer",
    categories: ["Frontend", "Full-Stack"],
    industries: ["Fintech"],
    technologies: ["React", "TypeScript", "Webpack"],
    thumbnail: "/images/work/iress/01.png",
    gallery: [
      "/images/work/iress/02.png",
      "/images/work/iress/03.jpg",
      "/images/work/iress/04.png",
      "/images/work/iress/05.png",
      "/images/work/iress/06.png",
      "/images/work/iress/07.png",
    ],
    featured: true,
  },
  {
    slug: "hangtimegear",
    title: "Hangtime Gear",
    descriptor: "Shopify Performance Optimization",
    excerpt:
      "Audited and rebuilt a Shopify storefront for performance—cutting plugins, cleaning assets, and lifting Core Web Vitals from 16 to 40.",
    year: 2023,
    status: "live",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Fitness", "Retail"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/hangtimegear/02.webp",
    gallery: [
      "/images/work/hangtimegear/03.jpg",
      "/images/work/hangtimegear/04.png",
      "/images/work/hangtimegear/05.png",
      "/images/work/hangtimegear/06.png",
    ],
    featured: true,
  },
  {
    slug: "fitcover",
    title: "Fitcover",
    descriptor: "Commerce Storefront",
    excerpt:
      "Polished Shopify frontend execution for a fitness brand—theme systems, conversion-focused UX, and maintainable section architecture.",
    year: 2024,
    status: "live",
    role: "Shopify Developer",
    categories: ["Commerce", "Frontend"],
    industries: ["Fitness"],
    technologies: ["Shopify", "Liquid", "SCSS"],
    thumbnail: "/images/work/fitcover/01.png",
    gallery: ["/images/work/fitcover/02.png"],
    featured: true,
  },
  {
    slug: "sympl",
    title: "Sympl",
    descriptor: "Configurable Business Dashboards",
    excerpt:
      "Dashboard development and drag-and-drop landing-page modules with user-configurable interface behavior.",
    year: 2023,
    status: "live",
    role: "Frontend Engineer",
    categories: ["Product Engineering", "Frontend"],
    industries: ["SaaS"],
    technologies: ["React", "TypeScript"],
    thumbnail: "/images/work/sympl/01.png",
    gallery: ["/images/work/sympl/02.png", "/images/work/sympl/03.png"],
    featured: false,
  },
  {
    slug: "intimaterose",
    title: "Intimate Rose",
    descriptor: "Commerce Experience",
    excerpt:
      "Shopify storefront craft focused on clear product storytelling, responsive layouts, and conversion-aware UX.",
    year: 2023,
    status: "live",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Healthcare", "Retail"],
    technologies: ["Shopify", "Liquid"],
    thumbnail: "/images/work/intimaterose/01.webp",
    gallery: ["/images/work/intimaterose/02.webp", "/images/work/intimaterose/03.webp"],
    featured: false,
  },
  {
    slug: "abakada",
    title: "Abakada",
    descriptor: "Streetwear Shopify Storefront",
    excerpt:
      "Shopify consultation and storefront optimisation for a Filipino streetwear brand—clarifying theme structure, reducing buying friction, and preparing the shop for collection drops.",
    year: 2024,
    status: "archived",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Retail"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/abakada/01.jpg",
    gallery: [
      "/images/work/abakada/02.jpg",
      "/images/work/abakada/03.jpg",
      "/images/work/abakada/04.jpg",
    ],
    featured: false,
  },
  {
    slug: "agedandcharred",
    title: "Aged & Charred",
    descriptor: "Premium Cocktail Commerce",
    excerpt:
      "Home and product page redesigns plus storefront optimisation for a craft-cocktail brand—sharper storytelling, clearer kits, and smoother paths to purchase.",
    year: 2023,
    status: "archived",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Retail"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/agedandcharred/01.webp",
    gallery: [
      "/images/work/agedandcharred/02.webp",
      "/images/work/agedandcharred/03.webp",
      "/images/work/agedandcharred/04.webp",
    ],
    featured: false,
  },
  {
    slug: "connexiocloud",
    title: "ConneXio Cloud",
    descriptor: "Omnichannel CRM Platform",
    excerpt:
      "Built reusable organisation packages and a shared design system so multiple product portals could ship consistent UI faster inside a monorepo.",
    year: 2022,
    status: "archived",
    role: "Frontend Engineer",
    categories: ["Platforms", "Frontend"],
    industries: ["SaaS"],
    technologies: ["React", "Node.js", "Webpack"],
    thumbnail: "/images/work/connexiocloud/01.png",
    gallery: [],
    featured: false,
  },
  {
    slug: "cpucoin",
    title: "CPUcoin",
    descriptor: "Decentralised Compute Tools",
    excerpt:
      "Delivered an image-generation portal, Go automation scripts, and a lightweight React-inspired UI approach for a hybrid decentralised computing platform.",
    year: 2021,
    status: "archived",
    role: "Full-Stack Developer",
    categories: ["Platforms", "Frontend"],
    industries: ["Web3"],
    technologies: ["React", "Go", "Node.js"],
    thumbnail: "/images/work/cpucoin/01.png",
    gallery: [
      "/images/work/cpucoin/02.png",
      "/images/work/cpucoin/03.png",
      "/images/work/cpucoin/04.png",
    ],
    featured: false,
  },
  {
    slug: "equilibrium",
    title: "Equilibrium",
    descriptor: "WordPress Platform Rebuild",
    excerpt:
      "Modernised Equilibrium's publishing stack with custom themes, plugins, structured content types, and a full legacy site plus MySQL migration.",
    year: 2020,
    status: "archived",
    role: "WordPress Developer",
    categories: ["Platforms"],
    industries: ["SaaS"],
    technologies: ["WordPress", "PHP", "MySQL"],
    thumbnail: "/images/work/equilibrium/01.png",
    gallery: [
      "/images/work/equilibrium/02.png",
      "/images/work/equilibrium/03.png",
      "/images/work/equilibrium/04.png",
      "/images/work/equilibrium/05.png",
      "/images/work/equilibrium/06.png",
      "/images/work/equilibrium/07.png",
      "/images/work/equilibrium/08.png",
    ],
    featured: false,
  },
  {
    slug: "lxtoto",
    title: "LXTeam",
    descriptor: "Lotto Hong Kong Raffle App",
    excerpt:
      "Built and modernised a Next.js raffle application for LXTeam—shipping the Lotto Hong Kong product experience, fixing production issues, upgrading the framework, and migrating tooling to Biome.",
    year: 2025,
    status: "archived",
    role: "Product Engineer",
    categories: ["Product Engineering", "Frontend"],
    industries: ["iGaming"],
    technologies: ["Next.js", "TypeScript", "Supabase"],
    thumbnail: "/images/work/lxtoto/01.jpg",
    gallery: ["/images/work/lxtoto/02.png"],
    featured: false,
  },
  {
    slug: "netcare",
    title: "Netcare",
    descriptor: "Healthcare Network Website",
    excerpt:
      "Implemented hospital and network pages for a major South African healthcare provider—turning designs into clear, publishable frontend experiences across a large facility hierarchy.",
    year: 2019,
    status: "archived",
    role: "Frontend Developer",
    categories: ["Frontend"],
    industries: ["Healthcare"],
    technologies: [".NET", "JavaScript", "SASS"],
    thumbnail: "/images/work/netcare/01.png",
    gallery: ["/images/work/netcare/02.png", "/images/work/netcare/03.png"],
    featured: false,
  },
  {
    slug: "palazzo-flower",
    title: "Palazzo Flower",
    descriptor: "Luxury Floral Ecommerce",
    excerpt:
      "Modernised a premium floral Shopify store with Minimog, product-page optimisation, multi-store design, and an Online Store 1.0 to 2.0 upgrade.",
    year: 2023,
    status: "archived",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Retail"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/palazzo-flower/01.avif",
    gallery: [],
    featured: false,
  },
  {
    slug: "runpacers",
    title: "Pacers Running",
    descriptor: "Specialty Running Retail",
    excerpt:
      "Refreshed Pacers Running's Shopify storefront with a stronger home experience, Google Analytics, and an Online Store 2.0 migration for section-based merchandising.",
    year: 2023,
    status: "archived",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Retail", "Fitness"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/runpacers/01.webp",
    gallery: ["/images/work/runpacers/02.webp", "/images/work/runpacers/03.webp"],
    featured: false,
  },
  {
    slug: "tweekit",
    title: "TweekIT",
    descriptor: "Media Conversion Portal",
    excerpt:
      "Shipped TweekIT's main portal, a lightweight frameworkless landing page, and documentation so developers could convert media for AI and automation workflows.",
    year: 2022,
    status: "archived",
    role: "Frontend Engineer",
    categories: ["Product Engineering", "Frontend"],
    industries: ["AI", "SaaS"],
    technologies: ["React", "Go", "Node.js"],
    thumbnail: "/images/work/tweekit/01.png",
    gallery: ["/images/work/tweekit/02.png"],
    featured: false,
  },
  {
    slug: "wasimil",
    title: "WASIMIL",
    descriptor: "Hotel Operations Platform",
    excerpt:
      "Delivered Wasimil's WordPress marketing site and a Material UI React hotel-management app—giving the hospitality product both a public brand surface and day-to-day operations tooling.",
    year: 2021,
    status: "archived",
    role: "Full-Stack Developer",
    categories: ["Product Engineering", "Frontend"],
    industries: ["Hospitality"],
    technologies: ["React", "WordPress", "Material UI"],
    thumbnail: "/images/work/wasimil/01.png",
    gallery: ["/images/work/wasimil/02.png", "/images/work/wasimil/03.png"],
    featured: false,
  },
  {
    slug: "yandaaboriginalart",
    title: "Yanda Aboriginal Art",
    descriptor: "Indigenous Art Gallery Commerce",
    excerpt:
      "Refreshed Yanda Aboriginal Art's Shopify storefront with a stronger homepage, analytics, and an Online Store 2.0 migration for culturally significant artwork merchandising.",
    year: 2023,
    status: "archived",
    role: "Shopify Developer",
    categories: ["Commerce"],
    industries: ["Retail"],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    thumbnail: "/images/work/yandaaboriginalart/01.webp",
    gallery: [
      "/images/work/yandaaboriginalart/02.webp",
      "/images/work/yandaaboriginalart/03.webp",
      "/images/work/yandaaboriginalart/04.webp",
    ],
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const CAPABILITIES = [
  {
    id: "product-engineering",
    index: "01",
    title: "Product Engineering",
    description:
      "End-to-end product development for customer-facing applications and internal systems—from unclear requirements to shipped, maintainable software.",
    tags: ["SaaS", "Dashboards", "Design systems", "APIs"],
    projects: ["chatsi", "sbx", "ourmoneymarket"],
  },
  {
    id: "frontend-systems",
    index: "02",
    title: "Frontend Systems",
    description:
      "High-quality React and Next.js interfaces designed for performance, accessibility, and long-term maintainability.",
    tags: ["React", "Next.js", "TypeScript", "Motion"],
    projects: ["ourmoneymarket", "iress", "sympl"],
  },
  {
    id: "ai-automation",
    index: "03",
    title: "AI & Automation",
    description:
      "Practical AI-enabled features and workflows that improve how users or teams get work done—with human approval and fallback states.",
    tags: ["Chat UX", "Training data", "Multi-tenant", "Observability"],
    projects: ["chatsi"],
  },
  {
    id: "shopify-commerce",
    index: "04",
    title: "Shopify & Commerce",
    description:
      "Storefronts, theme systems, and performance work focused on conversion, clarity, and removable complexity.",
    tags: ["Shopify OS 2", "Liquid", "Performance", "Metafields"],
    projects: ["hangtimegear", "fitcover", "intimaterose"],
  },
  {
    id: "custom-platforms",
    index: "05",
    title: "Custom Platforms",
    description:
      "Systems that connect applications, third-party services, data, and internal workflows without unnecessary ceremony.",
    tags: ["Salesforce", "GraphQL", "PostgreSQL", "Integrations"],
    projects: ["ourmoneymarket", "sbx", "sympl"],
  },
] as const;

export const EXPERIENCE_PROOF = [
  {
    label: "10 years building production products",
    href: ROUTES.about,
  },
  {
    label: "7 → 50 team growth during the SBX engagement",
    href: ROUTES.project("sbx"),
  },
  {
    label: "Frontend, backend, commerce, AI, and integrations for international clients",
    href: ROUTES.work,
  },
] as const;

export const INDUSTRIES = [
  "Fintech",
  "iGaming",
  "AI",
  "E-commerce",
  "SaaS",
  "Healthcare",
  "Fitness",
  "Retail",
  "Web3",
  "Hospitality",
] as const;

export const HOW_I_WORK = [
  "Understand the real problem first",
  "Make complexity visible",
  "Build the smallest durable system",
  "Communicate decisions clearly",
  "Improve the product after launch",
] as const;

export const CAREER_CHAPTERS = [
  {
    title: "Graphic-design foundation",
    body: "I started in design. That still shapes how I judge hierarchy, spacing, and whether an interface feels usable.",
  },
  {
    title: "Transition into frontend",
    body: "Moving into engineering meant learning to ship interfaces that hold up under real product constraints—not just look finished in a mockup.",
  },
  {
    title: "Full-stack and product ownership",
    body: "I took on APIs, integrations, and system decisions so the frontend was never isolated from how the product actually works.",
  },
  {
    title: "Startup and team growth",
    body: "At SBX I worked while the team scaled from roughly 7 to 50 people—building shared patterns as scope and headcount grew.",
  },
  {
    title: "Current focus",
    body: "AI-enabled products, automation, frontend systems, and usable software that survives contact with real users.",
  },
] as const;

export const SKILL_GROUPS = [
  {
    title: "Product and Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Design systems",
      "Testing",
      "Motion",
    ],
  },
  {
    title: "Backend and Data",
    skills: ["Node.js", "NestJS", "PostgreSQL", "Supabase", "Prisma", "GraphQL", "REST"],
  },
  {
    title: "Commerce and Content",
    skills: ["Shopify", "Liquid", "Hydrogen", "Contentful", "Sanity", "Strapi"],
  },
  {
    title: "Platform and Delivery",
    skills: ["Vercel", "AWS", "Docker", "CI/CD", "Analytics"],
  },
] as const;

export const INQUIRE_REASONS = [
  { value: "full-time", label: "Full-time role" },
  { value: "contract", label: "Contract project" },
  { value: "collaboration", label: "Product collaboration" },
  { value: "consulting", label: "Technical consulting" },
  { value: "other", label: "Other" },
] as const;
