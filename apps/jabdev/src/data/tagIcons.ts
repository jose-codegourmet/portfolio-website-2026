/**
 * Icon for each capability tag. `slug` uses a brand logo from data/icons; `line` is a simple
 * 24x24 stroked path for ideas that have no brand mark.
 */
export const TAG_ICON: Record<string, { slug?: string; line?: string }> = {
  /* brands */
  React: { slug: "react" },
  "Next.js": { slug: "nextdotjs" },
  TypeScript: { slug: "typescript" },
  Motion: { slug: "framer" },
  GraphQL: { slug: "graphql" },
  PostgreSQL: { slug: "postgresql" },
  APIs: { slug: "openapiinitiative" },
  "Shopify OS 2": { slug: "shopify" },
  /* ideas */
  SaaS: { line: "M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z" },
  Salesforce: { line: "M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z M9 14h6" },
  Dashboards: { line: "M4 4h7v9H4z M13 4h7v5h-7z M13 11h7v9h-7z M4 15h7v5H4z" },
  "Design systems": {
    line: "M12 2.5l3.5 3.5L12 9.5 8.5 6z M6 8.5L9.5 12 6 15.5 2.5 12z M18 8.5l3.5 3.5-3.5 3.5-3.5-3.5z M12 14.5l3.5 3.5-3.5 3.5L8.5 18z",
  },
  Prototyping: { line: "M5 3l14 6-6 2-2 6z M13 13l5 5" },
  Performance: { line: "M4 16a8 8 0 1 1 16 0 M12 16l4-5" },
  Metafields: { line: "M3 12V4h8l10 10-8 8z M7.5 7.5h.01" },
  Liquid: { line: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" },
  Integrations: { line: "M9 3v5 M15 3v5 M7 8h10v3a5 5 0 0 1-10 0z M12 16v5" },
  "Chat UX": { line: "M4 5h16v11H9l-5 4z M8 10h8" },
  "Training data": {
    line: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  },
  "Multi-tenant": { line: "M12 3l9 4.5-9 4.5-9-4.5z M3 12l9 4.5 9-4.5 M3 16.5l9 4.5 9-4.5" },
  Observability: { line: "M3 12h4l3-7 4 14 3-7h4" },
  "Figma to code": { line: "M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16" },
};
