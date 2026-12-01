import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMain, Pills } from "@/components/pages/PageShell";
import { Arrow } from "@/components/ui/Glyph";
import { GlyphText } from "@/components/ui/GlyphText";
import { PROJECTS } from "@/data/projects";
import { STATUS_LABEL } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: `${p.desc}. ${p.ex}` } : {};
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const gal = p.gallery;

  return (
    <PageMain>
      <article className="cs">
        <div className="wrap">
          <div className="cs-top">
            <Link className="pill pill-line" href="/work">
              &larr; All work
            </Link>
            <div className="cs-nav">
              <Link
                className="pill pill-line"
                href={`/work/${prev.slug}`}
                aria-label={`Previous project: ${prev.title}`}
              >
                &larr; {prev.title}
              </Link>
              <Link
                className="pill pill-line"
                href={`/work/${next.slug}`}
                aria-label={`Next project: ${next.title}`}
              >
                {next.title} &rarr;
              </Link>
            </div>
          </div>
          <p className="cs-kicker">
            {p.desc}
            {p.client ? (
              <>
                {" "}
                <span className="muted">for {p.client}</span>
              </>
            ) : null}
          </p>
          <GlyphText as="h1" className="cs-h" text={p.title} underline />
          <dl className="cs-meta">
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{p.industries.join(", ") || "Product"}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {p.status === "live" ? <i className="dot" aria-hidden="true" /> : null}
                {STATUS_LABEL[p.status]}
              </dd>
            </div>
          </dl>
        </div>
        {p.thumb ? (
          <figure className="cs-hero">
            {/* biome-ignore lint/performance/noImgElement: full-bleed screenshot sized by CSS */}
            <img src={p.thumb} alt={`${p.title} screenshot`} decoding="async" />
          </figure>
        ) : null}
        <div className="wrap">
          <div className="cs-body">
            <p className="cs-story">{p.ex}</p>
            <div className="cs-side">
              <p className="cs-side-h">Built with</p>
              <div className="cs-pills">
                <Pills items={p.stack.split(" · ")} />
              </div>
              <p className="cs-side-h">Focus</p>
              <div className="cs-pills">
                <Pills items={p.cats} />
              </div>
            </div>
          </div>
          {gal.length ? (
            <div className={`cs-gallery n${Math.min(gal.length, 3)}`}>
              {gal.map((g, k) => (
                <figure key={g}>
                  {/* biome-ignore lint/performance/noImgElement: gallery screenshot sized by CSS */}
                  <img src={g} alt={`${p.title} screen ${k + 2}`} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          ) : null}
        </div>
        <Link className="cs-next" href={`/work/${next.slug}`}>
          <span className="wrap">
            <span className="cs-next-k">Next project</span>
            <span className="cs-next-t">
              {next.title} <Arrow />
            </span>
            <span className="cs-next-d">{next.desc}</span>
            {next.thumb ? (
              // biome-ignore lint/performance/noImgElement: decorative preview sized by CSS
              <img className="cs-next-img" src={next.thumb} alt="" loading="lazy" />
            ) : null}
          </span>
        </Link>
      </article>
    </PageMain>
  );
}
