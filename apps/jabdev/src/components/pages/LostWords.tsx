"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const WORDS = ["Lost?", "404", "Arf arf?!"];
const STEP = 45; /* ms between characters */
const MOVE = 520; /* ms one character takes */

const chars = (word: string) => [...word].map((c) => (c === " " ? " " : c));

/** The 404 headline: swaps its words one character at a time, each letter rolling up in turn. */
export function LostWords({ className }: { className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    let i = 0;
    const t = window.setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % WORDS.length;
      const old = el.lastElementChild;
      const next = document.createElement("span");
      next.className = "lw-w enter";
      chars(WORDS[i]).forEach((c, n) => {
        const s = document.createElement("span");
        s.className = "lw-c";
        s.style.setProperty("--i", String(n));
        s.textContent = c;
        next.appendChild(s);
      });
      el.appendChild(next);
      /* commit the start state, then flip: a forced reflow rather than rAF, which a throttled
         tab can skip and leave the headline blank */
      void next.offsetWidth;
      next.classList.remove("enter");
      old?.classList.add("leave");
      window.setTimeout(() => old?.remove(), MOVE + (old?.childElementCount ?? 0) * STEP + 60);
    }, 2400);
    return () => window.clearInterval(t);
  }, []);
  return (
    <h1 className={className}>
      <span
        className="lw"
        ref={box}
        aria-hidden="true"
        style={{ "--lw-step": `${STEP}ms`, "--lw-move": `${MOVE}ms` } as CSSProperties}
      >
        <span className="lw-w">
          {chars(WORDS[0]).map((c, n) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed word, position is the identity
            <span key={n} className="lw-c" style={{ "--i": n } as CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      </span>
      <span className="sr">Lost? Page not found.</span>
    </h1>
  );
}
