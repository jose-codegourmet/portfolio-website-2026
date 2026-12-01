import Link from "next/link";
import { LABS } from "@/data/site";
import { Arrow } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";

export function LabsSection() {
  return (
    <section className="sec labs x" id="labs" aria-labelledby="labs-h">
      <div className="wrap">
        <div className="grid sec-head">
          <GlyphText as="h2" className="disp" id="labs-h" text="Open source" underline />
        </div>
        <p className="lx-lead">
          Two open-source templates I start real products from. Free to fork, production-ready, and
          kept up to date.
        </p>
        <div className="lx" id="labs-list">
          {LABS.map((l, i) => (
            <article key={l.title} className="lx-card">
              <a
                className="lx-shot"
                href={l.live}
                target="_blank"
                rel="noopener"
                aria-label={`${l.title} live demo`}
              >
                {/* biome-ignore lint/performance/noImgElement: screenshot sized by CSS */}
                <img src={l.image} alt={`${l.title} preview`} loading="lazy" decoding="async" />
                <span className="lx-badge">
                  <i aria-hidden="true" />
                  Open source
                </span>
                <span className="go" aria-hidden="true">
                  <Arrow />
                </span>
              </a>
              <div className="lx-body">
                <span className="lx-n">0{i + 1}</span>
                <h3 className="lx-t">{l.title}</h3>
                <p className="lx-d">{l.desc}</p>
                <div className="cs-pills">
                  {l.stack.map((s) => (
                    <span key={s} className="pill pill-line">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="lx-acts">
                  <a className="pill pill-signal" href={l.live} target="_blank" rel="noopener">
                    Live demo ↗
                  </a>
                  <a className="pill pill-line" href={l.github} target="_blank" rel="noopener">
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="lx-more">
          <Link className="pill pill-lg pill-line" href="/labs">
            Explore Labs &rarr;
          </Link>
        </p>
      </div>
    </section>
  );
}
