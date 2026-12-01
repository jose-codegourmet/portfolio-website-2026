"use client";

import { useEffect, useRef, useState } from "react";
import { WORDMARKS } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "../motion/Reveal";

const style = (n: string) => (WORDMARKS.indexOf(n) % 2 ? "alt" : "");

/** Wordmark slots that cycle through client names with a staggered blur. */
export function Marks() {
  const [n, setN] = useState(5);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layout = () => setN(window.innerWidth < 640 ? 3 : 5);
    layout();
    window.addEventListener("resize", layout);
    return () => window.removeEventListener("resize", layout);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el || prefersReducedMotion()) return;
    let next = n % WORDMARKS.length;
    const timers: number[] = [];
    const t = window.setInterval(() => {
      if (document.hidden) return;
      [...el.children].forEach((slot, i) => {
        timers.push(
          window.setTimeout(() => {
            const wm = slot.firstElementChild as HTMLElement | null;
            if (!wm) return;
            const nm = WORDMARKS[next];
            next = (next + 1) % WORDMARKS.length;
            wm.classList.add("out");
            timers.push(
              window.setTimeout(() => {
                wm.className = `wm ${style(nm)} in`;
                wm.textContent = nm;
                requestAnimationFrame(() => requestAnimationFrame(() => wm.classList.remove("in")));
              }, 450),
            );
          }, i * 140),
        );
      });
    }, 3200);
    return () => {
      window.clearInterval(t);
      for (const x of timers) window.clearTimeout(x);
    };
  }, [n]);

  return (
    <section
      className="marks x"
      aria-labelledby="marks-h"
      style={{ paddingTop: "clamp(40px,5vw,72px)" }}
    >
      <div className="wrap">
        <Reveal className="marks-head">
          <p id="marks-h">Teams I&apos;ve built products with</p>
          <span className="pill pill-ghost marks-count">
            <i aria-hidden="true" />
            20 teams · 2019 to 2025
          </span>
        </Reveal>
        <div className="slots" id="slots" ref={host} style={{ "--n": n } as React.CSSProperties}>
          {WORDMARKS.slice(0, n).map((nm) => (
            <div key={`${n}-${nm}`} className="slot">
              <span className={`wm ${style(nm)}`}>{nm}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
