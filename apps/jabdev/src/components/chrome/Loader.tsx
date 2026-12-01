"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { MOBILE_QUERY } from "@/lib/media";
import { prefersReducedMotion } from "@/lib/motion";

/* flat-camera loops of Jose and Johnny (Higgsfield stills animated with Seedance) */
const SCENES = [1, 2, 3, 4];
/* each render's own lime, so the letterbox around the video is seamless */
const STAGE: Record<number, string> = { 1: "#cbfb42", 2: "#d0f744", 3: "#d2f64a", 4: "#cef540" };
const MIN_MS = 1400;
const FADE_MS = 700;

/**
 * Fullscreen loading screen shown on every full page load (it lives in the root layout, so
 * in-site navigation never remounts it). A random scene loops until the page has loaded.
 */
export function Loader() {
  const [scene, setScene] = useState<number | null>(null);
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");
  const [progress, setProgress] = useState(0.08);
  const lenis = useLenis();
  const reduced = useRef(false);
  const suffix = useRef("");

  useEffect(() => {
    reduced.current = prefersReducedMotion();
    /* phones get a 960px clip (~150-240KB) and a ~10KB still */
    suffix.current = window.matchMedia(MOBILE_QUERY).matches ? ".m" : "";
    setScene(SCENES[Math.floor(Math.random() * SCENES.length)]);
    document.documentElement.classList.add("is-loading");
    const start = performance.now();

    /* creep toward 90% while loading, then complete */
    let raf = 0;
    const creep = () => {
      setProgress((p) => p + (0.9 - p) * 0.035);
      raf = requestAnimationFrame(creep);
    };
    raf = requestAnimationFrame(creep);

    let t1 = 0;
    let t2 = 0;
    const finish = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      t1 = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        setProgress(1);
        setPhase("leave");
        document.documentElement.classList.remove("is-loading");
        t2 = window.setTimeout(() => setPhase("gone"), FADE_MS);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("load", finish);
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  /* hold the page still underneath */
  useEffect(() => {
    if (!lenis) return;
    if (phase === "show") lenis.stop();
    else lenis.start();
  }, [lenis, phase]);

  if (phase === "gone") return null;
  return (
    <div
      className={phase === "leave" ? "loader leave" : "loader"}
      aria-hidden="true"
      style={scene ? { background: STAGE[scene] } : undefined}
    >
      {scene ? (
        reduced.current ? (
          // biome-ignore lint/performance/noImgElement: full-screen still for reduced motion
          <img
            className="loader-media"
            src={`/loader/scene-${scene}${suffix.current}.webp`}
            alt=""
          />
        ) : (
          <video
            className="loader-media"
            src={`/loader/scene-${scene}${suffix.current}.mp4`}
            poster={`/loader/scene-${scene}${suffix.current}.webp`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )
      ) : null}
      <div className="loader-foot">
        <span className="loader-mark">
          jab
          <i />
          <b>dev</b>
        </span>
        <span className="loader-bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </span>
      </div>
    </div>
  );
}
