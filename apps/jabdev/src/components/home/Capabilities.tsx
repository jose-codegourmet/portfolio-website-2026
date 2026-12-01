"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projectByTitle } from "@/data/projects";
import { CAPS } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { Arrow, Emo } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";

/** 2 x 3 tiles on the left half, one detail card across the right half. */
export function Capabilities() {
  const [cur, setCur] = useState(0);
  const fine = useRef<MediaQueryList | null>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    fine.current = window.matchMedia("(hover: hover) and (min-width: 861px)");
  }, []);

  return (
    <section className="x" id="capabilities" aria-labelledby="cap-h">
      <div className="wrap">
        <GlyphText as="h2" className="disp cap-title" id="cap-h" text="What I build" underline />
        <div className="capx" id="capx">
          <div className="cap-tiles">
            {CAPS.map((c, i) => (
              <button
                key={c.title}
                type="button"
                className="cap-tile"
                id={`cap-b${i}`}
                aria-controls={`cap-p${i}`}
                aria-expanded={i === cur}
                onClick={() => {
                  setCur(i);
                  if (!fine.current?.matches) {
                    panels.current[i]?.scrollIntoView({
                      block: "nearest",
                      behavior: prefersReducedMotion() ? "auto" : "smooth",
                    });
                  }
                }}
                onPointerEnter={() => {
                  if (fine.current?.matches) setCur(i);
                }}
                onFocus={() => setCur(i)}
              >
                <Emo e={c.emoji} />
                <span className="cap-tile-t">{c.title}</span>
              </button>
            ))}
          </div>
          <div className="cap-cards">
            {CAPS.map((c, i) => (
              <section
                key={c.title}
                ref={(el) => {
                  panels.current[i] = el;
                }}
                className="cap-card"
                id={`cap-p${i}`}
                aria-labelledby={`cap-b${i}`}
                hidden={i !== cur}
              >
                {/* biome-ignore lint/performance/noImgElement: transparent character art sized by CSS */}
                <img
                  className="cap-card-char"
                  src={`/cap/c${i}.webp`}
                  alt={`Jose Adrian's 3D character: ${c.charAlt}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className="cap-card-emo">
                  <Emo e={c.emoji} />
                </span>
                <h3 className="cap-card-h">{c.title}</h3>
                <p className="cap-card-d">{c.desc}</p>
                <div className="cap-card-tags">
                  {c.tags.map((t) => (
                    <span key={t} className="pill pill-line">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="cap-card-work">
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
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
