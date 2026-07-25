export const ROUTES = {
  home: "/",
  work: "/work",
  project: (slug: string) => `/work/${slug}`,
  capabilities: "/capabilities",
  about: "/about",
  labs: "/labs",
  inquire: "/inquire",
  privacy: "/privacy",
} as const;

export type RouteKey = keyof typeof ROUTES;
