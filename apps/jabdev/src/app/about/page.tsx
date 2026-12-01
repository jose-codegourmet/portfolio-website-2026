import type { Metadata } from "next";
import { AboutStory } from "@/components/home/AboutStory";
import { PageHero, PageMain, Pills } from "@/components/pages/PageShell";
import { GlyphText } from "@/components/ui/GlyphText";

export const metadata: Metadata = { title: "About" };

const CHAPTERS = [
  [
    "Graphic-design foundation",
    "I started in design. That still shapes how I judge hierarchy, spacing, and whether an interface feels usable.",
  ],
  [
    "Transition into frontend",
    "Moving into engineering meant learning to ship interfaces that hold up under real product constraints, not just look finished in a mockup.",
  ],
  [
    "Full-stack and product ownership",
    "I took on APIs, integrations, and system decisions so the frontend was never isolated from how the product actually works.",
  ],
  [
    "Startup and team growth",
    "At SBX I worked while the team scaled from roughly 7 to 50 people, building shared patterns as scope and headcount grew.",
  ],
  [
    "Current focus",
    "AI-enabled products, automation, frontend systems, and usable software that survives contact with real users.",
  ],
];
const TOOLBOX: [string, string[]][] = [
  [
    "Product and frontend",
    ["React", "Next.js", "TypeScript", "Tailwind CSS", "Design systems", "Testing", "Motion"],
  ],
  [
    "Backend and data",
    ["Node.js", "NestJS", "PostgreSQL", "Supabase", "Prisma", "GraphQL", "REST"],
  ],
  ["Commerce and content", ["Shopify", "Liquid", "Hydrogen", "Contentful", "Sanity", "Strapi"]],
  ["Platform and delivery", ["Vercel", "AWS", "Docker", "CI/CD", "Analytics"]],
];
const INDUSTRIES = [
  "Fintech",
  "iGaming",
  "AI",
  "E-commerce",
  "SaaS",
  "Healthcare",
  "Fitness",
  "Retail",
  "Web3",
  "Hospitality",
];

export default function AboutPage() {
  return (
    <PageMain>
      <PageHero
        title="About"
        lead="Design first, then code. Ten years of shipping products for teams around the world, from Cebu."
      />
      <section className="pg-sec">
        <div className="wrap ab-intro">
          <AboutStory />
          <figure className="ab-fig">
            {/* biome-ignore lint/performance/noImgElement: character art sized by CSS */}
            <img
              src="/cap/c5.webp"
              alt="Jose Adrian's character sketching at a desk"
              loading="lazy"
            />
          </figure>
        </div>
      </section>
      <section className="pg-sec pg-dark">
        <div className="wrap">
          <GlyphText as="h2" className="pg-h2" text="How I got here" underline />
          <ol className="ab-ch">
            {CHAPTERS.map(([t, b], i) => (
              <li key={t}>
                <span className="ab-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pg-sec">
        <div className="wrap">
          <GlyphText as="h2" className="pg-h2" text="Toolbox" underline />
          <div className="ab-sk">
            {TOOLBOX.map(([t, s]) => (
              <div key={t}>
                <h3>{t}</h3>
                <div className="cs-pills">
                  <Pills items={s} />
                </div>
              </div>
            ))}
          </div>
          <GlyphText as="h2" className="pg-h2 ab-ind-h" text="Industries" underline />
          <p className="ab-ind">
            {INDUSTRIES.map((x, i) => (
              <span key={x} style={{ display: "contents" }}>
                {i > 0 ? <i aria-hidden="true">/</i> : null}
                <span>{x}</span>
              </span>
            ))}
          </p>
        </div>
      </section>
    </PageMain>
  );
}
