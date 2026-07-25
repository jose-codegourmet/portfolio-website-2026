import { SITE } from "./site";

export const DEFAULT_SEO = {
  title: `${SITE.name} — ${SITE.role}`,
  description:
    "Senior full-stack engineer building useful products, AI-enabled systems, and high-performance web experiences. Based in the Philippines, working internationally.",
  ogImage: "/images/brand/hero-signal-light.svg",
  siteName: SITE.name,
  tagline: SITE.tagline,
} as const;

export const PAGE_SEO = {
  home: {
    title: `${SITE.name} — ${SITE.role}`,
    description: DEFAULT_SEO.description,
  },
  work: {
    title: `Work — ${SITE.name}`,
    description:
      "Products, platforms, commerce experiences, and client systems built across 10 years of production work.",
  },
  about: {
    title: `About — ${SITE.name}`,
    description:
      "Senior full-stack engineer based in the Philippines. Design foundation, product ownership, and international client work since 2016.",
  },
  capabilities: {
    title: `Capabilities — ${SITE.name}`,
    description:
      "Product engineering, frontend systems, AI & automation, Shopify & commerce, and custom platform integrations.",
  },
  labs: {
    title: `Labs — ${SITE.name}`,
    description: "Open-source templates for marketing sites and full-stack monorepos.",
  },
  inquire: {
    title: `Inquire — ${SITE.name}`,
    description: `Start a conversation about a role, project, or collaboration. Email ${SITE.email}.`,
  },
  notFound: {
    title: `Page not found — ${SITE.name}`,
    description: "This page does not exist. Head home or browse selected work.",
  },
} as const;
