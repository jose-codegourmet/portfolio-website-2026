"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const ROTRA = "https://www.rotra.club/";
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

/**
 * A hand-placed voxel. Measured in units of the field's width so it scales with the viewport:
 * x and s are fractions of the width, y is the distance below the anchor's top edge.
 */
export type VoxPlacement = { anchor: string; x: number; y: number; s: number; depth: Depth };
type Item = { el: HTMLDivElement; y: number; k: number; m: number };

const rectOf = (el: Element) => {
  if (el.matches(TEXTY)) {
    const r = document.createRange();
    r.selectNodeContents(el);
    return r.getBoundingClientRect();
  }
  return el.getBoundingClientRect();
};
/* every voxel on the page, across fields: the scroll range over which it can be on screen */
type Seen = { name: string; from: number; to: number };
const registry = new Map<HTMLElement, Seen[]>();

/** Scroll positions at which a voxel at page y (size s, parallax k) is anywhere in the viewport. */
const visibleRange = (y: number, s: number, k: number, vh: number) => {
  const slack = 60; /* pointer parallax + float animation */
  return {
    from: y - (vh + slack - (vh / 2) * k) / (1 - k),
    to: y + (s + slack + (vh / 2) * k) / (1 - k),
  };
};

/** An icon that no other voxel on the page shows while this one can be on screen. */
const chooseName = (from: number, to: number) => {
  const clash = new Map<string, number>();
  for (const list of registry.values())
    for (const v of list) {
      const overlap = Math.min(to, v.to) - Math.max(from, v.from);
      if (overlap > 0) clash.set(v.name, Math.max(clash.get(v.name) ?? 0, overlap));
    }
  const free = ALL.filter((n) => !clash.has(n));
  if (free.length) return free[Math.floor(Math.random() * free.length)];
  /* crowded: the icon that overlaps the least */
  return ALL.reduce((a, b) => ((clash.get(a) ?? 0) <= (clash.get(b) ?? 0) ? a : b));
};

const pick = (): Depth => {
  const r = Math.random();
  return r < DEPTH.far.w ? "far" : r < DEPTH.far.w + DEPTH.mid.w ? "mid" : "near";
};

/**
 * Voxel accents over the parent element in three depths (blurred far, crisp near), with scroll +
 * pointer parallax. With `layout` they sit exactly where placed; without it they scatter at
 * random without overlapping content.
 */
export function VoxelField({ layout }: { layout?: VoxPlacement[] }) {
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
      const seen: Seen[] = [];
      registry.set(field, seen);
      /* phones: no voxel layer (desktop placements would sit on text, and it saves the downloads) */
      if (W < 300 || window.matchMedia("(max-width: 760px)").matches) return;
      const vh = window.innerHeight;
      const spawn = (n: number, d: Depth, x: number, y: number, s: number, top: number) => {
        const cfg = DEPTH[d];
        const range = visibleRange(y + top + window.scrollY, s, cfg.k, vh);
        const name = chooseName(range.from, range.to);
        seen.push({ name, ...range });
        const el = document.createElement("div");
        el.className = `vox vox-${d} in`;
        /* the shuttlecock links to ROTRA (GoTip shows the tooltip and opens it); only the crisp
           mid layer is interactive, the blurred far and near ones are scenery */
        if (name === "shuttle" && d === "mid") {
          el.dataset.go = ROTRA;
          el.dataset.goLabel = "Go to rotra.club";
        }
        el.style.cssText = `left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--s:${s.toFixed(0)}px;--r:${(Math.random() * 44 - 22).toFixed(1)}deg;--d:${(3.2 + Math.random() * 3.4).toFixed(2)}s;--dl:${(-Math.random() * 4).toFixed(2)}s;--ad:${(Math.min(n, 8) * 0.07).toFixed(2)}s`;
        const img = document.createElement("img");
        img.src = `/vox/${name}.webp`;
        img.alt = "";
        img.draggable = false;
        img.loading = "lazy";
        el.appendChild(img);
        field.appendChild(el);
        items.push({ el, y: y + s / 2 + top + window.scrollY, k: cfg.k, m: cfg.k * 2.4 });
      };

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

      /* hand-placed: keep each voxel's spot, but slide it outward (away from the page centre)
         until it clears text and controls, with room for its parallax drift */
      if (layout) {
        layout.forEach((p, n) => {
          const a = document.querySelector(p.anchor);
          if (!a) return;
          const s = p.s * W;
          const y = a.getBoundingClientRect().top - oy + p.y * W;
          const pad = 28;
          const drift = DEPTH[p.depth].k * vh * 0.2;
          const clear = (x: number) =>
            !obs.some(
              (b) =>
                !(
                  x + s + pad < b.l ||
                  x - pad > b.r ||
                  y + s + pad + drift < b.t ||
                  y - pad - drift > b.b
                ),
            );
          const min = 8;
          const max = W - s - 8;
          let x = Math.min(max, Math.max(min, p.x * W));
          if (!clear(x)) {
            const dir = x + s / 2 < W / 2 ? -1 : 1;
            let nx = x;
            while (nx >= min && nx <= max && !clear(nx)) nx += dir * 12;
            x = Math.min(max, Math.max(min, nx));
          }
          spawn(n, p.depth, x, y, s, oy);
        });
        update();
        return;
      }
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
      for (let n = 0, guard = 0; n < target && guard < target * 5; guard++) {
        const d = pick();
        const cfg = DEPTH[d];
        const s = base * cfg.sz * (0.85 + Math.random() * 0.3);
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
          spawn(n, d, x, y, s, oy);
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
      registry.delete(field);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", onMove);
    };
  }, [layout]);

  return <div className="vox-field" aria-hidden="true" ref={ref} />;
}
