"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import type { GlyphName } from "@/lib/glyphs";
import { MOBILE_QUERY } from "@/lib/media";
import { prefersReducedMotion } from "@/lib/motion";
import { Glyph } from "../ui/Glyph";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEXT = "I build what I notice, fix what slows people down, and judge it by impact.";

/** The sentence, token by token. `k` names a token for the timeline; glyph tokens are icons. */
type Token = { k: string; t?: string; hl?: boolean; glyph?: GlyphName };
const TOKENS: Token[] = [
  { k: "i", t: "I" },
  { k: "build", t: "build" },
  { k: "burst", glyph: "burst" },
  { k: "what", t: "what" },
  { k: "i2", t: "I" },
  { k: "notice", t: "notice,", hl: true },
  { k: "fix", t: "fix", hl: true },
  { k: "what2", t: "what" },
  { k: "slows", t: "slows" },
  { k: "people", t: "people" },
  { k: "down", t: "down," },
  { k: "spark", glyph: "spark" },
  { k: "and", t: "and" },
  { k: "judge", t: "judge" },
  { k: "pinwheel", glyph: "pinwheel" },
  { k: "it", t: "it" },
  { k: "by", t: "by" },
  { k: "impact", t: "impact.", hl: true },
];

type Theme = "ink" | "lime";
const INK_C = "#10110f";
const LIME_C = "#c7ff3e";

/**
 * Each beat of the statement, scrubbed by scroll while pinned:
 * - big: the words appear scaled up in the middle (letters rising one by one out of a mask),
 *   then shrink into their place in the quote; the rest of the quote dims meanwhile
 * - slide: the words slide in from a side, letters rising in a stagger
 * - icon: the icon pops in, grows until it floods the frame, and becomes the background
 * Nothing fades in; it ends on the whole quote, then the project rows slide up.
 */
type Beat =
  | { gap: number; big: string[] }
  | { gap: number; slide: string[]; from: -1 | 1 }
  | { gap: number; icon: string; theme: Theme; color: string; core: number };
const BEATS: Beat[] = [
  { gap: 0.4, icon: "burst", theme: "lime", color: LIME_C, core: 0.32 },
  { gap: 1.5, big: ["what", "i2", "notice"] },
  { gap: 2.0, big: ["fix"] },
  { gap: 2.0, slide: ["what2", "slows"], from: -1 },
  { gap: 1.2, slide: ["people", "down"], from: 1 },
  { gap: 1.3, icon: "spark", theme: "ink", color: INK_C, core: 0.16 },
  { gap: 1.5, big: ["and", "judge"] },
  { gap: 2.0, icon: "pinwheel", theme: "lime", color: LIME_C, core: 0.3 },
  { gap: 1.5, slide: ["it", "by"], from: -1 },
  { gap: 1.2, big: ["impact"] },
];

/**
 * Voxel icons that keep each beat company, keyed by beat index (-1 is I BUILD). Position in % of
 * the stage, size factor, resting tilt. They pop in at their beat, drift, and pop out at the next.
 */
type Vox = { n: string; x: number; y: number; s: number; r: number };
const VOX: Record<number, Vox[]> = {
  [-1]: [
    { n: "computer", x: 16, y: 82, s: 1.1, r: -12 },
    { n: "code", x: 84, y: 17, s: 0.9, r: 10 },
  ],
  1: [
    { n: "cursor", x: 80, y: 83, s: 1, r: -8 },
    { n: "sparkle", x: 18, y: 17, s: 0.8, r: 12 },
  ],
  2: [{ n: "bolt", x: 22, y: 83, s: 1.1, r: -14 }],
  3: [{ n: "coffee", x: 82, y: 83, s: 1, r: 8 }],
  4: [{ n: "heart", x: 16, y: 17, s: 0.9, r: -10 }],
  6: [
    { n: "sparkle", x: 84, y: 17, s: 0.9, r: 14 },
    { n: "cursor", x: 18, y: 83, s: 0.9, r: -12 },
  ],
  8: [{ n: "shuttle", x: 82, y: 82, s: 1.1, r: -20 }],
  9: [
    { n: "bolt", x: 16, y: 17, s: 1, r: 10 },
    { n: "sparkle", x: 86, y: 83, s: 0.8, r: -8 },
  ],
};
const VOX_LIST = Object.entries(VOX).flatMap(([b, vs]) => vs.map((v) => ({ ...v, b: Number(b) })));

export function WorkQuote() {
  const root = useRef<HTMLDivElement>(null);
  /* re-measure when the width changes */
  const [width, setWidth] = useState(0);
  useEffect(() => {
    let t = 0;
    let last = window.innerWidth;
    setWidth(last);
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        if (Math.abs(window.innerWidth - last) > 40) {
          last = window.innerWidth;
          setWidth(last);
        }
      }, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !width || prefersReducedMotion()) return;
      /* phones: no pinned kinetic scene, just the sentence with its words rising in */
      if (window.matchMedia(MOBILE_QUERY).matches) {
        gsap.from(el.querySelectorAll(".qx .w"), {
          yPercent: 60,
          opacity: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 78%", toggleActions: "play none none reverse" },
        });
        return;
      }
      const small = window.matchMedia("(max-width: 760px)").matches;
      el.classList.add("kt-on");

      /* measure the finished layout, relative to the stage */
      const box = el.getBoundingClientRect();
      const word = new Map<string, HTMLElement>();
      const rect = new Map<string, { x: number; y: number; w: number; h: number }>();
      for (const w of el.querySelectorAll<HTMLElement>(".qx [data-k]")) {
        const r = w.getBoundingClientRect();
        const k = w.dataset.k ?? "";
        word.set(k, w);
        rect.set(k, {
          x: r.left - box.left + r.width / 2,
          y: r.top - box.top + r.height / 2,
          w: r.width,
          h: r.height,
        });
      }
      const ws = (keys: string[]) => keys.map((k) => word.get(k) as HTMLElement);
      const letters = (keys: string[]) =>
        ws(keys).flatMap((w) => [...w.querySelectorAll<HTMLElement>(".c")]);
      const rc = (k: string) => rect.get(k) ?? { x: 0, y: 0, w: 1, h: 1 };

      /* where each word sits when its group is shown scaled up around the screen centre */
      const bigOf = (keys: string[]) => {
        const rs = keys.map(rc);
        const l = Math.min(...rs.map((r) => r.x - r.w / 2));
        const r = Math.max(...rs.map((x) => x.x + x.w / 2));
        const t = Math.min(...rs.map((x) => x.y - x.h / 2));
        const b = Math.max(...rs.map((x) => x.y + x.h / 2));
        const s = Math.min(
          small ? 3.2 : 3.6,
          (box.width * 0.84) / (r - l),
          (box.height * 0.42) / (b - t),
        );
        const px = (l + r) / 2;
        const py = (t + b) / 2;
        return (k: string) => {
          const w = rc(k);
          return {
            scale: s,
            x: box.width / 2 + s * (w.x - px) - w.x,
            y: box.height / 2 + s * (w.y - py) - w.y,
          };
        };
      };

      /* starting state: every letter waits below its mask, icons are not drawn yet */
      gsap.set(el.querySelectorAll(".qx .c"), { yPercent: 115 });
      gsap.set(el.querySelectorAll(".qx .ac-sh"), { scale: 0 });

      const rise = { yPercent: 0, duration: 0.55, stagger: 0.045, ease: "power3.out" };

      /* I BUILD: already large and centred when you arrive; its letters rise by themselves */
      const first = ["i", "build"];
      const big1 = bigOf(first);
      for (const k of first) gsap.set(word.get(k) as HTMLElement, big1(k));
      el.dataset.focus = "on";
      for (const w of ws(first)) w.dataset.cur = "1";
      /* voxels: hidden (scale 0) until their beat */
      const voxOf = (b: number) => [...el.querySelectorAll<HTMLElement>(`.kv[data-b="${b}"]`)];
      gsap.set(el.querySelectorAll(".kv"), {
        scale: 0,
        rotation: (_: number, v: HTMLElement) => Number(v.dataset.r) - 50,
      });
      const voxIn = {
        scale: 1,
        rotation: (_: number, v: HTMLElement) => Number(v.dataset.r),
        duration: 0.6,
        stagger: 0.12,
        ease: "back.out(1.8)",
      };
      const intro = gsap
        .timeline({ paused: true })
        .to(letters(first), rise)
        .to(voxOf(-1), voxIn, 0.2);
      /* starts when the marquee above sits in the middle of the screen, by which point the
         hero has faded to black (HeroFade) */
      const st = ScrollTrigger.create({
        trigger: el,
        start: () =>
          `top center+=${(document.querySelector<HTMLElement>(".wave")?.offsetHeight ?? 0) / 2}`,
        invalidateOnRefresh: true,
        onEnter: () => intro.restart(),
        onLeaveBack: () => intro.pause(0),
      });
      if (st.progress > 0) intro.progress(1);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * (small ? 5 : 5.5)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          /* the page's own floating voxels step aside while this plays */
          toggleClass: { targets: document.documentElement, className: "kt-pinned" },
        },
      });
      /* each beat's voxels pop in, drift while it plays, and pop out when the next group comes */
      const voxStarts: [number, number][] = [[-1, -1]];
      const voxGroup = (b: number, at: number) => {
        if (!VOX[b]) return;
        tl.to(voxOf(b), voxIn, at);
        voxStarts.push([b, at]);
      };
      const settle = (keys: string[], at: number) =>
        tl
          .to(ws(keys), { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, at)
          .set(el, { attr: { "data-focus": "off" } }, at + 0.9)
          .set(ws(keys), { attr: { "data-cur": "0" } }, at + 0.9);

      settle(first, 0.2);
      let t = 0.2;
      for (const b of BEATS) {
        t += b.gap;
        voxGroup(BEATS.indexOf(b), t);
        if ("big" in b) {
          const big = bigOf(b.big);
          tl.set(el, { attr: { "data-focus": "on" } }, t).set(
            ws(b.big),
            { attr: { "data-cur": "1" } },
            t,
          );
          for (const k of b.big) tl.set(word.get(k) as HTMLElement, big(k), t);
          tl.to(letters(b.big), rise, t);
          settle(b.big, t + 1.0);
        } else if ("slide" in b) {
          tl.fromTo(
            ws(b.slide),
            { x: b.from * box.width * 0.6 },
            { x: 0, duration: 1, stagger: 0.1, ease: "power3.out" },
            t,
          ).to(letters(b.slide), { ...rise, duration: 0.5 }, t + 0.1);
        } else {
          /* icon pops in, then grows from where it sits until it covers the frame */
          const g = word.get(b.icon) as HTMLElement;
          const r = rc(b.icon);
          const fx = el.querySelector(`.k-fx[data-fx="${b.icon}"]`) as HTMLElement;
          const far = Math.max(
            Math.hypot(r.x, r.y),
            Math.hypot(box.width - r.x, r.y),
            Math.hypot(r.x, box.height - r.y),
            Math.hypot(box.width - r.x, box.height - r.y),
          );
          const cover = ((far * 2) / (r.w * b.core)) * 1.1;
          tl.to(g, { scale: 1, rotation: 90, duration: 0.6, ease: "back.out(1.7)" }, t)
            .set(
              fx,
              {
                autoAlpha: 1,
                left: r.x,
                top: r.y,
                width: r.w,
                height: r.w,
                color: b.color === LIME_C ? LIME_C : INK_C,
                scale: 1,
                rotation: 90,
              },
              t + 0.7,
            )
            .to(fx, { scale: cover, rotation: 180, duration: 0.8, ease: "power2.in" }, t + 0.7)
            .set(el, { attr: { "data-theme": b.theme } }, t + 1.5)
            .set(fx, { autoAlpha: 0 }, t + 1.5);
        }
      }

      /* an ink circle closes from the middle, leaving the finished quote on ink */
      t += 1.9;
      voxStarts.push([99, t]);
      voxStarts.forEach(([b, start], i) => {
        const next = voxStarts[i + 1];
        if (!next) return;
        const from = Math.max(0, start);
        tl.to(voxOf(b), { yPercent: -30, duration: next[1] - from, ease: "none" }, from).to(
          voxOf(b),
          { scale: 0, rotation: "+=70", duration: 0.45, stagger: 0.06, ease: "power2.in" },
          next[1],
        );
      });
      const iris = el.querySelector(".k-iris") as HTMLElement;
      tl.set(iris, { autoAlpha: 1, scale: 0 }, t)
        .to(
          iris,
          { scale: Math.hypot(box.width, box.height) / 20 + 2, duration: 0.8, ease: "power2.in" },
          t,
        )
        .set(el, { attr: { "data-theme": "ink" } }, t + 0.8)
        .set(iris, { autoAlpha: 0 }, t + 0.8)
        .to({}, { duration: 1.4 });

      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(raf);
        el.classList.remove("kt-on");
        delete el.dataset.focus;
        for (const w of word.values()) delete w.dataset.cur;
      };
    },
    { scope: root, dependencies: [width], revertOnUpdate: true },
  );

  return (
    <div className="kt" data-theme="ink" ref={root}>
      <div className="quote">
        <h2 id="statement-h" className="qx" aria-label={TEXT}>
          {TOKENS.map((tk, i) => {
            const space = i < TOKENS.length - 1 ? " " : null;
            return tk.glyph ? (
              <span key={tk.k}>
                <span className="w ac-sh" data-k={tk.k} aria-hidden="true">
                  <Glyph name={tk.glyph} />
                </span>
                {space}
              </span>
            ) : (
              <span key={tk.k}>
                <span className={tk.hl ? "w hl" : "w"} data-k={tk.k} aria-hidden="true">
                  {[...(tk.t ?? "")].map((c, ci) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: letters of static text never reorder
                    <span key={ci} className="c">
                      {c}
                    </span>
                  ))}
                </span>
                {space}
              </span>
            );
          })}
        </h2>
      </div>
      {/* copies of the icons that grow to flood the frame, and the closing circle */}
      {TOKENS.filter((tk) => tk.glyph).map((tk) => (
        <span key={tk.k} className="k-fx" data-fx={tk.k} aria-hidden="true">
          <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
            <use href={`#g-${tk.glyph}`} />
          </svg>
        </span>
      ))}
      <span className="k-iris" aria-hidden="true" />
      <div className="k-vox" aria-hidden="true">
        {VOX_LIST.map((v) => (
          // biome-ignore lint/performance/noImgElement: small decorative voxel, sized by CSS
          <img
            key={`${v.b}-${v.n}`}
            className="kv"
            src={`/vox/${v.n}.webp`}
            alt=""
            loading="lazy"
            draggable={false}
            data-b={v.b}
            data-go={v.n === "shuttle" ? "https://www.rotra.club/" : undefined}
            data-go-label={v.n === "shuttle" ? "Go to rotra.club" : undefined}
            data-r={v.r}
            style={{ left: `${v.x}%`, top: `${v.y}%`, "--s": v.s } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
