"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CAPS } from "@/data/site";
import { TAG_ICON } from "@/data/tagIcons";
import { prefersReducedMotion } from "@/lib/motion";
import { Parallax, Reveal, VIEW } from "../motion/Reveal";
import { Emo } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";
import { Logo } from "../ui/Logo";
import { Pic } from "../ui/Pic";

/* tiles pop in one after another with a little spring overshoot */
const tiles = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const tile = {
  hidden: { opacity: 0, scale: 0.82, y: 26 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 420, damping: 17, mass: 0.9 },
  },
};

/** 2 x 3 tiles on the left half, one detail card across the right half. */
export function Capabilities() {
  const [cur, setCur] = useState(0);
  const reduced = useReducedMotion();
  const fine = useRef<MediaQueryList | null>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    fine.current = window.matchMedia("(hover: hover) and (min-width: 861px)");
  }, []);

  return (
    <section className="x" id="capabilities" aria-labelledby="cap-h">
      <div className="wrap">
        <Parallax speed={0.05}>
          <Reveal mask>
            <GlyphText
              as="h2"
              className="disp cap-title"
              id="cap-h"
              text="What I build"
              underline
            />
          </Reveal>
        </Parallax>
        <div className="capx" id="capx">
          <motion.div
            className="cap-tiles"
            variants={tiles}
            initial={reduced ? false : "hidden"}
            whileInView="show"
            viewport={VIEW}
          >
            {CAPS.map((c, i) => (
              <motion.button
                key={c.title}
                variants={tile}
                whileHover={{ y: -2 }}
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
              </motion.button>
            ))}
          </motion.div>
          <Reveal className="cap-cards" y={40} delay={0.35}>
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
                <Pic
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
                {/* tags as icons; the name shows on hover, focus or tap */}
                <ul className="tb cap-tb" aria-label={`${c.title} skills`}>
                  {c.tags.map((t) => {
                    const ic = TAG_ICON[t];
                    return (
                      <li key={t}>
                        <button type="button" className="tb-i">
                          <span className="tb-ic" aria-hidden="true">
                            {ic?.line ? (
                              <svg className="logo line" viewBox="0 0 24 24" aria-hidden="true">
                                <path d={ic.line} />
                              </svg>
                            ) : (
                              <Logo slug={ic?.slug ?? null} mono={t.slice(0, 2)} />
                            )}
                          </span>
                          <span className="sr">{t}</span>
                          <span className="tb-tip" aria-hidden="true">
                            {t}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
