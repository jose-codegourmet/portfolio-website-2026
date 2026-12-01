"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const EYES = [
  { id: "L", cx: 36.2, cy: 48.4, lid: 29.2 },
  { id: "R", cx: 64.4, cy: 48.4, lid: 57.4 },
];
const MX = 2.7;
const MY = 1.7;

/** Edge-to-edge face in the menu; pupils follow the cursor and it blinks now and then. */
export function MenuFace({ open }: { open: boolean }) {
  const face = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pupils = useRef<(SVGGElement | null)[]>([]);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let raf = 0;
    const st = EYES.map(() => ({ x: 0, y: 0 }));
    const frame = () => {
      raf = 0;
      const box = svg.current;
      if (!openRef.current || !box) return;
      const r = box.getBoundingClientRect();
      EYES.forEach((eye, i) => {
        const p = pupils.current[i];
        if (!p) return;
        const cx = r.left + (r.width * eye.cx) / 100;
        const cy = r.top + (r.height * eye.cy) / 100;
        const dx = mx - cx;
        const dy = my - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / (r.width * 0.45));
        const tx = (dx / d) * MX * k;
        const ty = (dy / d) * MY * k;
        const s = st[i];
        s.x += (tx - s.x) * (reduced ? 1 : 0.2);
        s.y += (ty - s.y) * (reduced ? 1 : 0.2);
        p.setAttribute(
          "transform",
          `translate(${(eye.cx + s.x).toFixed(2)} ${(eye.cy + s.y).toFixed(2)})`,
        );
        if (Math.abs(tx - s.x) > 0.02 || Math.abs(ty - s.y) > 0.02) {
          raf = raf || requestAnimationFrame(frame);
        }
      });
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let bt = 0;
    if (!reduced) {
      const blink = () => {
        const f = face.current;
        if (openRef.current && f) {
          f.classList.remove("blink");
          void f.offsetWidth;
          f.classList.add("blink");
        }
        bt = window.setTimeout(blink, 2600 + Math.random() * 3400);
      };
      bt = window.setTimeout(blink, 2400);
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      window.clearTimeout(bt);
    };
  }, []);

  return (
    <figure className="menu-face" aria-hidden="true" ref={face}>
      {/* biome-ignore lint/performance/noImgElement: full-bleed art under the SVG eye layer */}
      <img src="/face-eyes.webp" width={1000} height={1000} alt="" decoding="async" />
      <svg className="mf-eyes" viewBox="0 0 100 100" aria-hidden="true" ref={svg}>
        <defs>
          {EYES.map((e) => (
            <clipPath key={e.id} id={`mf-c${e.id}`}>
              <ellipse cx={e.cx} cy={e.cy} rx="6.3" ry="5.3" />
            </clipPath>
          ))}
        </defs>
        {EYES.map((e, i) => (
          <g key={e.id} clipPath={`url(#mf-c${e.id})`}>
            <g
              className="mf-pupil"
              transform={`translate(${e.cx} ${e.cy})`}
              ref={(el) => {
                pupils.current[i] = el;
              }}
            >
              <circle r="3.3" fill="#4a2f24" />
              <circle r="3.3" fill="none" stroke="#24150f" strokeWidth=".5" />
              <circle r="1.6" fill="#0c0807" />
              <circle cx="-1.05" cy="-1.15" r=".75" fill="#fff" />
              <circle cx=".9" cy=".8" r=".3" fill="#fff" opacity=".7" />
            </g>
            <rect className="mf-lid" x={e.lid} y="42.4" width="14" height="12" fill="#dba398" />
          </g>
        ))}
      </svg>
    </figure>
  );
}
