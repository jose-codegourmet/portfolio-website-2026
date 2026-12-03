import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { CaseRing } from "@/components/pages/CaseRing";
import { PageMain } from "@/components/pages/PageShell";
import { ShotCarousel } from "@/components/pages/ShotCarousel";
import { Arrow, Glyph } from "@/components/ui/Glyph";
import { GlyphText } from "@/components/ui/GlyphText";
import { Pic } from "@/components/ui/Pic";
import { TechStack } from "@/components/ui/TechStack";
import { CASE_STUDIES } from "@/data/caseStudies";
import { PROJECT_LINKS, PROJECT_WORK } from "@/data/caseStudyDetails";
import { PROJECTS, type Project } from "@/data/projects";
import { STATUS_LABEL } from "@/data/site";
import type { GlyphName } from "@/lib/glyphs";

type Params = { params: Promise<{ slug: string }> };

/**
 * Portrait banner for portrait screens, when the project has one:
 * `hero.m.webp` (1080w, phones) and `hero.p.webp` (1520w, tablets / high-DPR phones).
 */
function heroPortrait(slug: string) {
  const dir = `/case/${slug}`;
  const has = (f: string) => existsSync(join(process.cwd(), "public", dir, f));
  return has("hero.m.webp") && has("hero.p.webp")
    ? `${dir}/hero.m.webp 1080w, ${dir}/hero.p.webp 1520w`
    : undefined;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: `${p.desc}. ${p.ex}` } : {};
}

/** Projects that share the most industries and focus areas with `p`, newest first on ties. */
function relatedTo(p: Project, exclude: string[], n = 3) {
  return PROJECTS.filter((x) => x.slug !== p.slug && !exclude.includes(x.slug))
    .map((x) => ({
      x,
      score:
        x.industries.filter((t) => p.industries.includes(t)).length * 2 +
        x.cats.filter((t) => p.cats.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || b.x.year - a.x.year)
    .slice(0, n)
    .map((r) => r.x);
}

/** Flat brand glyphs for the feature cards, in turn. */
const FEAT_GLYPHS: GlyphName[] = [
  "burst",
  "pinwheel",
  "clover",
  "sqcirc",
  "flower",
  "rays",
  "orbit",
  "spark",
];

/** A case study chapter: mono micro-label, big display title with its glyph, then the content. */
function Section({
  n,
  label,
  title,
  glyph,
  id,
  children,
}: {
  n: string;
  label: string;
  title: string;
  glyph: GlyphName;
  id: string;
  children: ReactNode;
}) {
  return (
    <section className="cs-sec" aria-labelledby={id}>
      <p className="cs-sec-k">
        <span>{n}</span> / {label}
      </p>
      <h2 className="cs-sec-h" id={id}>
        {title}
        <span className="cs-sec-g">
          <Glyph name={glyph} />
        </span>
      </h2>
      <div className="cs-sec-b">{children}</div>
    </section>
  );
}

/** A hairline across the grid with a lime glyph sitting on it, between chapters. */
function Break({ glyph }: { glyph: GlyphName }) {
  return (
    <div className="cs-break" aria-hidden="true">
      <span>
        <Glyph name={glyph} />
      </span>
    </div>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const cs = CASE_STUDIES[p.slug];
  const tools = cs?.tools.length ? cs.tools : p.stack.split(" · ");
  const shots = p.gallery;
  const related = relatedTo(p, [next.slug]);
  /* draft testimonials (wording not yet approved by the person quoted) never ship to production */
  const quote =
    cs?.testimonial && (!cs.testimonial.draft || process.env.NODE_ENV !== "production")
      ? cs.testimonial
      : undefined;
  /* the title wraps between words, so its size is set by the longest word (see .cs-h) */
  const longestWord = Math.max(...p.title.split(/\s+/).map((w) => w.length));
  const work = PROJECT_WORK[p.slug] ?? [];
  const links = PROJECT_LINKS[p.slug] ?? [];

  return (
    <PageMain>
      <article className="cs">
        {/* header */}
        <header className="wrap cs-head" style={{ "--w": longestWord } as CSSProperties}>
          {/* top bar: back to the list, where this case sits in the run, prev / next */}
          <div className="cs-top">
            <Link className="pill pill-line" href="/work">
              &larr; All work
            </Link>
            <p className="cs-count">
              <span aria-hidden="true">
                Case <b>{String(i + 1).padStart(2, "0")}</b> /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <span className="sr">
                Case {i + 1} of {PROJECTS.length}
              </span>
            </p>
            <div className="cs-nav">
              <Link
                className="pill pill-line"
                href={`/work/${prev.slug}`}
                aria-label={`Previous project: ${prev.title}`}
              >
                &larr; <span className="cs-nav-t">{prev.title}</span>
              </Link>
              <Link
                className="pill pill-line"
                href={`/work/${next.slug}`}
                aria-label={`Next project: ${next.title}`}
              >
                <span className="cs-nav-t">{next.title}</span> &rarr;
              </Link>
            </div>
          </div>

          {/* intro row, like the home hero: who it was for, then status pills */}
          <div className="intro cs-intro">
            <p className="intro-who">
              <b>{p.client ?? p.title}</b>
              {p.desc}
            </p>
            <div className="intro-pills">
              <span className="pill pill-line">
                <i className="dot" aria-hidden="true" />
                {STATUS_LABEL[p.status]}
              </span>
              <span className="pill pill-line">{p.year}</span>
              {p.industries.slice(0, 2).map((x) => (
                <span key={x} className="pill pill-line">
                  {x}
                </span>
              ))}
            </div>
          </div>

          <GlyphText as="h1" className="cs-h" text={p.title} underline />

          {/* story + call to action ring */}
          <div className="cs-lede">
            <p className="cs-story">{p.ex}</p>
            {links.length ? (
              <CaseRing
                href={links[0]}
                external
                label={`Visit ${new URL(links[0]).hostname.replace(/^www\./, "")} (opens in a new tab)`}
                text="Visit the live site ✳ See it in action ✳ "
              />
            ) : (
              <CaseRing
                href="#cs-solution"
                label="Read the case study"
                text="Read the case study ✳ How it was built ✳ "
              />
            )}
          </div>

          {/* facts on the grid: mono labels, hairline cells */}
          <dl className="cs-facts" aria-label="Project info">
            <div>
              <dt>Client</dt>
              <dd>{p.client ?? p.title}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{p.industries.join(", ") || "Product"}</dd>
            </div>
            {links.length ? (
              <div>
                <dt>Links</dt>
                <dd className="cs-links">
                  {links.map((u) => (
                    <a key={u} className="pill pill-line" href={u} target="_blank" rel="noopener">
                      <span className="pill-t">{new URL(u).hostname.replace(/^www\./, "")}</span>{" "}
                      <Arrow />
                    </a>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>
        </header>
        {p.thumb ? (
          <figure className="cs-hero">
            <Pic
              src={p.thumb}
              portrait={heroPortrait(p.slug)}
              alt={`${p.title} screenshot`}
              decoding="async"
            />
          </figure>
        ) : null}

        <div className="wrap">
          {cs ? (
            <section className="cs-problem" aria-labelledby="cs-problem">
              <p className="cs-sec-k">
                <span>01</span> / Problem
              </p>
              <h2 className="sr" id="cs-problem">
                Problem
              </h2>
              <p className="cs-problem-t">
                <span className="cs-problem-g" aria-hidden="true">
                  <Glyph name="burst" />
                </span>
                {cs.problem}
              </p>
            </section>
          ) : null}

          {cs ? (
            <section className="cs-sec cs-solve" aria-labelledby="cs-solution">
              <div className="cs-solve-l">
                <p className="cs-sec-k">
                  <span>02</span> / Solution
                </p>
                <h2 className="cs-sec-h" id="cs-solution">
                  How I solved it
                  <span className="cs-sec-g">
                    <Glyph name="spark" />
                  </span>
                </h2>
                <p className="cs-text">{cs.solution}</p>
              </div>
              {cs.features.length ? (
                <ol className="cs-feats">
                  {cs.features.map((f, k) => (
                    <li key={f}>
                      <span className="cs-feat-g" aria-hidden="true">
                        <Glyph name={FEAT_GLYPHS[k % FEAT_GLYPHS.length]} />
                      </span>
                      <span className="cs-feat-n">{String(k + 1).padStart(2, "0")}</span>
                      <span className="cs-feat-t">{f}</span>
                      {work.find((w) => w.t === f)?.d ? (
                        <span className="cs-feat-d">{work.find((w) => w.t === f)?.d}</span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              ) : null}
            </section>
          ) : null}

          {cs ? <Break glyph="pinwheel" /> : null}

          <Section
            n={cs ? "03" : "01"}
            label="Tech & tools"
            title="Built with"
            glyph="clover"
            id="cs-tools"
          >
            <TechStack items={tools} />
          </Section>
        </div>

        {quote ? (
          <section className="cs-quote" aria-labelledby="cs-quote-h">
            <div className="wrap">
              <p className="cs-sec-k">
                <span>{cs ? "04" : "02"}</span> / Testimonial
              </p>
              <h2 className="sr" id="cs-quote-h">
                What {quote.name} said
              </h2>
              <figure className="cs-quote-f">
                <span className="cs-quote-g" aria-hidden="true">
                  <Glyph name="flower" />
                </span>
                <blockquote>
                  <p>{quote.quote}</p>
                </blockquote>
                <figcaption>
                  <b>
                    {quote.name}
                    {quote.draft ? (
                      <span className="cs-quote-draft">Draft · pending approval</span>
                    ) : null}
                  </b>
                  <span>{quote.role}</span>
                </figcaption>
              </figure>
            </div>
          </section>
        ) : null}

        <div className="wrap">
          {shots.length ? (
            <>
              <Break glyph="rays" />
              <Section
                n={String((cs ? 4 : 2) + (quote ? 1 : 0)).padStart(2, "0")}
                label="Screenshots"
                title="The work"
                glyph="sqcirc"
                id="cs-shots"
              >
                <ShotCarousel shots={shots} title={p.title} />
              </Section>
            </>
          ) : null}

          {related.length ? (
            <section className="cs-related" aria-labelledby="cs-related-h">
              <h2 className="cs-related-h" id="cs-related-h">
                Related work
              </h2>
              <ul className="cs-rel">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link className="cs-rel-card" href={`/work/${r.slug}`}>
                      <span className="cs-rel-img">
                        {r.thumb ? <Pic src={r.thumb} alt="" loading="lazy" /> : null}
                      </span>
                      <span className="cs-rel-t">
                        {r.title} <Arrow />
                      </span>
                      <span className="cs-rel-d">{r.desc}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {/* next work */}
        <Link className="cs-next" href={`/work/${next.slug}`}>
          <span className="wrap">
            <span className="cs-next-k">Next project</span>
            <span className="cs-next-t">
              {next.title} <Arrow />
            </span>
            <span className="cs-next-d">{next.desc}</span>
            {next.thumb ? (
              <Pic className="cs-next-img" src={next.thumb} alt="" loading="lazy" />
            ) : null}
          </span>
        </Link>
      </article>
    </PageMain>
  );
}
