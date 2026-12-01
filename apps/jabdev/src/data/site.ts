import type { GlyphName } from "@/lib/glyphs";

export const EMAIL = "jose@codegourmet.io";

export type Capability = {
  n: string;
  title: string;
  desc: string;
  tags: string[];
  emoji: string;
  work: string[];
  charAlt: string;
};

export const CAPS: Capability[] = [
  {
    n: "01",
    title: "Product Engineering",
    desc: "End-to-end product development for customer-facing apps and internal systems, from unclear requirements to shipped, maintainable software.",
    tags: ["SaaS", "Dashboards", "Design systems", "APIs"],
    emoji: "1f6e0_fe0f",
    work: ["Chatsi AI", "SBX", "OurMoneyMarket"],
    charAlt: "stacking app-screen blocks while Johnny the dachshund pushes one up",
  },
  {
    n: "02",
    title: "Frontend Systems",
    desc: "React and Next.js interfaces built for performance, accessibility, and long-term maintainability.",
    tags: ["React", "Next.js", "TypeScript", "Motion"],
    emoji: "26a1",
    work: ["OurMoneyMarket", "Iress", "Sympl"],
    charAlt: "holding a spark as Johnny the dachshund leaps for it",
  },
  {
    n: "03",
    title: "Shopify & Commerce",
    desc: "Storefronts, theme systems, and performance work focused on conversion, clarity, and removable complexity.",
    tags: ["Shopify OS 2", "Liquid", "Performance", "Metafields"],
    emoji: "1f4e6",
    work: ["Hangtime Gear", "Fitcover", "Intimate Rose"],
    charAlt: "carrying boxes and bags, Johnny the dachshund popping out of a box",
  },
  {
    n: "04",
    title: "Custom Platforms",
    desc: "Systems that connect apps, third-party services, data, and internal workflows without unnecessary ceremony.",
    tags: ["Salesforce", "GraphQL", "PostgreSQL", "Integrations"],
    emoji: "2699_fe0f",
    work: ["OurMoneyMarket", "SBX", "Sympl"],
    charAlt: "plugging two cables together, Johnny the dachshund carrying a third",
  },
  {
    n: "05",
    title: "AI & Automation",
    desc: "Practical AI features and workflows that help people get work done, with human approval and fallback states.",
    tags: ["Chat UX", "Training data", "Multi-tenant", "Observability"],
    emoji: "1f916",
    work: ["Chatsi AI", "TweekIT"],
    charAlt: "high-fiving a friendly robot with Johnny the dachshund joining in",
  },
  {
    n: "06",
    title: "Design & UX",
    desc: "A graphic-design foundation applied to product: hierarchy, spacing, motion, and interfaces that feel obvious to use.",
    tags: ["Design systems", "Prototyping", "Motion", "Figma to code"],
    emoji: "270f_fe0f",
    work: ["ConneXio Cloud", "Sympl", "Fitcover"],
    charAlt: "holding a giant pencil, Johnny the dachshund carrying a swatch",
  },
];

/** [name, simple-icons slug or null, note / mono fallback] */
export type Skill = [name: string, slug: string | null, note?: string];

export const SKILLS: [group: string, items: Skill[]][] = [
  [
    "Product & Frontend",
    [
      ["React", "react"],
      ["Next.js", "nextdotjs"],
      ["TypeScript", "typescript"],
      ["Tailwind CSS", "tailwindcss"],
      ["Design systems", "storybook", "Storybook"],
      ["Testing", "vitest", "Vitest"],
      ["Motion", "framer", "Framer Motion"],
    ],
  ],
  [
    "Backend & Data",
    [
      ["Node.js", "nodedotjs"],
      ["NestJS", "nestjs"],
      ["PostgreSQL", "postgresql"],
      ["Supabase", "supabase"],
      ["Prisma", "prisma"],
      ["GraphQL", "graphql"],
      ["REST", "openapiinitiative", "OpenAPI"],
    ],
  ],
  [
    "Commerce & Content",
    [
      ["Shopify", "shopify"],
      ["Liquid", null, "{%}"],
      ["Hydrogen", "shopify", "Shopify Hydrogen"],
      ["Contentful", "contentful"],
      ["Sanity", "sanity"],
      ["Strapi", "strapi"],
    ],
  ],
  [
    "Platform & Delivery",
    [
      ["Vercel", "vercel"],
      ["AWS", "amazonwebservices"],
      ["Docker", "docker"],
      ["CI/CD", "githubactions", "GitHub Actions"],
      ["Analytics", "googleanalytics", "Google Analytics"],
    ],
  ],
];

export type Lab = {
  title: string;
  stack: string[];
  desc: string;
  live: string;
  github: string;
  image: string;
};

export const LABS: Lab[] = [
  {
    title: "Marketing Web Template",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "shadcn/ui"],
    desc: "A production-ready foundation for polished marketing, landing, portfolio, and product websites.",
    live: "https://fe-template.joseadrianbuctuanon.dev/",
    github: "https://github.com/jose-codegourmet/fe-template",
    image: "/labs/fe-template.webp",
  },
  {
    title: "Multi-Web Monorepo",
    stack: ["Next.js 16", "Prisma", "Supabase", "Turborepo"],
    desc: "A full-stack monorepo for teams building a public marketing site and an authenticated admin portal.",
    live: "https://fe-template-web-9t3u.vercel.app/",
    github: "https://github.com/jose-codegourmet/fe-multi-web-template",
    image: "/labs/fe-multi-web-template.webp",
  },
];

export type NavLink = { href: string; label: string; glyph: GlyphName; blurb: string };

export const NAV: NavLink[] = [
  { href: "/work", label: "Work", glyph: "burst", blurb: "20 products shipped" },
  { href: "/capabilities", label: "Capabilities", glyph: "pinwheel", blurb: "Six things I build" },
  { href: "/about", label: "About", glyph: "clover", blurb: "Design first, then code" },
  { href: "/labs", label: "Labs", glyph: "orbit", blurb: "Open-source templates" },
  { href: "/inquire", label: "Inquire", glyph: "spark", blurb: "Say hi" },
];

export const TABS = [
  "All",
  "Featured",
  "Product",
  "Frontend",
  "Commerce",
  "Platforms",
  "Full-Stack",
  "AI",
] as const;
export type Tab = (typeof TABS)[number];

export const WORDMARKS = [
  "SBX",
  "Chatsi AI",
  "Iress",
  "OurMoneyMarket",
  "Hangtime Gear",
  "Fitcover",
  "Netcare",
  "Sympl",
  "TweekIT",
  "CPUcoin",
  "WASIMIL",
  "ConneXio Cloud",
  "Equilibrium",
  "Pacers Running",
  "Abakada",
  "Aged & Charred",
  "Palazzo Flower",
  "Yanda",
  "LXTeam",
  "Intimate Rose",
];

export const STATUS_LABEL = {
  live: "Live in production",
  ongoing: "Ongoing",
  archived: "Archived",
} as const;
