import type { Metadata } from "next";
import { PageMain } from "@/components/pages/PageShell";
import { WorkGrid } from "@/components/pages/WorkGrid";
import { GlyphText } from "@/components/ui/GlyphText";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <PageMain>
      <section className="wk-hero">
        <div className="wrap">
          <GlyphText as="h1" className="wk-h" text="Work" underline>
            <span className="wk-dot">.</span>
          </GlyphText>
          <p className="wk-lead">
            {PROJECTS.length} products shipped for teams in fintech, iGaming, AI, commerce, and
            healthcare. Interfaces people actually use, built on systems that hold up after launch.
          </p>
        </div>
      </section>
      <section className="wk-sec">
        <div className="wrap">
          <WorkGrid />
        </div>
      </section>
    </PageMain>
  );
}
