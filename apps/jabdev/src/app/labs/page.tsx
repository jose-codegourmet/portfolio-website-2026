import type { Metadata } from "next";
import Link from "next/link";
import { PageMain } from "@/components/pages/PageShell";
import { Arrow } from "@/components/ui/Glyph";
import { GlyphText } from "@/components/ui/GlyphText";
import { Pic } from "@/components/ui/Pic";
import { LABS } from "@/data/labs";

export const metadata: Metadata = { title: "Labs" };

export default function LabsPage() {
  return (
    <PageMain>
      <section className="wk-hero lab-hero">
        <div className="wrap">
          <GlyphText as="h1" className="wk-h" text="Labs" underline>
            <span className="wk-dot">.</span>
          </GlyphText>
          <p className="wk-lead">
            Open-source templates I start real products from. Free to fork, ready for production,
            and kept up to date as the stack moves.
          </p>
        </div>
      </section>
      <section className="wk-sec">
        <div className="wrap">
          <ul className="lab-list">
            {LABS.map((l, i) => {
              return (
                <li key={l.slug} className="lab-card">
                  <Link
                    className="lab-card-media"
                    href={`/labs/${l.slug}`}
                    aria-label={`${l.title}: ${l.kind}`}
                  >
                    <Pic src={l.thumb} alt="" loading="lazy" decoding="async" />
                    <span className="lab-card-tag" aria-hidden="true">
                      Lab {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="go" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                  <div className="lab-card-body">
                    <h2 className="lab-card-t">
                      <Link href={`/labs/${l.slug}`}>{l.title}</Link>
                    </h2>
                    <p className="lab-card-k">
                      {l.kind} · {l.bestFor}
                    </p>
                    <p className="lab-card-d">{l.ex}</p>
                    <div className="lab-card-acts">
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
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </PageMain>
  );
}
