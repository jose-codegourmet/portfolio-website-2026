"use client";

import { type ElementType, type ReactNode, useEffect, useRef } from "react";
import { SPIN, SWAP_GLYPHS } from "@/lib/glyphs";
import { prefersReducedMotion } from "@/lib/motion";

type Props = {
  as?: ElementType;
  text: string;
  id?: string;
  className?: string;
  /** Lime bar under the heading. */
  underline?: boolean;
  /** Rendered after the split text, untouched by the effect. */
  children?: ReactNode;
  "aria-hidden"?: boolean;
};

const live = new Set<HTMLElement>();
let timer = 0;

function swap(el: HTMLElement) {
  if (!el.isConnected) {
    live.delete(el);
    return;
  }
  if (el.querySelector(".g.sw")) return;
  const fs = Number.parseFloat(getComputedStyle(el).fontSize) || 16;
  const ok = [...el.querySelectorAll<HTMLElement>(".g")].filter(
    (g) => /[a-z0-9]/i.test(g.textContent ?? "") && g.getBoundingClientRect().width >= fs * 0.5,
  );
  if (!ok.length) return;
  const g = ok[Math.floor(Math.random() * ok.length)];
  const name = SWAP_GLYPHS[Math.floor(Math.random() * SWAP_GLYPHS.length)];
  g.classList.add("sw");
  g.insertAdjacentHTML(
    "beforeend",
    `<svg class="gl${SPIN.has(name) ? " spin" : ""} gs-g" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#g-${name}"/></svg>`,
  );
  window.setTimeout(() => {
    g.classList.remove("sw");
    g.querySelector(".gs-g")?.remove();
  }, 560);
}

/** Heading whose letters briefly turn into brand glyphs while it is on screen. */
export function GlyphText({
  as: Tag = "h2",
  text,
  id,
  className,
  underline,
  children,
  "aria-hidden": ariaHidden,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) live.add(el);
      else live.delete(el);
    });
    io.observe(el);
    if (!timer) {
      timer = window.setInterval(() => {
        if (!document.hidden) live.forEach(swap);
      }, 700);
    }
    return () => {
      io.disconnect();
      live.delete(el);
    };
  }, []);

  const words = text.split(/(\s+)/).filter(Boolean);
  const cls = [className, underline ? "gs-ul" : ""].filter(Boolean).join(" ") || undefined;
  return (
    <Tag
      ref={ref}
      id={id}
      className={cls}
      data-gs=""
      aria-label={ariaHidden ? undefined : text}
      aria-hidden={ariaHidden || undefined}
    >
      {words.map((w, wi) => {
        const key = `${wi}-${w}`;
        if (/^\s+$/.test(w)) return <span key={key}>{w}</span>;
        return (
          <span key={key} className="gw" aria-hidden="true">
            {[...w].map((c, ci) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: letters of static text never reorder
              <span key={`${key}-${ci}`} className="g">
                {c}
              </span>
            ))}
          </span>
        );
      })}
      {children}
    </Tag>
  );
}
