"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

/** Lenis smooth scrolling for the whole document. Off when the visitor prefers reduced motion. */
export function SmoothScroll() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  if (reduced) return null;
  return <ReactLenis root options={{ lerp: 0.1, anchors: false, autoRaf: true }} />;
}
