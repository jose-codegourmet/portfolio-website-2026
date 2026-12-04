import type { Metadata } from "next";
import { AboutStory } from "@/components/home/AboutStory";
import { PageHero, PageMain } from "@/components/pages/PageShell";
import { Toolbox } from "@/components/pages/Toolbox";
import { GlyphText } from "@/components/ui/GlyphText";
import { Pic } from "@/components/ui/Pic";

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
    "Startups and international clients",
    "I've joined startups early and helped ship them to where they needed to be, building the shared patterns the rest of the product grew on. Most of that work has been remote from Cebu, with clients around the world.",
  ],
  [
    "Current focus",
    "AI-enabled products, automation, frontend systems, and usable software that survives contact with real users.",
  ],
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
            <Pic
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
          <Toolbox />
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
