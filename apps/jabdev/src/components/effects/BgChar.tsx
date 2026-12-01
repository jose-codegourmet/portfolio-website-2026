"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { navigate } from "@/lib/nav";
import { useIsMobile } from "@/lib/useIsMobile";
import { Arrow } from "../ui/Glyph";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Who = "jose" | "johnny";
const CAST: Record<Who, { label: string; href: string }> = {
  jose: { label: "About Jab", href: "/about" },
  johnny: { label: "Arf arf", href: "/johnny" },
};
const INTERACTIVE = "a, button, input, textarea, select, label, [role='button']";

/** The image's alpha channel at its natural size, for pixel-exact hover tests. */
async function alphaOf(img: HTMLImageElement): Promise<ImageData | null> {
  try {
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, c.width, c.height);
  } catch {
    return null;
  }
}

/**
 * Is the point over an opaque pixel of the image? `contain` maps through object-fit: contain
 * anchored right top (Jose); otherwise the image fills its box (Johnny).
 */
function opaqueAt(img: HTMLImageElement, map: ImageData, x: number, y: number, contain: boolean) {
  const r = img.getBoundingClientRect();
  if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
  const nw = map.width;
  const nh = map.height;
  let u: number;
  let v: number;
  if (contain) {
    const s = Math.min(r.width / nw, r.height / nh);
    u = (x - r.left - (r.width - nw * s)) / s;
    v = (y - r.top) / s;
  } else {
    u = ((x - r.left) / r.width) * nw;
    v = ((y - r.top) / r.height) * nh;
  }
  if (u < 0 || v < 0 || u >= nw || v >= nh) return false;
  return map.data[(Math.floor(v) * nw + Math.floor(u)) * 4 + 3] > 40;
}

/**
 * The falling cast: Jose and Johnny stay fixed to the viewport and drift through the whole page,
 * each at its own speed (GSAP ScrollTrigger, scrubbed), with a little pointer parallax.
 */
export function BgChar() {
  const root = useRef<HTMLDivElement>(null);
  /* desktop only: phones get a static cast inside the hero instead (see Hero) */
  const mobile = useIsMobile();
  const joseImg = useRef<HTMLImageElement>(null);
  const dogImg = useRef<HTMLImageElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const tipLabel = useRef<HTMLSpanElement>(null);

  /* hovering the cast in the hero shows a tooltip that follows the cursor; a click goes there.
     The cast sits behind the page, so this hit-tests the cutouts' own pixels from window events
     and leaves the hero's links and buttons alone. Mouse only. */
  useEffect(() => {
    const jose = joseImg.current;
    const dog = dogImg.current;
    const t = tip.current;
    if (mobile !== false || !jose || !dog || !t) return;
    const html = document.documentElement;
    const maps: Partial<Record<Who, ImageData>> = {};
    let alive = true;
    void Promise.all([alphaOf(jose), alphaOf(dog)]).then(([a, b]) => {
      if (!alive) return;
      if (a) maps.jose = a;
      if (b) maps.johnny = b;
    });

    let cur: Who | null = null;
    const set = (who: Who | null) => {
      if (who === cur) return;
      cur = who;
      html.classList.toggle("cast-hover", who !== null);
      t.classList.toggle("on", who !== null);
      if (who && tipLabel.current) tipLabel.current.textContent = CAST[who].label;
    };
    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (e.pointerType !== "mouse" || !target?.closest?.(".hero") || target.closest(INTERACTIVE)) {
        set(null);
        return;
      }
      const who: Who | null =
        maps.johnny && opaqueAt(dog, maps.johnny, e.clientX, e.clientY, false)
          ? "johnny"
          : maps.jose && opaqueAt(jose, maps.jose, e.clientX, e.clientY, true)
            ? "jose"
            : null;
      set(who);
      if (who) t.style.translate = `${e.clientX + 14}px ${e.clientY - 12}px`;
    };
    const onClick = (e: MouseEvent) => {
      if (!cur || e.button !== 0 || e.defaultPrevented) return;
      if ((e.target as Element | null)?.closest?.(INTERACTIVE)) return;
      const href = CAST[cur].href;
      set(null);
      navigate(href);
    };
    const hide = () => set(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("pointerleave", hide);
    return () => {
      alive = false;
      set(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerleave", hide);
    };
  }, [mobile]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const jose = root.current?.querySelector<HTMLElement>(".bg-char-move");
      const johnny = root.current?.querySelector<HTMLElement>(".johnny");
      if (!jose || !johnny) return;

      /* scroll: Jose reveals head to feet; Johnny drops faster and tumbles */
      const joseTravel = () => Math.max(0, jose.offsetHeight - window.innerHeight * 0.9);
      gsap
        .timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        .to(jose, { y: () => -joseTravel(), ease: "none" }, 0)
        .to(
          johnny,
          { y: () => -joseTravel() * 1.9 - window.innerHeight * 0.4, rotate: -38, ease: "none" },
          0,
        );

      /* pointer parallax on inner wrappers so it never fights the scroll tween */
      const jx = gsap.quickTo(".bg-char-par", "x", { duration: 1.2, ease: "power3" });
      const jy = gsap.quickTo(".bg-char-par", "y", { duration: 1.2, ease: "power3" });
      const dx = gsap.quickTo(".johnny-par", "x", { duration: 0.9, ease: "power3" });
      const dy = gsap.quickTo(".johnny-par", "y", { duration: 0.9, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        const mx = e.clientX / window.innerWidth - 0.5;
        const my = e.clientY / window.innerHeight - 0.5;
        jx(mx * -28);
        jy(my * -18);
        dx(mx * -46);
        dy(my * -30);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    },
    { scope: root, dependencies: [mobile] },
  );

  if (mobile !== false) return null;

  return (
    <>
      <div className="bg-char" aria-hidden="true" ref={root}>
        <div className="bg-char-move" id="bgchar">
          <div className="bg-char-par">
            <div className="drop">
              {/* biome-ignore lint/performance/noImgElement: decorative full-height art sized by CSS */}
              <img
                className="bob"
                ref={joseImg}
                src="/jab-fall.webp"
                width={1040}
                height={1272}
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="johnny">
          <div className="johnny-par">
            {/* biome-ignore lint/performance/noImgElement: decorative cutout sized by CSS */}
            <img
              ref={dogImg}
              src="/johnny-fall.webp"
              width={1000}
              height={708}
              alt=""
              draggable={false}
            />
          </div>
        </div>
      </div>
      <div className="cast-tip cast-bubble" ref={tip} aria-hidden="true">
        <span ref={tipLabel}>About Jab</span>
        <i className="cast-go">
          <Arrow />
        </i>
      </div>
    </>
  );
}
