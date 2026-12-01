"use client";

import { type CSSProperties, Fragment, useEffect, useRef } from "react";
import type { GlyphName } from "@/lib/glyphs";
import { prefersReducedMotion } from "@/lib/motion";
import { Glyph } from "../ui/Glyph";

const TEXT = "I build what I notice, fix what slows people down, and judge it by impact.";
const ACCENT = new Set(["notice,", "fix", "impact."]);
const SHAPE: Record<string, GlyphName> = { build: "burst", "down,": "spark", judge: "pinwheel" };

/** Full-screen statement; words light up as you scroll through it. */
export function WorkQuote() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    const spans = [...el.querySelectorAll<HTMLElement>(".qx .w")];
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height * 0.75)));
      const n = spans.length;
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, p * (n + 2) - i));
        s.style.setProperty("--o", (0.14 + 0.86 * t).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  const words = TEXT.split(/\s+/).map((w, i) => ({ id: `${i}-${w}`, w }));
  return (
    <div className="quote" ref={box}>
      <h2 id="work-h" className="qx" aria-label={TEXT}>
        {words.map(({ id, w }) => {
          const k = w.toLowerCase();
          const shape = SHAPE[k];
          return (
            <Fragment key={id}>
              <span
                className={ACCENT.has(k) ? "w hl" : "w"}
                aria-hidden="true"
                style={{ "--o": 1 } as CSSProperties}
              >
                {w}
              </span>
              {shape ? (
                <>
                  {" "}
                  <span className="w ac-sh" aria-hidden="true">
                    <Glyph name={shape} />
                  </span>
                </>
              ) : null}{" "}
            </Fragment>
          );
        })}
      </h2>
    </div>
  );
}
