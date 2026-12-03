/** Case study copy per project slug, drafted from clients/<slug>/ (overview, major features, impact, tech stack). */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Wording not yet approved by the person quoted: shown with a "Draft" tag. */
  draft?: boolean;
};

export type CaseStudy = {
  problem: string;
  solution: string;
  features: string[];
  tools: string[];
  testimonial?: Testimonial;
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  abakada: {
    problem:
      "Abakada releases collection-based streetwear drops with a strong Filipino visual identity, but friction in the Shopify buying journey was getting in the way of launches.",
    solution:
      "Helped translate Abakada's brand identity into a cleaner, more launch-ready Shopify experience. Consultation and storefront optimisation gave the team a clearer path to fix friction in the buying journey and a more maintainable foundation for future collection drops and brand campaigns.",
    features: ["Consultation", "Shop Optimization"],
    tools: ["Shopify", "Theme Kit", "Liquid", "JavaScript", "HTML", "CSS"],
  },
  agedandcharred: {
    problem:
      "A premium home-bar brand whose store mixes product education, recipes and reviews needed a home page and product pages that matched its positioning and moved shoppers to checkout.",
    solution:
      "Elevated Aged & Charred's ecommerce presence with a sharper home experience and tighter product pages that better match the brand's premium outdoor and lifestyle positioning. Storefront optimisations made merchandising easier and helped shoppers move from browsing to purchase with less friction.",
    features: ["Redesigned Home Page", "Optimized Product Pages", "Shop Optimization"],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
    ],
  },
  chatsi: {
    problem:
      "Shoppers browsing large or complex catalogues need answers before they buy. Chatsi's AI sales concierge had to go from concept to a product merchants could embed, train and configure.",
    solution:
      "Took Chatsi's AI shopping concierge from concept into a usable product surface — spanning the embeddable widget, client and admin portals, and supporting APIs. The work gave merchants a practical way to configure AI-assisted storefront conversations and gave the team a scalable foundation for product growth.",
    features: ["Widget Creation", "Client Portal", "Admin Portal", "API for Widget and Portals"],
    tools: [
      "Next.js",
      "PostgreSQL",
      "Tailwind CSS",
      "TypeScript",
      "Prisma",
      "Vercel",
      "Supabase",
      "PostHog",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  connexiocloud: {
    problem:
      "An omnichannel communication and CRM platform with several portals needed one UI language and shared building blocks, so features stopped being rebuilt for each product.",
    solution:
      "Strengthened ConneXio Cloud's platform by building reusable organisation packages and a shared design system that multiple portals could consume. The result was a more consistent UI language, faster feature delivery across products, and a cleaner monorepo foundation for ongoing platform work.",
    features: ["Org-Based Packages", "Design System for Consuming Portals"],
    tools: [
      "Webpack",
      "React",
      "PostgreSQL",
      "SASS",
      "AWS",
      "MongoDB",
      "HTML",
      "CSS",
      "JavaScript",
      "Monorepo",
      "Node.js",
      "npm",
      "Google Analytics",
    ],
  },
  cpucoin: {
    problem:
      "A decentralised AI compute platform needed creative tooling and frontend infrastructure that could ship within tight project constraints, without waiting on heavier stacks.",
    solution:
      "Delivered specialised tooling and frontend infrastructure for CPUcoin, including an image generation portal, Go-based scripts, and a lightweight React-inspired approach tailored to project constraints. The work helped the team ship creative tools and product experiences without waiting on heavier stacks.",
    features: ["Image Generation Portal", "Go Scripts", "Lightweight React Alternative"],
    tools: [
      "React",
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "npm",
      "WordPress",
      "MySQL",
      "Go",
      "Docker",
      "SVN",
      "SASS",
      "Photoshop",
      "Illustrator",
      "Adobe XD",
      "Webpack",
      "PHP",
      "Google Analytics",
    ],
  },
  equilibrium: {
    problem:
      "Equilibrium's legacy WordPress site and MySQL data had outgrown their setup, making content across its product range hard to publish and maintain.",
    solution:
      "Modernised Equilibrium's WordPress presence by rebuilding themes, plugins, and custom content structures, then migrating the legacy site and MySQL data into the new setup. The migration and CMS work gave the business a cleaner publishing platform and a more maintainable foundation for ongoing content growth.",
    features: [
      "WordPress Themes",
      "WordPress Plugins",
      "Custom Post Types, Taxonomies, and Fields",
      "Legacy Site Migration",
      "MySQL Database Migration",
    ],
    tools: [
      "WordPress",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "Docker",
      "SVN",
      "SASS",
      "Photoshop",
      "Illustrator",
      "Adobe XD",
      "Gulp",
      "Webpack",
      "PHP",
      "Google Analytics",
    ],
  },
  fitcover: {
    problem:
      "An international sweat-resistant beauty brand running several Shopify Plus storefronts needed clearer product presentation and one consistent standard across stores.",
    solution:
      "Improved Fitcover's Shopify Plus ecommerce experience across home, product, and multi-store surfaces. Redesign and storefront optimisation work helped the brand present products more clearly, reduce buying friction, and manage multiple storefronts with a more consistent visual and operational standard.",
    features: [
      "Redesigned Home Page",
      "Optimized Product Pages",
      "Shop Optimization",
      "Multi-Store Management and Design",
    ],
    tools: [
      "Shopify",
      "Shopify Plus",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
  hangtimegear: {
    problem:
      "HANGTIME sells the KOALA phone harness through direct-response ecommerce, so the home and product pages had to sell the gear confidently while the store kept running through campaigns.",
    solution:
      "Sharpened Hangtime Gear's Shopify storefront through home and product page redesigns, app management, and broader shop optimisation. The work helped the brand present gear more confidently and keep store operations more reliable as campaigns and catalogues evolved.",
    features: [
      "Redesigned Home Page",
      "Optimized Product Pages",
      "Managed Apps and Overall Store",
      "Shop Optimization",
    ],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
  intimaterose: {
    problem:
      "Intimate Rose sells pelvic-health and intimate-care products, where education has to be clear and sensitive, across more than one storefront.",
    solution:
      "Strengthened Intimate Rose's Shopify presentation across home, product, and multi-store experiences. Storefront redesign and optimisation work made sensitive product education clearer, shopping flows smoother, and multi-store management more consistent.",
    features: [
      "Redesigned Home Page",
      "Optimized Product Pages",
      "Shop Optimization",
      "Multi-Store Management and Design",
    ],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
  iress: {
    problem:
      "Iress runs complex client-facing financial software at enterprise scale, and it has to stay dependable while delivery patterns are modernised.",
    solution:
      "Contributed to Iress' client-facing product ecosystem through micro frontends, testing, iOS build updates, and legacy system maintenance. The work helped keep complex financial-services interfaces dependable while modernising delivery patterns across a large enterprise platform.",
    features: [
      "Micro Frontends",
      "Client-Facing Apps",
      "Unit Tests",
      "iOS Build Updates",
      "Legacy Systems Maintenance",
    ],
    tools: [
      "React",
      "Webpack",
      "Node.js",
      "CSS",
      "HTML",
      "TypeScript",
      "JavaScript",
      "Jest",
      "Cordova",
      "Playwright",
      "Docker",
      "SASS",
      "Google Analytics",
      "Buildkite",
      "Terraform",
      "Hydrofoil",
      "PayloadCMS",
      "Umbraco",
    ],
  },
  lxtoto: {
    problem:
      "The Lotto Hong Kong raffle app needed to ship, with production issues fixed and an ageing framework and tooling brought up to date.",
    solution:
      "Delivered and modernised LXToto's Lotto Hong Kong raffle application on a Next.js stack, fixing issues and upgrading tooling as part of the process. The result was a cleaner, more maintainable product foundation with better development standards via Biome and framework upgrades.",
    features: [
      "Lotto Hong Kong Raffle App",
      "Issue Fixes",
      "Next.js Version Upgrade",
      "Biome Migration",
    ],
    tools: [
      "Next.js",
      "Vercel",
      "Supabase",
      "Tailwind CSS",
      "TypeScript",
      "JavaScript",
      "Jest",
      "Docker",
      "SASS",
      "Biome",
    ],
  },
  netcare: {
    problem:
      "Patients and visitors across a large private hospital network needed clear, consistent information for the organisation and for each hospital in it.",
    solution:
      "Expanded Netcare's digital hospital presence by building pages for the organisation and the hospitals underneath it. The work helped patients and visitors find clearer, more consistent information across a large healthcare network website.",
    features: ["Hospital and Network Pages"],
    tools: [".NET", "Gulp", "SASS", "JavaScript", "HTML", "CSS", "Figma", "Webpack"],
  },
  ourmoneymarket: {
    problem:
      "Borrowers applying for a personal loan are making a high-stakes decision, so the dashboard and the long application form had to feel clear and fast.",
    solution:
      "Improved OurMoneyMarket's digital lending journey by shipping a clearer dashboard experience, a long-form loan application flow, and meaningful page-speed work. The result was a more usable borrower-facing product that felt faster and easier to complete during high-stakes financial decisions.",
    features: ["Dashboard Page", "Loan Application Long Form", "Page Speed Optimizations"],
    tools: [
      "Next.js",
      "Azure",
      "Prisma",
      "Tailwind CSS",
      "TypeScript",
      "JavaScript",
      "Jest",
      "Docker",
      "SASS",
      "Motion",
      "GSAP",
      "Lottie",
      "Figma",
      "Photoshop",
      "Illustrator",
      "PNPM",
    ],
  },
  "palazzo-flower": {
    problem:
      "A luxury floral and gifting store tied to Palazzo Versace Dubai was still on Shopify Online Store 1.0 and needed a premium redesign that was easier to merchandise.",
    solution:
      "Modernised Palazzo Flower's Shopify presence with a Minimog-powered redesign, product-page optimisation, multi-store design work, and an Online Store 1.0 to 2.0 upgrade. The store became easier to merchandise and more aligned with a premium floral ecommerce experience.",
    features: [
      "Redesigned Home Page",
      "Optimized Product Pages",
      "Applied Minimog Theme",
      "Shop Optimization",
      "Multi-Store Management and Design",
      "Shopify OS 1 to OS 2 Upgrade",
    ],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
  runpacers: {
    problem:
      "A specialty running retailer's Shopify store needed a stronger home page, a move to Online Store 2.0, and visibility into how shoppers used it.",
    solution:
      "Refreshed Pacers Running's Shopify storefront with a stronger home experience, analytics visibility, and an Online Store 2.0 migration. The work gave the brand a more modern merchandising foundation and better insight into how shoppers engage with the store.",
    features: ["Redesigned Home Page", "Added Google Analytics", "Shopify OS 1 to OS 2 Upgrade"],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
  sbx: {
    problem:
      "SBX needed sportsbook, casino, chat and VIP areas brought together in one responsive, real-time crypto gaming product, built from the ground up.",
    solution:
      "Built the core of a real-time sports betting platform from the ground up — including the betting module, chat system, tiers engine, and Strapi-backed content layer. The result was a scalable, feature-rich product that gave the client a launchable foundation for a competitive gaming experience.",
    features: [
      "Whole Portal",
      "Chat System",
      "Betting Module",
      "Tiers Module",
      "Strapi Integration",
    ],
    testimonial: {
      quote:
        "Jose joined when we were a small team and built the core of SBX with us: the betting module, chat and the tiers engine. He owned the frontend foundation everything else plugged into, and kept shipping fast without cutting corners as we grew from 7 to 50 people.",
      name: "Gary Shannon",
      role: "Revision3, client for SBX",
      draft: true,
    },
    tools: [
      "Next.js",
      "Vercel",
      "Supabase",
      "Tailwind CSS",
      "TypeScript",
      "JavaScript",
      "Jest",
      "Docker",
      "SASS",
      "Deno",
      "Node.js",
      "npm",
      "Google Analytics",
      "Biome",
      "Strapi",
      "Algolia Search",
      "Three.js",
      "Motion",
      "Lottie",
      "Figma",
      "Photoshop",
      "Illustrator",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "PNPM",
      "PostHog",
      "Husky",
    ],
  },
  sympl: {
    problem:
      "sympl lets non-marketers run recruitment campaigns, and it needed a page builder that made content modular and opened a path to AI-assisted creation.",
    solution:
      "Helped Sympl turn a page-builder product vision into a practical platform — combining a builder portal, reusable npm packages, and OpenAI-powered capabilities. The work made content creation more modular and gave the product a stronger technical path for AI-assisted experiences.",
    features: [
      "Page Builder Portal",
      "OpenAI API Integration",
      "npm Packages for the Page Builder",
    ],
    tools: [
      "Next.js",
      "Webpack",
      "Azure",
      "Tailwind CSS",
      "TypeScript",
      "JavaScript",
      "Yarn",
      "Docker",
      "Node.js",
      "npm",
      "Google Analytics",
      "ESLint",
      "Anime.js",
      "Photoshop",
      "Illustrator",
      "OpenAI",
      "Husky",
    ],
  },
  tweekit: {
    problem:
      "TweekIT, a file-conversion platform for AI workflows, needed a portal, a landing page and docs that explained the product clearly to new users.",
    solution:
      "Shipped TweekIT product surfaces spanning the main portal, a lightweight frameworkless landing page, and documentation. The work helped the product present itself clearly to new users while keeping core portal functionality accessible and maintainable.",
    features: ["Portal Creation", "Lightweight Frameworkless Landing Page", "Docs Page"],
    tools: [
      "React",
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "npm",
      "Yarn",
      "Docker",
      "ESLint",
      "Anime.js",
      "Photoshop",
      "Illustrator",
      "WordPress",
      "MySQL",
      "SVN",
      "Gulp",
      "Go",
    ],
  },
  wasimil: {
    problem:
      "WASIMIL, an all-in-one hotel operations platform for Japanese hospitality, needed both a public marketing site and an app for day-to-day hotel management.",
    solution:
      "Delivered both Wasimil's marketing presence and its internal hotel management application — a WordPress marketing site plus a Material UI React app for operations. The combination gave the business a public-facing brand surface and a practical toolset for day-to-day hotel management workflows.",
    features: ["WordPress Marketing Site", "Hotel Management App"],
    tools: [
      "React",
      "HTML",
      "CSS",
      "JavaScript",
      "Material UI",
      "Node.js",
      "npm",
      "Yarn",
      "Docker",
      "ESLint",
      "Photoshop",
      "Illustrator",
      "WordPress",
      "MySQL",
      "PHP",
      "Gulp",
      "Google Analytics",
      "Adobe XD",
    ],
  },
  yandaaboriginalart: {
    problem:
      "An online gallery of Australian Indigenous art needed its Shopify store to present culturally significant work more clearly, move to Online Store 2.0, and measure engagement.",
    solution:
      "Refreshed Yanda Aboriginal Art's Shopify storefront with a stronger homepage, analytics visibility, and an Online Store 2.0 migration. The work helped the gallery present culturally significant artwork more clearly while giving the team better insight and a more modern merchandising foundation.",
    features: ["Redesigned Home Page", "Added Google Analytics", "Shopify OS 1 to OS 2 Upgrade"],
    tools: [
      "Shopify",
      "Theme Kit",
      "Liquid",
      "JavaScript",
      "HTML",
      "CSS",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "Google Analytics",
    ],
  },
};
