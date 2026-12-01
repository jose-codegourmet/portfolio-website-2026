import type { Metadata } from "next";
import { PageHero, PageMain, Pills } from "@/components/pages/PageShell";
import { GlyphText } from "@/components/ui/GlyphText";
import { LABS } from "@/data/site";

export const metadata: Metadata = { title: "Labs" };

export default function LabsPage() {
  return (
    <PageMain>
      <PageHero
        title="Labs"
        lead="Open-source templates I start real projects from. Free to fork, ready for production."
      />
      <section className="pg-sec">
        <div className="wrap">
          {LABS.map((l) => (
            <article key={l.title} className="lb">
              <a
                className="lb-img"
                href={l.live}
                target="_blank"
                rel="noopener"
                aria-label={`${l.title} live demo`}
              >
                {/* biome-ignore lint/performance/noImgElement: screenshot sized by CSS */}
                <img src={l.image} alt={`${l.title} preview`} loading="lazy" decoding="async" />
              </a>
              <div className="lb-txt">
                <GlyphText as="h2" className="cp-h" text={l.title} />
                <p className="cp-d">{l.desc}</p>
                <div className="cs-pills">
                  <Pills items={l.stack} />
                </div>
                <div className="lb-acts">
                  <a
                    className="pill pill-lg pill-signal"
                    href={l.live}
                    target="_blank"
                    rel="noopener"
                  >
                    Live demo ↗
                  </a>
                  <a
                    className="pill pill-lg pill-line"
                    href={l.github}
                    target="_blank"
                    rel="noopener"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageMain>
  );
}
