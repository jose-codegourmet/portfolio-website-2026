"use client";

import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MOBILE_QUERY } from "@/lib/media";
import { prefersReducedMotion } from "@/lib/motion";
import { NAV_EVENT } from "@/lib/nav";

/* flat-camera loops of Jose and Johnny (Higgsfield stills animated with Seedance) */
const SCENES = [1, 2, 3, 4];
/* each render's own lime (median background, measured from the decoded frames), so the stage
   around the clip is seamless; the clips are tagged sRGB so browsers show them like CSS colours */
const STAGE: Record<number, string> = { 1: "#c9f943", 2: "#cff746", 3: "#d1f74d", 4: "#cef345" };
const MIN_MS = 1400;
const FADE_MS = 700;
/* page changes: cover, swap the page underneath, hold a beat, reveal */
const COVER_MS = 380;
const NAV_MIN_MS = 1100;
/* links marked data-burst: lime explodes from the link to fill the screen before the loader */
const BURST_MS = 620;

/** Grow a lime circle from the element's centre until it covers the viewport, then call `done`. */
function burst(from: Element, done: () => void) {
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const el = document.createElement("div");
  el.className = "burst";
  document.body.append(el);
  const grow = el.animate(
    [
      { clipPath: `circle(${Math.max(r.width, r.height) / 2}px at ${x}px ${y}px)` },
      { clipPath: `circle(${far + 40}px at ${x}px ${y}px)` },
    ],
    { duration: BURST_MS, easing: "cubic-bezier(.7, 0, .2, 1)", fill: "forwards" },
  );
  grow.finished.then(() => {
    done();
    /* the loader is up underneath; fade the burst off it so the two limes blend */
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" }).finished.then(
      () => el.remove(),
    );
  });
}

type Phase = "pre" | "show" | "leave" | "gone";

const pickScene = (not?: number | null) => {
  const pool = SCENES.filter((s) => s !== not);
  return pool[Math.floor(Math.random() * pool.length)];
};

/** Is this click a plain in-site page change we should cover? Returns the target path. */
function internalHref(e: MouseEvent): string | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return null;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a?.href || a.hasAttribute("download")) return null;
  const target = a.getAttribute("target");
  if (target && target !== "_self") return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  /* same page (or just a hash on it): no transition */
  if (url.pathname === location.pathname) return null;
  return url.pathname + url.search + url.hash;
}

/**
 * Fullscreen loading screen. It shows on every full page load, and it also covers every page
 * change inside the site: in-site link clicks and navigate() calls fade it in, route underneath,
 * then fade it out once the new page has rendered; back/forward show it straight away.
 */
export function Loader() {
  const [scene, setScene] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("show");
  const [progress, setProgress] = useState(0.08);
  const lenis = useLenis();
  const router = useRouter();
  const pathname = usePathname();
  const el = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const suffix = useRef("");
  const raf = useRef(0);
  const timers = useRef<number[]>([]);
  const navStart = useRef(0);
  const pending = useRef(false);
  const lastPath = useRef(pathname);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const clearAll = useCallback(() => {
    cancelAnimationFrame(raf.current);
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);

  /* creep toward 90% while waiting */
  const creep = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const step = () => {
      setProgress((p) => p + (0.9 - p) * 0.035);
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  /* complete the bar and fade out */
  const reveal = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setProgress(1);
    setPhase("leave");
    document.documentElement.classList.remove("is-loading");
    later(() => setPhase("gone"), FADE_MS);
  }, [later]);

  /* cover the screen with a fresh scene; `instant` skips the fade-in (back/forward) */
  const cover = useCallback(
    (instant: boolean) => {
      clearAll();
      setScene((s) => pickScene(s));
      setProgress(0.08);
      document.documentElement.classList.add("is-loading");
      /* "pre" mounts it transparent; the layout effect below then fades it in */
      setPhase(instant || reduced.current ? "show" : "pre");
      later(creep, 0);
    },
    [clearAll, creep, later],
  );

  /* first load */
  useEffect(() => {
    reduced.current = prefersReducedMotion();
    /* phones get a 960px clip (~150-240KB) and a ~10KB still */
    suffix.current = window.matchMedia(MOBILE_QUERY).matches ? ".m" : "";
    setScene(pickScene());
    document.documentElement.classList.add("is-loading");
    const start = performance.now();
    creep();
    const finish = () => later(reveal, Math.max(0, MIN_MS - (performance.now() - start)));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      clearAll();
      window.removeEventListener("load", finish);
      document.documentElement.classList.remove("is-loading");
    };
  }, [clearAll, creep, later, reveal]);

  /* page changes inside the site */
  useEffect(() => {
    const go = (href: string, instant = false) => {
      pending.current = true;
      navStart.current = performance.now();
      cover(instant);
      later(() => router.push(href), instant || reduced.current ? 0 : COVER_MS);
    };
    let bursting = false;
    const onClick = (e: MouseEvent) => {
      const href = internalHref(e);
      if (!href) return;
      e.preventDefault();
      if (bursting) return;
      const from = (e.target as Element).closest("a[data-burst]");
      if (!from || reduced.current) return go(href);
      bursting = true;
      burst(from, () => {
        bursting = false;
        go(href, true);
      });
    };
    const onNavigate = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (typeof href === "string" && href !== location.pathname) go(href);
    };
    const onPop = () => {
      pending.current = true;
      navStart.current = performance.now();
      cover(true);
    };
    /* capture, so we run before Next's own Link handler */
    document.addEventListener("click", onClick, true);
    window.addEventListener(NAV_EVENT, onNavigate);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(NAV_EVENT, onNavigate);
      window.removeEventListener("popstate", onPop);
    };
  }, [cover, later, router]);

  /* the new page has rendered: hold for the minimum, then reveal it */
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (!pending.current) return;
    pending.current = false;
    const held = performance.now() - navStart.current;
    later(reveal, Math.max(0, NAV_MIN_MS - held));
  }, [pathname, later, reveal]);

  /* fade in from "pre": flush its transparent style first, so the switch to "show" transitions */
  useLayoutEffect(() => {
    if (phase !== "pre") return;
    void el.current?.offsetHeight;
    setPhase("show");
  }, [phase]);

  /* hold the page still underneath */
  useEffect(() => {
    if (!lenis) return;
    if (phase === "show" || phase === "pre") lenis.stop();
    else lenis.start();
  }, [lenis, phase]);

  if (phase === "gone") return null;
  return (
    <div
      ref={el}
      className={`loader${phase === "leave" ? " leave" : ""}${phase === "pre" ? " pre" : ""}`}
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
            key={scene}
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
