"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Background character that follows the whole page, revealing head to feet as you scroll. */
export function BgChar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const travel = Math.max(0, el.offsetHeight - window.innerHeight * 0.9);
      el.style.transform = `translate3d(${(tx * -28).toFixed(1)}px, ${(-p * travel + ty * -18).toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="bg-char" aria-hidden="true">
      <div className="bg-char-move" id="bgchar" ref={ref}>
        <div className="drop">
          {/* biome-ignore lint/performance/noImgElement: decorative full-height art sized by CSS */}
          <img className="bob" src="/jab-fall.webp" width={1040} height={1272} alt="" />
        </div>
      </div>
    </div>
  );
}
