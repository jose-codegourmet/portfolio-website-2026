import Link from "next/link";
import { LABS } from "@/data/site";
import { Parallax, Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { Arrow } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";
import { Pic } from "../ui/Pic";

export function LabsSection() {
  return (
    <section className="sec labs x" id="labs" aria-labelledby="labs-h">
      <div className="wrap">
        <Parallax speed={0.05}>
          <Reveal className="grid sec-head" mask>
            <GlyphText as="h2" className="disp" id="labs-h" text="Open source" underline />
          </Reveal>
        </Parallax>
        <Reveal as="p" className="lx-lead" delay={0.1}>
          Two open-source templates I start real products from. Free to fork, production-ready, and
          kept up to date.
        </Reveal>
        <Stagger className="lx" id="labs-list">
          {LABS.map((l, i) => (
            <StaggerItem key={l.title} as="article" className="lx-card">
              <a
                className="lx-shot"
                href={l.live}
                target="_blank"
                rel="noopener"
                aria-label={`${l.title} live demo`}
              >
                <Pic src={l.image} alt={`${l.title} preview`} loading="lazy" decoding="async" />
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
            </StaggerItem>
          ))}
        </Stagger>
        <p className="lx-more">
          <Link className="pill pill-lg pill-line" href="/labs">
            Explore Labs &rarr;
          </Link>
        </p>
      </div>
    </section>
  );
}
