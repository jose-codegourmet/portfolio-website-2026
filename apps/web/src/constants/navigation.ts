import { ROUTES } from "./routes";

export const NAV_LINKS = [
  { label: "Work", href: ROUTES.work, index: "01" },
  { label: "Capabilities", href: ROUTES.capabilities, index: "02" },
  { label: "About", href: ROUTES.about, index: "03" },
  { label: "Inquire", href: ROUTES.inquire, index: "04" },
] as const;
