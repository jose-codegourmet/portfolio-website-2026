import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CaseRing } from "@/components/pages/CaseRing";
import { PageMain } from "@/components/pages/PageShell";
import { ShotCarousel } from "@/components/pages/ShotCarousel";
import { Arrow, Glyph } from "@/components/ui/Glyph";
import { GlyphText } from "@/components/ui/GlyphText";
import { Pic } from "@/components/ui/Pic";
import { TechStack } from "@/components/ui/TechStack";
import { LABS } from "@/data/labs";

type Params = { params: Promise<{ slug: string }> };

/** Portrait banner for portrait screens: `hero.m.webp` (1080w) and `hero.p.webp` (1520w). */
function heroPortrait(slug: string) {
  const dir = `/labs/${slug}`;
  const has = (f: string) => existsSync(join(process.cwd(), "public", dir, f));
  return has("hero.m.webp") && has("hero.p.webp")
    ? `${dir}/hero.m.webp 1080w, ${dir}/hero.p.webp 1520w`
    : undefined;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LABS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const l = LABS.find((x) => x.slug === slug);
  return l ? { title: `${l.title} · Labs`, description: l.ex } : {};
}

const pad = (n: number) => String(n).padStart(2, "0");

/** A lab chapter: mono `// label`, display title with a glyph, then the content. */
function Chapter({
  n,
  label,
  title,
  id,
  children,
  className,
}: {
  n: number;
  label: string;
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`cs-sec lab-sec${className ? ` ${className}` : ""}`} aria-labelledby={id}>
      <p className="lab-k">
        <span>{pad(n)}</span> {"// "}
        {label}
      </p>
      <h2 className="cs-sec-h" id={id}>
        {title}
        <span className="cs-sec-g">
          <Glyph name="orbit" />
        </span>
      </h2>
      <div className="cs-sec-b">{children}</div>
    </section>
  );
}

export default async function LabPage({ params }: Params) {
  const { slug } = await params;
  const i = LABS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const l = LABS[i];
  const next = LABS[(i + 1) % LABS.length];
  const longestWord = Math.max(...l.title.split(/\s+/).map((w) => w.length));

  return (
    <PageMain>
      <article className="cs lab">
        <header className="wrap cs-head lab-head" style={{ "--w": longestWord } as CSSProperties}>
          <div className="cs-top">
            <Link className="pill pill-line" href="/labs">
              &larr; All labs
            </Link>
            <p className="cs-count lab-count">
              <span aria-hidden="true">
                Lab <b>{pad(i + 1)}</b> / {pad(LABS.length)}
              </span>
              <span className="sr">
                Lab {i + 1} of {LABS.length}
              </span>
            </p>
            {LABS.length > 1 ? (
              <div className="cs-nav">
                <Link
                  className="pill pill-line"
                  href={`/labs/${next.slug}`}
                  aria-label={`Next lab: ${next.title}`}
                >
                  <span className="cs-nav-t">{next.title}</span> &rarr;
                </Link>
              </div>
            ) : null}
          </div>

          <div className="intro cs-intro">
            <p className="intro-who">
              <b>Open-source template</b>
              {l.kind}
            </p>
            <div className="intro-pills">
              <span className="pill pill-signal lab-os">
                <i className="dot" aria-hidden="true" />
                Open source
              </span>
              <span className="pill pill-line">Template</span>
              <span className="pill pill-line">{l.year}</span>
            </div>
          </div>

          <GlyphText as="h1" className="cs-h" text={l.title} underline />

          <div className="cs-lede">
            <p className="cs-story">{l.ex}</p>
            <CaseRing
              href={l.github}
              external
              label={`${l.title} on GitHub (opens in a new tab)`}
              text="Fork it on GitHub ✳ Free to use ✳ "
            />
          </div>

          <dl className="cs-facts lab-facts" aria-label="Template info">
            <div>
              <dt>Type</dt>
              <dd>Template</dd>
            </div>
            <div>
              <dt>Best for</dt>
              <dd>{l.bestFor}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{l.year}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd className="cs-links">
                <a className="pill pill-line" href={l.live} target="_blank" rel="noopener">
                  <span className="pill-t">Live demo</span> <Arrow />
                </a>
                <a className="pill pill-line" href={l.github} target="_blank" rel="noopener">
                  <span className="pill-t">GitHub</span> <Arrow />
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <figure className="cs-hero">
          <Pic
            src={l.thumb}
            portrait={heroPortrait(l.slug)}
            alt={`${l.title} screenshot`}
            decoding="async"
          />
        </figure>

        <div className="wrap">
          <section className="cs-problem lab-why" aria-labelledby="lab-why">
            <p className="lab-k">
              <span>01</span> {"// "}Why it exists
            </p>
            <h2 className="sr" id="lab-why">
              Why it exists
            </h2>
            <p className="cs-problem-t">
              <span className="cs-problem-g" aria-hidden="true">
                <Glyph name="orbit" />
              </span>
              {l.problem}
            </p>
          </section>

          <section className="cs-sec cs-solve lab-inside" aria-labelledby="lab-inside">
            <div className="cs-solve-l">
              <p className="lab-k">
                <span>02</span> {"// "}What you get
              </p>
              <h2 className="cs-sec-h" id="lab-inside">
                What&rsquo;s in the box
                <span className="cs-sec-g">
                  <Glyph name="spark" />
                </span>
              </h2>
              <p className="cs-text">{l.solution}</p>
            </div>
            <ol className="lab-feats">
              {l.features.map((f, k) => (
                <li key={f.t}>
                  <span className="lab-feat-n">{pad(k + 1)}</span>
                  <span className="lab-feat-t">{f.t}</span>
                  <span className="lab-feat-d">{f.d}</span>
                </li>
              ))}
            </ol>
          </section>

          <Chapter n={3} label="Tech & tools" title="Built with" id="lab-tools">
            <TechStack items={l.tools} />
          </Chapter>

          {l.gallery.length ? (
            <Chapter n={4} label="Screenshots" title="Take a look" id="lab-shots">
              <ShotCarousel shots={l.gallery} title={l.title} />
            </Chapter>
          ) : null}
        </div>

        {LABS.length > 1 ? (
          <Link className="cs-next lab-next" href={`/labs/${next.slug}`}>
            <span className="wrap">
              <span className="cs-next-k">Next lab</span>
              <span className="cs-next-t">
                {next.title} <Arrow />
              </span>
              <span className="cs-next-d">{next.kind}</span>
              <Pic className="cs-next-img" src={next.thumb} alt="" loading="lazy" />
            </span>
          </Link>
        ) : null}
      </article>
    </PageMain>
  );
}
