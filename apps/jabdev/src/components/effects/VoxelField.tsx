"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const ALL = ["cursor", "bolt", "computer", "shuttle", "heart", "coffee", "code", "sparkle"];
const DEPTH = {
  far: { k: 0.12, sz: 0.5, w: 0.42 },
  mid: { k: 0.24, sz: 0.85, w: 0.33 },
  near: { k: 0.42, sz: 1.45, w: 0.25 },
} as const;
type Depth = keyof typeof DEPTH;

/* near voxels avoid everything; mid avoid text + anything clickable; far only avoid text */
const OBST =
  "h1, h2, h3, p, li, label, input, textarea, .pill, .tab, .card .media, .pg-card-media, .item > button, img:not(.vox img), .ring, .cs-meta, .lm-track, .marks .logo, .cap-tile, .cap-card, .cp-img, .lb-img, .iq-side, .ab-fig, .menu-face, .intro, .gs-ul, .qx, .say, .big-mail, .inq-figure, .socials, .tabs, .rig";
const TEXTY = "h1, h2, h3, p, li, label, .say, .qx";
const TEXT_ONLY = "h1, h2, h3, p, li, label, .say, .qx, .big-mail, .intro, .cs-meta";
const CLICKY =
  ".pill, .tab, .item > button, .cap-tile, .ring, .socials, input, textarea, .card .media, .pg-card-media";

type Box = { l: number; t: number; r: number; b: number };
type Item = { el: HTMLDivElement; y: number; k: number; m: number };

const rectOf = (el: Element) => {
  if (el.matches(TEXTY)) {
    const r = document.createRange();
    r.selectNodeContents(el);
    return r.getBoundingClientRect();
  }
  return el.getBoundingClientRect();
};
const pick = (): Depth => {
  const r = Math.random();
  return r < DEPTH.far.w ? "far" : r < DEPTH.far.w + DEPTH.mid.w ? "mid" : "near";
};

/**
 * Voxel accents scattered over the parent <main> in three depths (blurred far, crisp near),
 * placed without overlapping content, with scroll + pointer parallax.
 */
export function VoxelField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = ref.current;
    const host = field?.parentElement;
    if (!field || !host) return;
    const reduced = prefersReducedMotion();
    let items: Item[] = [];
    let mx = 0;
    let my = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const sy = window.scrollY;
      for (const it of items) {
        const dy = it.y - sy - vh / 2;
        if (Math.abs(dy) > vh * 1.6) continue;
        it.el.style.transform = `translate3d(${(-mx * 60 * it.m).toFixed(1)}px, ${(-dy * it.k - my * 40 * it.m).toFixed(1)}px, 0)`;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    let lastW = 0;
    let lastH = 0;
    const build = () => {
      const hr = host.getBoundingClientRect();
      const W = hr.width;
      const H = host.scrollHeight;
      if (Math.abs(W - lastW) < 2 && Math.abs(H - lastH) < 40) return;
      lastW = W;
      lastH = H;
      field.replaceChildren();
      items = [];
      if (W < 300) return;
      const ox = hr.left;
      const oy = hr.top;
      const collect = (sel: string): Box[] =>
        [...host.querySelectorAll<HTMLElement>(sel)]
          .filter((el) => !el.closest(".vox-field") && el.offsetParent !== null)
          .map(rectOf)
          .filter((r) => r.width > 2 && r.height > 2)
          .map((r) => ({
            l: r.left - ox - 10,
            t: r.top - oy - 10,
            r: r.right - ox + 10,
            b: r.bottom - oy + 10,
          }));
      const textObs = collect(TEXT_ONLY);
      const clickObs = textObs.concat(collect(CLICKY));
      const obs = collect(OBST);
      const ch = host.id === "top" ? document.querySelector(".bg-char img") : null;
      if (ch) {
        const c = ch.getBoundingClientRect();
        const ix = c.width * 0.3;
        const iy = c.height * 0.2;
        const cb = {
          l: c.left - ox + ix,
          t: c.top - oy + iy,
          r: c.right - ox - ix,
          b: c.bottom - oy - iy,
        };
        obs.push(cb);
        clickObs.push(cb);
        textObs.push(cb);
      }
      const base = Math.max(64, Math.min(124, W * 0.072));
      const target = Math.round(Math.min(46, Math.max(8, H / 520)));
      const placed: Box[] = [];
      let bag: string[] = [];
      for (let n = 0, guard = 0; n < target && guard < target * 5; guard++) {
        const d = pick();
        const cfg = DEPTH[d];
        const s = base * cfg.sz * (0.85 + Math.random() * 0.3);
        if (!bag.length) bag = ALL.slice().sort(() => Math.random() - 0.5);
        const name = bag.pop();
        const band = (n + Math.random()) / target;
        for (let t = 0; t < 160; t++) {
          const x = 8 + Math.random() * (W - s - 16);
          const y = Math.max(
            8,
            Math.min(H - s - 8, (band + (Math.random() - 0.5) * (3 / target)) * H),
          );
          const box = { l: x, t: y, r: x + s, b: y + s };
          const hit = (b: Box) => !(box.r < b.l || box.l > b.r || box.b < b.t || box.t > b.b);
          const pad = d === "far" ? 10 : 26;
          if ((d === "near" ? obs : d === "mid" ? clickObs : textObs).some(hit)) continue;
          if (placed.some((p) => hit({ l: p.l - pad, t: p.t - pad, r: p.r + pad, b: p.b + pad })))
            continue;
          placed.push(box);
          const el = document.createElement("div");
          el.className = `vox vox-${d} in`;
          el.style.cssText = `left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--s:${s.toFixed(0)}px;--r:${(Math.random() * 44 - 22).toFixed(1)}deg;--d:${(3.2 + Math.random() * 3.4).toFixed(2)}s;--dl:${(-Math.random() * 4).toFixed(2)}s;--ad:${(Math.min(n, 8) * 0.07).toFixed(2)}s`;
          const img = document.createElement("img");
          img.src = `/vox/${name}.webp`;
          img.alt = "";
          img.draggable = false;
          img.loading = "lazy";
          el.appendChild(img);
          field.appendChild(el);
          items.push({ el, y: y + s / 2 + oy + window.scrollY, k: cfg.k, m: cfg.k * 2.4 });
          n++;
          break;
        }
      }
      update();
    };

    let bt = 0;
    const schedule = (ms: number) => {
      window.clearTimeout(bt);
      bt = window.setTimeout(build, ms);
    };
    schedule(250);
    document.fonts?.ready.then(() => schedule(80));
    const ro = new ResizeObserver(() => schedule(300));
    ro.observe(host);

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      queue();
    };
    if (!reduced) {
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    return () => {
      window.clearTimeout(bt);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div className="vox-field" aria-hidden="true" ref={ref} />;
}
