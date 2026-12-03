import Link from "next/link";
import { LABS } from "@/data/labs";
import { Parallax, Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { Arrow } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";
import { Pic } from "../ui/Pic";
import { TechStack } from "../ui/TechStack";

export function LabsSection() {
  return (
    <section className="sec labs x" id="labs" aria-labelledby="labs-h">
      <div className="wrap">
        <Parallax speed={0.05}>
          <Reveal className="grid sec-head" mask>
            <GlyphText as="h2" className="disp" id="labs-h" text="Labs" underline />
          </Reveal>
        </Parallax>
        <Reveal as="p" className="lx-lead" delay={0.1}>
          Open-source templates I start real products from. Free to fork, production-ready, and kept
          up to date.
        </Reveal>
        <Stagger className="lx" id="labs-list">
          {LABS.map((l, i) => (
            <StaggerItem key={l.slug} as="article" className="lx-card">
              <Link
                className="lx-shot"
                href={`/labs/${l.slug}`}
                aria-label={`${l.title}: ${l.kind}`}
              >
                <Pic src={l.thumb} alt="" loading="lazy" decoding="async" />
                <span className="lx-badge">
                  <i aria-hidden="true" />
                  Open source
                </span>
                <span className="go" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
              <div className="lx-body">
                <span className="lx-n lab-mono">
                  Lab {String(i + 1).padStart(2, "0")} · {l.kind}
                </span>
                <h3 className="lx-t">
                  <Link href={`/labs/${l.slug}`}>{l.title}</Link>
                </h3>
                <p className="lx-d">{l.ex}</p>
                <TechStack items={l.tools.slice(0, 5)} />
                <div className="lx-acts">
                  <Link className="pill pill-signal" href={`/labs/${l.slug}`}>
                    Read the lab &rarr;
                  </Link>
                  <a className="pill pill-line" href={l.live} target="_blank" rel="noopener">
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
