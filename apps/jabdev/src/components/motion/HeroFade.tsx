"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/* smoothstep: eases in and out of a fade */
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Scrolling out of the hero, everything sinks to black so hero → marquee → I BUILD is one dark
 * transition. Keyed to the moment the marquee sits in the middle of the screen (`mid`):
 * - the hero and the falling cast fade from full to nothing over the screen before `mid`
 * - the marquee dims to 50% over that same stretch, then to nothing as the statement arrives
 * The statement's I BUILD starts animating at `mid` (see WorkQuote).
 */
export function HeroFade() {
  const r = useRef({ start: 0, mid: 1, end: 2, limit: 0 });
  const { scrollY } = useScroll();

  const apply = useCallback((y: number) => {
    const { start, mid, end } = r.current;
    const a = ease(clamp01((y - start) / Math.max(1, mid - start)));
    const b = ease(clamp01((y - mid) / Math.max(1, end - mid)));
    const hero = String(1 - a);
    for (const el of document.querySelectorAll<HTMLElement>(".hero, .bg-char"))
      el.style.opacity = hero;
    const wave = document.querySelector<HTMLElement>(".wave");
    if (wave) wave.style.opacity = String((1 - 0.5 * a) * (1 - b));
    /* the page's floating voxels around the hero and marquee go dark with them */
    for (const v of document.querySelectorAll<HTMLElement>(".vox-field > .vox"))
      if (v.offsetTop < r.current.limit) v.style.opacity = hero;
  }, []);

  useEffect(() => {
    const measure = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const wave = document.querySelector<HTMLElement>(".wave");
      const next = document.querySelector<HTMLElement>("#statement");
      if (!hero || !wave || !next) return;
      const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
      const vh = window.innerHeight;
      /* scroll position at which the marquee's centre is in the middle of the screen */
      const mid = top(wave) + wave.offsetHeight / 2 - vh / 2;
      r.current = {
        start: Math.max(0, mid - vh * 0.75),
        mid,
        end: Math.max(mid + 1, top(next) - vh * 0.1),
        limit: top(next),
      };
      apply(window.scrollY);
    };
    measure();
    /* the page grows after load (pinned statement, images): re-measure when it does */
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      for (const el of document.querySelectorAll<HTMLElement>(".hero, .bg-char, .wave, .vox"))
        el.style.opacity = "";
    };
  }, [apply]);

  useMotionValueEvent(scrollY, "change", apply);
  return null;
}
