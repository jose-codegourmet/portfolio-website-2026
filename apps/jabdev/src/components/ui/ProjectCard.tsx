import Link from "next/link";
import type { Project } from "@/data/projects";
import { Chars } from "./Chars";
import { Arrow } from "./Glyph";

/** Hover overlay: title revealed char by char, year, summary, category pill. */
export function ProjectOverlay({ p }: { p: Project }) {
  return (
    <span className="ov" aria-hidden="true">
      <span className="ov-h">
        <span className="ov-t">
          <Chars text={p.title} />
        </span>
        <span className="ov-y">{p.year}</span>
      </span>
      <span className="ov-d">{p.ex}</span>
      <span className="pill pill-line ov-c">{p.desc}</span>
    </span>
  );
}

/** Home marquee card: image only at rest, details on hover. */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      className="card"
      href={`/work/${p.slug}`}
      aria-label={`${p.title}, ${p.desc}, ${p.year}`}
      draggable={false}
    >
      <div className="media">
        {p.thumb ? (
          // biome-ignore lint/performance/noImgElement: sized by the card's CSS aspect ratio
          <img src={p.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
        ) : null}
        <span className="go" aria-hidden="true">
          <Arrow />
        </span>
        <ProjectOverlay p={p} />
      </div>
    </Link>
  );
}

/** Work page grid card. */
export function ProjectGridCard({
  p,
  hidden,
  low,
}: {
  p: Project;
  hidden?: boolean;
  /** Every second visible card sits lower. */
  low?: boolean;
}) {
  const cls = ["pg-card", p.status === "live" ? "live" : "", low ? "low" : ""].filter(Boolean);
  return (
    <Link
      className={cls.join(" ")}
      href={`/work/${p.slug}`}
      hidden={hidden}
      aria-label={`${p.title}, ${p.desc}, ${p.year}`}
    >
      <span className="pg-card-media">
        {p.thumb ? (
          // biome-ignore lint/performance/noImgElement: sized by the card's CSS aspect ratio
          <img src={p.thumb} alt="" loading="lazy" decoding="async" />
        ) : null}
        <span className="go" aria-hidden="true">
          <Arrow />
        </span>
        <ProjectOverlay p={p} />
      </span>
    </Link>
  );
}
