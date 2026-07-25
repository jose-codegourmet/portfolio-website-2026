export type Lab = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: readonly string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
};

export const LABS = [
  {
    id: "marketing-web-template",
    title: "Marketing Web Template",
    eyebrow: "Open Source · fe-template",
    description:
      "A production-ready foundation for polished marketing, landing, portfolio, and product websites.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "shadcn/ui", "pnpm"],
    liveUrl: "https://fe-template.joseadrianbuctuanon.dev/",
    githubUrl: "https://github.com/jose-codegourmet/fe-template",
    image: "/images/labs/fe-template.png",
  },
  {
    id: "multi-web-template",
    title: "Multi-Web Monorepo Template",
    eyebrow: "Open Source · fe-multi-web-template",
    description:
      "A full-stack monorepo for teams building a public marketing site and an authenticated admin portal.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Prisma", "Supabase", "Turborepo"],
    liveUrl: "https://fe-template-web-9t3u.vercel.app/",
    githubUrl: "https://github.com/jose-codegourmet/fe-multi-web-template",
    image: "/images/labs/fe-multi-web-template.png",
  },
] as const satisfies readonly Lab[];
