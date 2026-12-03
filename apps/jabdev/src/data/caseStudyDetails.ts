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
      t: "Speed Insights",
      d: "Reviewed the store's speed insights and pinpointed what was slowing pages down.",
    },
    {
      t: "Online Store 2.0",
      d: "Laid out what upgrading the theme to Online Store 2.0 would change and why it pays off.",
    },
    {
      t: "Sections & Theme Customisation",
      d: "Walked the team through sections and theme settings so each drop can get its own pages.",
    },
  ],
  agedandcharred: [
    {
      t: "Redesigned Home Page",
      d: "A home page that sells the smoke-and-fire ritual and gets shoppers to kits fast.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer kits, flavours and bundles with a shorter path to checkout.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
    },
  ],
  chatsi: [
    {
      t: "Chat Widget",
      d: "Created the embeddable widget shoppers use to ask questions, compare products and add to cart.",
    },
    {
      t: "Admin Dashboard",
      d: "Created the dashboard for conversations, shoppers, recommendations and AI usage at a glance.",
    },
    {
      t: "Merchant Tracker",
      d: "Added a merchant tracker so the team can follow every merchant from one place.",
    },
    {
      t: "Client Portal",
      d: "Gave merchants one place to set brand tone, review chats and manage product knowledge.",
    },
    {
      t: "Shared API",
      d: "One API for auth, settings, conversations and product data across the widget and portals.",
    },
    {
      t: "Next.js Monorepo",
      d: "Maintained the Next.js app monorepo the widget, portals and API all ship from.",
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
      d: "A home page that leads with the products and their matte, sweat-proof finish.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer shades, benefits and reviews with a smoother path to checkout.",
    },
    {
      t: "Multi-Store Design",
      d: "One consistent standard across several Shopify Plus storefronts.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
    },
  ],
  hangtimegear: [
    {
      t: "Redesigned Home Page",
      d: "A home page that shows the KOALA harness out on real adventures.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer product, reviews and bundles so buyers commit with confidence.",
    },
    {
      t: "Managed Apps and Store",
      d: "Kept apps lean and the store running smoothly through campaigns.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
    },
  ],
  intimaterose: [
    {
      t: "Redesigned Home Page",
      d: "A calmer home page that guides women to the right care quickly.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clear, sensitive product education and a smoother path to checkout.",
    },
    {
      t: "Multi-Store Design",
      d: "Kept the look consistent across several storefronts.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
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
      t: "Figma Design",
      d: "Designed the new store in Figma before a line of Liquid was written.",
    },
    {
      t: "Redesigned Home Page",
      d: "A home page that showcases seasonal arrangements and gets shoppers to bouquets faster.",
    },
    {
      t: "Optimized Product Pages",
      d: "Clearer bouquet details and a smoother path from browsing to checkout.",
    },
    {
      t: "Menu & Cart Sidebars",
      d: "A shop mega menu, a mobile menu sidebar and a cart sidebar that keeps shoppers on the page.",
    },
    {
      t: "Online Store 2.0 Upgrade",
      d: "Moved the store from Online Store 1.0 to 2.0 with Theme Kit, built on the Minimog theme.",
    },
    {
      t: "Speed Testing",
      d: "Added speed testing so page performance is measured, not guessed.",
    },
    {
      t: "SEO",
      d: "Set up SEO so collections and bouquets are easier to find in search.",
    },
    {
      t: "Multi-Store Design",
      d: "Kept the brand's look consistent across several storefronts.",
    },
  ],
  runpacers: [
    {
      t: "Redesigned Home Page",
      d: "A home page built around races, footwear and community runs.",
    },
    {
      t: "Google Analytics",
      d: "Set up Google Analytics so the team can see how runners shop.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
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
      d: "A homepage that puts the paintings and artists first.",
    },
    {
      t: "Google Analytics",
      d: "Set up Google Analytics so the gallery can see what collectors look at.",
    },
    {
      t: "Online Store 2.0 Conversion",
      d: "Converted the store from the old Shopify theme to Online Store 2.0, with sections everywhere.",
    },
    {
      t: "Custom Theme Optimisation",
      d: "Optimised the custom theme with Theme Kit, Gulp and lean Liquid so it stays fast and easy to edit.",
    },
    {
      t: "Page Speed",
      d: "Cut heavy scripts, apps and images so pages load and respond quickly.",
    },
    {
      t: "SEO",
      d: "Tidied titles, meta, headings and structured data so products are easier to find in search.",
    },
    {
      t: "Responsive Design",
      d: "Made every template hold up from small phones to wide desktops.",
    },
  ],
};
