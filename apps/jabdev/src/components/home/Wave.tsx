"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, scrollBoost } from "@/lib/motion";

const WORDS = [
  "Product Engineering",
  "Frontend Systems",
  "AI & Automation",
  "Shopify & Commerce",
  "Custom Platforms",
];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/* gap left in the text for each separator; an SVG glyph is drawn into it (a text star turns into
   a colour emoji on iOS and differs per font) */
const GAP = "\u2003";
const SEP = `\u00a0${GAP}\u00a0`;
const NS = "http://www.w3.org/2000/svg";

/** Sine-wave text marquee drawn along an SVG path. */
export function Wave() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const tpRef = useRef<SVGTextPathElement>(null);
  const sepRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const txt = textRef.current;
    const tp = tpRef.current;
    const seps = sepRef.current;
    if (!svg || !path || !txt || !tp || !seps) return;
    let marks: { i: number; el: SVGUseElement }[] = [];
    let unit = 0;
    let offset = 0;
    let fs = 64;
    let last = performance.now();
    const build = () => {
      const w = svg.parentElement?.clientWidth || 1200;
      fs = Math.max(28, Math.min(76, w * 0.048));
      const amp = fs * 0.75;
      const h = Math.round(fs * 2 + amp * 2);
      const mid = h / 2 + fs * 0.32;
      const wl = Math.max(420, w / 2.2);
      let d = "";
      for (let x = -wl; x <= w + wl; x += 8) {
        d += `${d ? "L" : "M"}${x.toFixed(1)},${(mid + Math.sin((x / wl) * Math.PI * 2) * amp).toFixed(1)}`;
      }
      path.setAttribute("d", d);
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      txt.setAttribute("font-size", fs.toFixed(1));
      const one = WORDS.map(
        (wd) => `<tspan>${esc(wd)}</tspan><tspan class="s">${SEP}</tspan>`,
      ).join("");
      tp.innerHTML = one;
      unit = txt.getComputedTextLength() || w;
      const reps = Math.ceil((path.getTotalLength() + unit) / unit) + 1;
      tp.innerHTML = one.repeat(reps);
      /* one glyph per gap character */
      const size = fs * 0.62;
      seps.replaceChildren();
      marks = [];
      const all = tp.textContent ?? "";
      for (let i = all.indexOf(GAP); i !== -1; i = all.indexOf(GAP, i + 1)) {
        const el = document.createElementNS(NS, "use");
        el.setAttribute("href", "#g-ast");
        el.setAttribute("width", size.toFixed(1));
        el.setAttribute("height", size.toFixed(1));
        el.setAttribute("x", (-size / 2).toFixed(1));
        el.setAttribute("y", (-size / 2 - fs * 0.34).toFixed(1));
        seps.appendChild(el);
        marks.push({ i, el });
      }
      place();
    };
    /* move each glyph onto its gap: centre of the character, rotated with the curve */
    const place = () => {
      for (const m of marks) {
        try {
          const a = txt.getStartPositionOfChar(m.i);
          const b = txt.getEndPositionOfChar(m.i);
          const r = txt.getRotationOfChar(m.i);
          m.el.setAttribute(
            "transform",
            `translate(${((a.x + b.x) / 2).toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}) rotate(${r.toFixed(1)})`,
          );
          m.el.style.display = "";
        } catch {
          /* off the end of the path: not rendered */
          m.el.style.display = "none";
        }
      }
    };
    build();
    document.fonts?.ready.then(build);
    let rt = 0;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(build, 150);
    };
    window.addEventListener("resize", onResize);
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(svg);
    if (!prefersReducedMotion()) {
      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (visible && unit) {
          offset = (offset + fs * 1.4 * dt * (1 + scrollBoost())) % unit;
          tp.setAttribute("startOffset", String(-offset));
          place();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className="wave x"
      role="img"
      aria-label="Product engineering, frontend systems, AI and automation, Shopify and commerce, custom platforms"
    >
      <svg id="wave" ref={svgRef} aria-hidden="true">
        <defs>
          <path id="wave-path" ref={pathRef} />
        </defs>
        <use href="#wave-path" className="wave-guide" />
        <text id="wave-text" ref={textRef}>
          <textPath href="#wave-path" id="wave-tp" ref={tpRef} />
        </text>
        <g className="wave-seps" ref={sepRef} />
      </svg>
    </div>
  );
}
