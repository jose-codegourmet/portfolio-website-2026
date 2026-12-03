/** Links from clients/<slug>/client.json; work-done lines condensed from major_features.md (one short sentence each). */
export type WorkItem = { t: string; d: string };

export const PROJECT_LINKS: Record<string, string[]> = {
  abakada: ["https://abkdco.com/", "https://www.instagram.com/abkdco"],
  agedandcharred: ["https://www.agedandcharred.com/"],
  chatsi: ["https://www.chatsi.ai/"],
  connexiocloud: ["https://connexiocloud.com/"],
  cpucoin: ["https://cpucoin.io/"],
  equilibrium: ["https://equilibrium.com/"],
  fitcover: ["https://fitcover.com/"],
  hangtimegear: ["https://www.hangtimegear.com/"],
  intimaterose: ["https://www.intimaterose.com/"],
  iress: ["https://www.iress.com/"],
  lxtoto: [],
  netcare: ["https://www.netcare.co.za/"],
  ourmoneymarket: ["https://ourmoneymarket.com/"],
  "palazzo-flower": ["https://www.palazzo-flower.com/"],
  runpacers: ["https://runpacers.com/"],
  sbx: ["https://sbx.com/"],
  sympl: ["https://gosympl.com/"],
  tweekit: ["https://tweekit.io/"],
  wasimil: ["https://www.wasimil.com/"],
  yandaaboriginalart: ["https://yandaaboriginalart.com.au/"],
};

export const PROJECT_WORK: Record<string, WorkItem[]> = {
  abakada: [
    {
      t: "Consultation",
      d: "Audited the store's theme, apps and speed, then delivered a clear, prioritised fix plan.",
    },
    {
      t: "Shop Optimization",
      d: "Cleaned up templates, images and navigation so collection drops load faster and sell smoother.",
    },
  ],
  agedandcharred: [
    {
      t: "Redesigned Home Page",
      d: "Rebuilt the home page around hero products, brand story and seasonal campaigns.",
    },
    {
      t: "Optimized Product Pages",
      d: "Sharper imagery and scannable details so kits and accessories sell with more polish.",
    },
    {
      t: "Shop Optimization",
      d: "Tightened theme performance and fixed UX friction to keep campaigns easy to run.",
    },
  ],
  chatsi: [
    {
      t: "Widget Creation",
      d: "Built the embeddable chat widget shoppers use to ask questions and get product guidance.",
    },
    {
      t: "Client Portal",
      d: "Gave merchants one place to set brand tone, review chats and manage product knowledge.",
    },
    {
      t: "Admin Portal",
      d: "Internal tools to oversee tenants, support merchants and keep the platform healthy.",
    },
    {
      t: "API for Widget and Portals",
      d: "One shared API for auth, settings, conversations and product data across every surface.",
    },
  ],
  connexiocloud: [
    {
      t: "Org-Based Packages",
      d: "Shared monorepo packages so every team reuses the same utilities and UI building blocks.",
    },
    {
      t: "Design System for Consuming Portals",
      d: "A design system every portal consumes, for consistent UI and faster frontend delivery.",
    },
  ],
  cpucoin: [
    {
      t: "Image Generation Portal",
      d: "A portal for generating and managing project imagery, replacing ad-hoc scripts.",
    },
    {
      t: "Go Scripts",
      d: "Go scripts that automated repetitive, performance-heavy backend tasks.",
    },
    {
      t: "Lightweight React Alternative",
      d: "A lean React-like runtime that shipped interactive UI with a much smaller footprint.",
    },
  ],
  equilibrium: [
    {
      t: "WordPress Themes",
      d: "Custom themes turning the brand and product story into reusable, structured layouts.",
    },
    {
      t: "WordPress Plugins",
      d: "Custom plugins for content and product workflows WordPress can't handle out of the box.",
    },
    {
      t: "Custom Post Types, Taxonomies, and Fields",
      d: "Structured content types so editors publish specialised pages without fragile builds.",
    },
    {
      t: "Legacy Site Migration",
      d: "Moved the old site onto a cleaner theme and architecture without losing content.",
    },
    {
      t: "MySQL Database Migration",
      d: "Migrated the database safely so content and relationships survived the relaunch intact.",
    },
  ],
  fitcover: [
    {
      t: "Redesigned Home Page",
      d: "A new home page spotlighting product ranges, promotions and the brand story.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer merchandising and smoother purchase flows across the whole catalogue.",
    },
    {
      t: "Shop Optimization",
      d: "Faster theme, better UX patterns and a store that handles campaign launches reliably.",
    },
    {
      t: "Multi-Store Management and Design",
      d: "Kept several regional storefronts on-brand while supporting their local differences.",
    },
  ],
  hangtimegear: [
    {
      t: "Redesigned Home Page",
      d: "A home page that sells the lifestyle first, with stronger paths into featured gear.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer details, imagery and buying cues for shoppers comparing gear.",
    },
    {
      t: "Managed Apps and Overall Store",
      d: "Ran the store and its apps day to day, keeping tooling in step with merchandising.",
    },
    {
      t: "Shop Optimization",
      d: "Cleaner UX and easier upkeep so campaign updates ship without friction.",
    },
  ],
  intimaterose: [
    {
      t: "Redesigned Home Page",
      d: "Clearer storytelling, product education and category discovery for new and returning customers.",
    },
    {
      t: "Optimized Product Pages",
      d: "Product pages that explain benefits and usage, building confidence to buy.",
    },
    {
      t: "Shop Optimization",
      d: "Removed friction across the shopping journey and kept merchandising easy as the brand grew.",
    },
    {
      t: "Multi-Store Management and Design",
      d: "Held one quality bar across several related Shopify storefronts.",
    },
  ],
  iress: [
    {
      t: "Micro Frontends",
      d: "A micro frontend architecture so product teams could build and ship independently.",
    },
    {
      t: "Client-Facing Apps",
      d: "Maintained production apps used daily by financial advisers, keeping them fast and reliable.",
    },
    {
      t: "Unit Tests",
      d: "Unit tests guarding critical UI behaviour, so changes shipped with confidence.",
    },
    {
      t: "iOS Build Updates",
      d: "Kept Cordova iOS builds current with platform rules and release pipelines.",
    },
    {
      t: "Legacy Systems Maintenance",
      d: "Kept legacy apps working while the wider platform moved to newer stacks.",
    },
  ],
  lxtoto: [
    {
      t: "Lotto Hong Kong Raffle App",
      d: "Built the raffle app that runs draws, entries and the player flows around them.",
    },
    {
      t: "Issue Fixes",
      d: "Tracked down and fixed production bugs to keep the app reliable day to day.",
    },
    {
      t: "Next.js Version Upgrade",
      d: "Upgraded Next.js for newer framework features and easier long-term upkeep.",
    },
    {
      t: "Biome Migration",
      d: "Moved linting and formatting to Biome for one consistent standard across the codebase.",
    },
  ],
  netcare: [
    {
      t: "Hospital and Network Pages",
      d: "Built pages for Netcare and each of its hospitals, so every facility's information is easy to find.",
    },
  ],
  ourmoneymarket: [
    {
      t: "Dashboard Page",
      d: "A borrower dashboard showing loan status and next steps at a glance.",
    },
    {
      t: "Loan Application Long Form",
      d: "A multi-step loan form with solid validation that guides applicants through a complex process.",
    },
    {
      t: "Page Speed Optimizations",
      d: "Faster key pages so applying for and managing a loan feels responsive.",
    },
  ],
  "palazzo-flower": [
    {
      t: "Redesigned Home Page",
      d: "A home page that showcases seasonal arrangements and gets shoppers to bouquets faster.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer bouquet details and a smoother path from browsing to checkout.",
    },
    {
      t: "Applied Minimog Theme",
      d: "Customised the Minimog theme into the foundation of the new Shopify store.",
    },
    {
      t: "Shop Optimization",
      d: "Better structure and speed so campaigns and catalogue updates stay manageable.",
    },
    {
      t: "Multi-Store Management and Design",
      d: "Kept brand presentation consistent across several storefronts.",
    },
    {
      t: "Shopify OS 1 to OS 2 Upgrade",
      d: "Upgraded to Online Store 2.0 for modern, section-based theme editing.",
    },
  ],
  runpacers: [
    {
      t: "Redesigned Home Page",
      d: "A home page that puts the running community, products and brand energy up front.",
    },
    {
      t: "Added Google Analytics",
      d: "Set up Google Analytics so merchandising and campaign decisions run on real data.",
    },
    {
      t: "Shopify OS 1 to OS 2 Upgrade",
      d: "Moved the store to Online Store 2.0 for flexible, section-based editing.",
    },
  ],
  sbx: [
    {
      t: "Whole Portal",
      d: "Built the portal shell (navigation, accounts and layout) that every other module plugs into.",
    },
    {
      t: "Chat System",
      d: "Real-time in-product chat that keeps players talking around live betting.",
    },
    {
      t: "Betting Module",
      d: "The core wagering flow, making placing and tracking bets clear and fast.",
    },
    {
      t: "Tiers Module",
      d: "Player progression tiers that add a rewards layer beyond one-off bets.",
    },
    {
      t: "Strapi Integration",
      d: "Strapi as the content layer, so the team updates content without code changes.",
    },
  ],
  sympl: [
    {
      t: "Page Builder Portal",
      d: "The portal where users assemble pages from building blocks and publish them.",
    },
    {
      t: "OpenAI API Integration",
      d: "AI-assisted content inside the builder, powered by the OpenAI API.",
    },
    {
      t: "npm Packages for the Page Builder",
      d: "Reusable builder features packaged on npm, so the platform is easy to extend.",
    },
  ],
  tweekit: [
    {
      t: "Portal Creation",
      d: "Built the main product portal, the core workspace for TweekIT users.",
    },
    {
      t: "Lightweight Frameworkless Landing Page",
      d: "A fast, framework-free landing page with almost no runtime overhead.",
    },
    {
      t: "Docs Page",
      d: "Documentation that lets developers get started without a live onboarding call.",
    },
  ],
  wasimil: [
    {
      t: "WordPress Marketing Site",
      d: "A custom WordPress marketing site that pitches Wasimil clearly and is easy for the team to update.",
    },
    {
      t: "Hotel Management App",
      d: "A React and Material UI app that gives hotel staff one place to run daily operations.",
    },
  ],
  yandaaboriginalart: [
    {
      t: "Redesigned Home Page",
      d: "A home page that makes discovering and buying artwork easier for local and overseas visitors.",
    },
    {
      t: "Added Google Analytics",
      d: "Set up Google Analytics to show how visitors browse and engage with the gallery.",
    },
    {
      t: "Shopify OS 1 to OS 2 Upgrade",
      d: "Upgraded to Online Store 2.0 for flexible merchandising and content sections.",
    },
  ],
};
