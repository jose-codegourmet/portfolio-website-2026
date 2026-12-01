import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageMain, Pills } from "@/components/pages/PageShell";
import { Arrow } from "@/components/ui/Glyph";
import { GlyphText } from "@/components/ui/GlyphText";
import { projectByTitle } from "@/data/projects";
import { CAPS } from "@/data/site";

export const metadata: Metadata = { title: "Capabilities" };

export default function CapabilitiesPage() {
  return (
    <PageMain>
      <PageHero
        title="What I build"
        lead="Six things I do well, from first sketch to shipped, maintainable software."
      />
      <section className="pg-sec">
        <div className="wrap">
          {CAPS.map((c, i) => (
            <article key={c.title} className="cp-row">
              <figure className="cp-img">
                {/* biome-ignore lint/performance/noImgElement: character art sized by CSS */}
                <img src={`/cap/c${i}.webp`} alt="" loading="lazy" decoding="async" />
              </figure>
              <div className="cp-txt">
                <span className="cp-n">{c.n}</span>
                <GlyphText as="h2" className="cp-h" text={c.title} />
                <p className="cp-d">{c.desc}</p>
                <div className="cs-pills">
                  <Pills items={c.tags} />
                </div>
                <p className="cp-seen">Seen in</p>
                <div className="cs-pills">
                  {c.work.map((w) => (
                    <Link
                      key={w}
                      className="pill pill-solid"
                      href={`/work/${projectByTitle(w)?.slug ?? ""}`}
                    >
                      {w} <Arrow />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageMain>
  );
}
