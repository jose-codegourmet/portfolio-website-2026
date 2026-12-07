/** Resume source of truth for /resume. Only imported on the server: the page passes it down once unlocked. */
export type Audience = "corporate" | "freelance" | "full";

export const AUDIENCES: { id: Audience; label: string; note: string }[] = [
  { id: "corporate", label: "Corporate", note: "Employment history, for recruiters" },
  { id: "freelance", label: "Freelance", note: "CodeGourmet, clients and projects" },
  { id: "full", label: "Everything", note: "The whole record" },
];

export type ResumeEntry = {
  id: string;
  org: string;
  role: string;
  period: string;
  /** Employment type, location. */
  meta?: string;
  bullets: string[];
  tech: string[];
  links?: string[];
  /** Presets that switch this entry on by default. */
  in: Audience[];
};

export type ResumeProject = {
  id: string;
  title: string;
  role: string;
  category: string;
  blurb: string;
  stack: string[];
  url?: string;
  thumb?: string;
  in: Audience[];
};

export type ResumeData = {
  name: string;
  location: string;
  contact: { label: string; text: string; href: string; in: Audience[] }[];
  headline: Record<Audience, string>;
  summary: Record<Audience, string[]>;
  employment: ResumeEntry[];
  clients: ResumeEntry[];
  projects: ResumeProject[];
  other: { id: string; items: [name: string, what: string][]; in: Audience[] };
  skills: { id: string; group: string; items: string[]; in: Audience[] }[];
  education: { school: string; degree: string; place: string };
};

const ALL: Audience[] = ["corporate", "freelance", "full"];
const CORP: Audience[] = ["corporate", "full"];
const FREE: Audience[] = ["freelance", "full"];
const SITE = "https://www.joseadrianbuctuanon.dev";

export const RESUME: ResumeData = {
  name: "Jose Adrian Buctuanon",
  location: "Cebu, Philippines · Remote",
  contact: [
    { label: "Email", text: "jose@codegourmet.io", href: "mailto:jose@codegourmet.io", in: ALL },
    { label: "Portfolio", text: "joseadrianbuctuanon.dev", href: SITE, in: ALL },
    {
      label: "LinkedIn",
      text: "linkedin.com/in/jose-adrian-buctuanon",
      href: "https://www.linkedin.com/in/jose-adrian-buctuanon/",
      in: CORP,
    },
    {
      label: "GitHub",
      text: "github.com/jose-codegourmet",
      href: "https://github.com/jose-codegourmet",
      in: ALL,
    },
    { label: "Agency", text: "codegourmet.io", href: "https://www.codegourmet.io", in: FREE },
  ],
  headline: {
    corporate: "Senior Frontend Engineer · Full-Stack · React, Next.js & TypeScript",
    freelance: "Senior Full-Stack Developer · React, Next.js, Shopify & AI SaaS",
    full: "Senior Frontend & Full-Stack Engineer · React, Next.js, TypeScript, Shopify & AI SaaS",
  },
  summary: {
    corporate: [
      "Senior frontend and full-stack software engineer with 10 years of experience building, maintaining, and scaling production web applications for international teams.",
      "Hands-on React and TypeScript development backed by experience in microfrontend architectures, developer tooling, testing, CI/CD, and the backend services that keep products reliable. I care about software that is maintainable after launch: clear component architecture, practical automated testing, and thoughtful decisions about performance and user experience.",
    ],
    freelance: [
      "Full-stack developer with 10 years of experience delivering production-ready web applications, SaaS products, and eCommerce experiences for international clients across AI, SaaS, fintech, iGaming, healthcare, and eCommerce.",
      "I work across frontend architecture, backend integrations, performance, and deployment, either inside an existing team or owning a defined feature or product from concept to launch. Freelance work runs through CodeGourmet, my independent software development agency.",
    ],
    full: [
      "Senior frontend and full-stack engineer with 10 years of experience building, maintaining, and scaling production web applications, SaaS products, and eCommerce experiences for international teams and clients.",
      "Corporate experience in React and TypeScript microfrontends, developer tooling, testing, and CI/CD, alongside independent client work through CodeGourmet across AI, fintech, iGaming, healthcare, and Shopify commerce. I prioritise maintainable implementations, clear communication, and software that stays practical to operate after handoff.",
    ],
  },
  employment: [
    {
      id: "bridgit",
      org: "Bridgit",
      role: "Senior Frontend Engineer",
      period: "Aug 2026 – Present",
      meta: "Full-time",
      bullets: [
        "Joined as a Senior Frontend Engineer, bringing experience in React, TypeScript, frontend architecture, and production software delivery.",
      ],
      tech: ["React", "TypeScript"],
      in: CORP,
    },
    {
      id: "iress",
      org: "Iress",
      role: "Software Engineer",
      period: "May 2022 – Jul 2026",
      meta: "Full-time · Remote · Melbourne, Australia",
      bullets: [
        "Developed and maintained React-based microfrontend applications, delivering features and resolving production issues across a larger software platform.",
        "Worked with frontend build and integration tooling, including TypeScript, Webpack, Nx/Lerna, and shared component development workflows.",
        "Supported delivery and operations involving Buildkite, deployment processes, and environment and server configuration.",
        "Raised application quality through unit and end-to-end automated testing, collaborating with developers and stakeholders to troubleshoot issues.",
        "Improved maintainability, reliability, and cross-team delivery within established engineering processes.",
      ],
      tech: [
        "React",
        "TypeScript",
        "Next.js",
        "Microfrontends",
        "Webpack",
        "Nx",
        "Lerna",
        "Buildkite",
        "Node.js",
        "AWS",
        "Cypress",
        "Playwright",
        "Storybook",
        "SCSS",
      ],
      in: CORP,
    },
    {
      id: "codev",
      org: "CoDev (assigned to Morning Builder Technologies)",
      role: "Frontend Developer",
      period: "Nov 2019 – Apr 2020",
      meta: "Client assignment · Remote, US-based client",
      bullets: [
        "Developed and maintained frontend features for a construction-industry MVP focused on communication and chat workflows for US construction companies.",
        "Lead designer and developer on HelmX, a smart-helmet-related product: created the interface designs and implemented application features.",
        "Collaborated with backend developers and designers on feature development, code review, and maintainable implementation.",
      ],
      tech: ["Meteor.js", "JavaScript", "Gatsby", "Express.js", "HTML", "CSS", "SCSS"],
      in: CORP,
    },
    {
      id: "dna-instructor",
      org: "DNA Micro",
      role: "Technical Instructor & Full-Stack Developer",
      period: "Mar 2018 – Apr 2019",
      meta: "Full-time · Cebu, Philippines",
      bullets: [
        "Designed and delivered technical training, workshops, lesson plans, and code reviews for incoming developers.",
        "Mentored more than 10 developers, preparing them to contribute to live client projects.",
        "Trained junior engineers in frontend technologies, development process, version control, problem-solving, and team collaboration.",
      ],
      tech: ["React", "JavaScript", "HTML", "SCSS", "LESS", "WordPress", "Shopify", "Node.js"],
      in: CORP,
    },
    {
      id: "dna-frontend",
      org: "DNA Micro",
      role: "Frontend Developer",
      period: "Jun 2016 – Mar 2018",
      meta: "Full-time · On-site · Cebu, Philippines",
      bullets: [
        "Built and maintained responsive websites and interactive frontend features for multiple client accounts, including Asher Concepts, LJP, Intotoware, and Liquipel.",
        "Converted design requirements into production-ready interfaces while coordinating with designers and backend engineers.",
        "Developed an early foundation in reusable UI, web performance, code maintenance, and delivery to external stakeholders.",
      ],
      tech: ["HTML", "CSS", "SCSS", "LESS", "JavaScript", "React", "WordPress", "Shopify"],
      in: CORP,
    },
  ],
  clients: [
    {
      id: "codegourmet",
      org: "CodeGourmet",
      role: "Founder & Full-Stack Developer",
      period: "2022 – Present",
      meta: "Independent agency · Remote clients worldwide",
      bullets: [
        "Founded CodeGourmet to deliver custom development for international businesses: technical discovery, UX implementation, full-stack engineering, Shopify customisation, performance remediation, and API integrations.",
        "Build reusable starter projects, development workflows, and internal tools that make client delivery more reliable, and handle ongoing client maintenance.",
      ],
      tech: ["React", "Next.js", "TypeScript", "Node.js", "Shopify", "Supabase", "Vercel"],
      links: ["https://www.codegourmet.io"],
      in: FREE,
    },
    {
      id: "revision3",
      org: "Revision3 / SBX",
      role: "Core Developer & Team Lead",
      period: "Long-term contract",
      meta: "iGaming · Crypto sportsbook",
      bullets: [
        "Built the shared portal shell tying together account navigation, sportsbook, chat, casino surfaces, and VIP experiences for a real-time crypto gaming platform.",
        "Implemented sportsbook user flows, live social chat, VIP tiers, and progress and badge interfaces.",
        "Integrated Strapi-managed content so promotional and editorial updates ship without code changes.",
        "Worked across the frontend and supporting services as the product organisation expanded.",
      ],
      tech: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Deno",
        "Supabase",
        "PostgreSQL",
        "Strapi",
        "Algolia",
        "Vercel",
      ],
      links: [`${SITE}/work/sbx`],
      in: FREE,
    },
    {
      id: "plusev",
      org: "Plus EV Holdings",
      role: "Shopify Developer",
      period: "Aug 2021 – Mar 2023",
      meta: "Long-term freelance client",
      bullets: [
        "Maintained and improved several Shopify storefronts, including Intimate Rose, Aged & Charred, and MiddlesexMD.",
        "Developed theme features, reusable storefront sections, and branded product presentation components.",
        "Optimised storefront performance, implemented third-party integrations, and modernised themes to Online Store 2.0.",
      ],
      tech: ["Shopify", "Liquid", "JavaScript", "SCSS", "Theme Kit", "Gulp", "Node.js"],
      links: [`${SITE}/work/intimaterose`, `${SITE}/work/agedandcharred`],
      in: FREE,
    },
    {
      id: "iconic",
      org: "Iconic Collective",
      role: "Software Engineer / Frontend Lead",
      period: "Apr 2022 – Sep 2022",
      meta: "Long-term freelance client",
      bullets: [
        "Developed and maintained a luxury floral eCommerce experience on Shopify for an agency client.",
        "Built pages and frontend features for Netcare, a healthcare network with a large hospital and facility web presence.",
        "Developed interactive components for the agency's own Next.js website, translating design requirements into responsive pages across existing content systems.",
      ],
      tech: ["React", "Next.js", "Shopify", "Liquid", "JavaScript", "SCSS", "WordPress", ".NET"],
      links: [`${SITE}/work/netcare`],
      in: FREE,
    },
    {
      id: "equilibrium",
      org: "Equilibrium",
      role: "Software Engineer · Full-Stack & WordPress",
      period: "Sep 2020 – Feb 2022",
      meta: "Long-term freelance client",
      bullets: [
        "Rebuilt and extended WordPress themes, plugins, custom content types, and publishing workflows, including a legacy site and MySQL data migration.",
        "Worked on TweekIT, a file and media-conversion product: its portal, a lightweight landing page, and developer documentation.",
        "Developed Node.js image-processing work and contributed to a C++-backed processing workflow.",
        "Created Go-based internal automation tools and customer-facing crypto dashboard interfaces.",
      ],
      tech: ["React", "Node.js", "Go", "WordPress", "PHP", "MySQL", "SCSS", "Webpack"],
      links: [`${SITE}/work/equilibrium`, `${SITE}/work/tweekit`],
      in: FREE,
    },
  ],
  projects: [
    {
      id: "rotra",
      title: "ROTRA",
      role: "Founder & Product Engineer",
      category: "Sports SaaS",
      blurb:
        "A multi-app platform for badminton clubs: a Queue app to run sessions and courts, a Player app for profiles and a shared rank, an Admin app for clubs and licenses, and a public session page, all from one monorepo.",
      stack: ["Next.js", "Go", "Supabase"],
      in: FREE,
    },
    {
      id: "chatsi",
      title: "Chatsi AI",
      role: "Tech Lead / Product Engineer",
      category: "AI SaaS · eCommerce",
      blurb:
        "Built an embeddable AI shopping chat widget plus the admin and merchant portals for conversations, product knowledge, settings, and AI insights, all shipped from one Next.js monorepo.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Prisma",
        "PostgreSQL",
        "Supabase",
        "PostHog",
      ],
      in: FREE,
    },
    {
      id: "sympl",
      title: "Sympl",
      role: "Frontend Lead",
      category: "SaaS · Marketing technology",
      blurb:
        "Dashboard and drag-and-drop landing-page builder for modular recruitment and marketing pages, with reusable packages and OpenAI-powered content features.",
      stack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "OpenAI API"],
      in: FREE,
    },
    {
      id: "ourmoneymarket",
      title: "OurMoneyMarket",
      role: "Frontend Lead / Engineer",
      category: "Fintech",
      blurb:
        "Customer-facing financial workflows in a Next.js portal, integrated with Salesforce-backed business data and processes.",
      stack: ["Next.js", "React", "TypeScript", "Salesforce API", "SCSS", "Azure"],
      in: FREE,
    },
    {
      id: "hangtimegear",
      title: "Hangtime Gear",
      role: "Shopify Developer",
      category: "eCommerce · Performance",
      blurb:
        "Lifted the store's performance score from 16 to 40 by removing unnecessary plugins and unused code, and improving image optimisation, asset loading, and theme efficiency.",
      stack: ["Shopify", "Liquid", "SCSS", "JavaScript"],
      in: FREE,
    },
    {
      id: "connexiocloud",
      title: "ConneXio Cloud",
      role: "React Developer",
      category: "CRM · SaaS",
      blurb:
        "Shared organisation-level packages and a React design system used across multiple portals of an omnichannel communication platform.",
      stack: ["React", "JavaScript", "SCSS", "Webpack", "Nx"],
      in: FREE,
    },
    {
      id: "wasimil",
      title: "WASIMIL",
      role: "Full-Stack / Frontend Developer",
      category: "Hospitality software",
      blurb:
        "A WordPress marketing site and a React and Material UI application supporting hotel-management workflows for the Japanese hospitality market.",
      stack: ["React", "Material UI", "WordPress", "Node.js", "PHP", "MySQL"],
      in: FREE,
    },
    {
      id: "fitcover",
      title: "Fitcover",
      role: "Shopify Developer",
      category: "Beauty · eCommerce",
      blurb:
        "Custom storefront features for a cosmetics brand: responsive product presentation, marketing page design, and page-speed improvement.",
      stack: ["Shopify Plus", "Liquid", "SCSS", "JavaScript"],
      in: FREE,
    },
    {
      id: "agedandcharred",
      title: "Aged & Charred",
      role: "Shopify Developer",
      category: "Premium retail",
      blurb:
        "Migrated a specialty store to Shopify Online Store 2.0, redesigned key landing and product pages, and worked on responsiveness, speed, and SEO.",
      stack: ["Shopify", "Liquid", "JavaScript", "Theme Kit", "Gulp"],
      in: FREE,
    },
    {
      id: "lxtoto",
      title: "LXTeam",
      role: "Product Engineer",
      category: "Raffle product",
      blurb:
        "Maintained a Next.js raffle product: shipped the product experience, fixed production issues, upgraded the framework, and migrated tooling to Biome.",
      stack: ["Next.js", "TypeScript", "Supabase"],
      in: ["full"],
    },
    {
      id: "dolancargo",
      title: "Dolan Cargo",
      role: "Designer & Developer",
      category: "Logistics",
      blurb:
        "Designed and built a call-first landing page for a Cebu boom truck and heavy equipment rental, from approved mock to a fast, SEO-ready Next.js site.",
      stack: ["Next.js", "Motion", "Vercel"],
      in: ["full"],
    },
  ],
  other: {
    id: "other",
    in: FREE,
    items: [
      [
        "DigProp",
        "React and Shopify development, including the WASIMIL hotel platform and the Veerah storefront.",
      ],
      [
        "CPUcoin",
        "WordPress and frontend work, plus Go-based automation and image-generation tooling.",
      ],
      [
        "Palazzo Flower",
        "Premium floral Shopify store improvements and Online Store 2.0 modernisation.",
      ],
      [
        "Pacers Running",
        "Specialty retail storefront enhancements, analytics, and Online Store 2.0 work.",
      ],
      ["Sydney Artstore & Rerun Pacers", "Shopify customisation and storefront maintenance."],
      [
        "Abakada",
        "Shopify storefront structuring and shopping-flow improvements for a Philippine streetwear brand.",
      ],
    ],
  },
  skills: [
    {
      id: "sk-frontend",
      group: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "SCSS",
        "Microfrontends",
        "Design systems",
        "Storybook",
        "Webpack",
        "Vite",
        "Nx",
      ],
      in: ALL,
    },
    {
      id: "sk-backend",
      group: "Backend & Data",
      items: [
        "Node.js",
        "REST APIs",
        "GraphQL",
        "PostgreSQL",
        "Supabase",
        "Prisma",
        "Strapi",
        "Docker",
      ],
      in: ALL,
    },
    {
      id: "sk-commerce",
      group: "eCommerce",
      items: [
        "Shopify",
        "Liquid",
        "Shopify Plus",
        "Online Store 2.0",
        "Custom themes",
        "Speed optimisation",
        "WordPress",
      ],
      in: FREE,
    },
    {
      id: "sk-delivery",
      group: "Testing & Delivery",
      items: ["Cypress", "Playwright", "CI/CD", "Buildkite", "GitHub Actions", "AWS", "Vercel"],
      in: ALL,
    },
    {
      id: "sk-practice",
      group: "Practice",
      items: ["Technical mentoring", "Code review", "Product engineering", "Figma to code"],
      in: CORP,
    },
  ],
  education: {
    school: "University of San Carlos, Technology Center",
    degree: "Bachelor of Science in Information Technology",
    place: "Cebu, Philippines",
  },
};
