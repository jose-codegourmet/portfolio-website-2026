/** Labs: the open-source templates. High-level copy only; the technical detail lives on GitHub. */
export type Lab = {
  slug: string;
  title: string;
  /** One-line kind, shown under the title. */
  kind: string;
  /** Who or what it suits. */
  bestFor: string;
  /** Card and page summary. */
  ex: string;
  year: number;
  github: string;
  live: string;
  thumb: string;
  gallery: string[];
  /** Why it exists. */
  problem: string;
  /** What you get. */
  solution: string;
  features: { t: string; d: string }[];
  tools: string[];
};

export const LABS: Lab[] = [
  {
    slug: "fe-template",
    title: "Marketing Web Template",
    kind: "Marketing Site Starter",
    bestFor: "Marketing and product sites",
    ex: "The starting point I use for marketing and product websites: a polished, complete example site that's ready to re-brand, so a new project starts at design instead of setup.",
    year: 2026,
    github: "https://github.com/jose-codegourmet/fe-template",
    live: "https://fe-template.joseadrianbuctuanon.dev/",
    thumb: "/labs/fe-template/t.webp",
    gallery: [
      "/labs/fe-template/g1.webp",
      "/labs/fe-template/g2.webp",
      "/labs/fe-template/g3.webp",
      "/labs/fe-template/g4.webp",
      "/labs/fe-template/g5.webp",
    ],
    problem:
      "Most marketing sites need the same foundation: a solid design system, the usual pages, and a setup that's quick to build on. Rebuilding that for every project delays the work that actually matters.",
    solution:
      "A ready-made website with every page a marketing site needs, already designed and working, plus a library of components to build new pages from. Swap in a brand, remove what you don't need, and launch. It's set up so coding assistants can start a new site from it too.",
    features: [
      {
        t: "Ready to Re-brand",
        d: "Home, about, pricing, blog and contact pages, designed and working from day one.",
      },
      {
        t: "Component Library",
        d: "Every section and component in one place, in light and dark, to build new pages fast.",
      },
      {
        t: "Easy to Trim",
        d: "Keep the pieces a project needs and clear out the rest in one step.",
      },
      {
        t: "Made for AI-Assisted Work",
        d: "Includes guidance so coding assistants can set up a new site from it.",
      },
      {
        t: "Quality Built In",
        d: "Checks and conventions that keep the code tidy as the site grows.",
      },
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Motion", "Storybook"],
  },
  {
    slug: "fe-multi-web-template",
    title: "Multi-Web Monorepo",
    kind: "Website + Admin Starter",
    bestFor: "Products with a site and an admin",
    ex: "A starting point for products that need both a public website and a private admin, sharing one design and one database so the two grow together.",
    year: 2026,
    github: "https://github.com/jose-codegourmet/fe-multi-web-template",
    live: "https://fe-multi-web-template-web.vercel.app/",
    thumb: "/labs/fe-multi-web-template/t.webp",
    gallery: [
      "/labs/fe-multi-web-template/g1.webp",
      "/labs/fe-multi-web-template/g2.webp",
      "/labs/fe-multi-web-template/g3.webp",
      "/labs/fe-multi-web-template/g4.webp",
      "/labs/fe-multi-web-template/g5.webp",
    ],
    problem:
      "Products rarely stop at a landing page. Soon there's a sign-in, a dashboard and content to manage, and a separate admin often ends up looking and behaving differently from the site it serves.",
    solution:
      "A public website and an admin portal built side by side on the same components and the same data. The admin comes ready with a dashboard, user and content management, testimonials, contact messages and pricing plans. Each new project starts from a short brief, so only the parts it actually needs get set up.",
    features: [
      {
        t: "Website and Admin Together",
        d: "A public site and a private admin that look and feel like one product.",
      },
      {
        t: "Ready-Made Admin",
        d: "Dashboard, users, content, testimonials, contacts and pricing, all managed without code.",
      },
      {
        t: "One Shared Design",
        d: "Both apps use the same components, so a change shows up everywhere.",
      },
      {
        t: "Real Data From Day One",
        d: "Comes with a database, sign-in and demo content to explore.",
      },
      {
        t: "Starts From a Brief",
        d: "Each project begins with a short brief, and only the parts it needs are set up.",
      },
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Prisma", "Turborepo"],
  },
];

export const labBySlug = (slug: string) => LABS.find((l) => l.slug === slug);
