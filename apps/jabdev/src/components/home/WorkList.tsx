"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { matchesTab, PROJECTS, type Project } from "@/data/projects";
import { TABS, type Tab } from "@/data/site";
import { scramble } from "@/lib/motion";
import { navigate } from "@/lib/nav";
import { VIEW } from "../motion/Reveal";
import { Arrow } from "../ui/Glyph";

const STORE = "jab-tab";

/* rows rise in as they enter; ones arriving together step in one after another */
const row = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: (i % 6) * 0.06 },
  }),
};

/** Filter tabs + expandable project index, with a cursor-following screenshot preview. */
export function WorkList() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Tab>("All");
  const [peek, setPeek] = useState<Project | null>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ px: 0, py: 0, tx: 0, ty: 0, on: false, raf: 0 });

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORE);
      if (s && (TABS as readonly string[]).includes(s)) setActive(s as Tab);
    } catch {}
  }, []);

  /* years scramble in as they enter the viewport */
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-observe when the filtered rows change
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            scramble(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of list.querySelectorAll(".item .y")) io.observe(el);
    return () => io.disconnect();
  }, [active]);

  /* preview follows the cursor with a little lag */
  useEffect(() => {
    const s = pos.current;
    const el = peekRef.current;
    if (!el) return;
    const tick = () => {
      s.tx += (s.px - s.tx) * 0.18;
      s.ty += (s.py - s.ty) * 0.18;
      el.style.transform = `translate3d(${(s.tx + 28).toFixed(1)}px, ${(s.ty - 110).toFixed(1)}px, 0)`;
      s.raf =
        s.on || Math.abs(s.px - s.tx) > 0.5 || Math.abs(s.py - s.ty) > 0.5
          ? requestAnimationFrame(tick)
          : 0;
    };
    const onMove = (e: PointerEvent) => {
      s.px = e.clientX;
      s.py = e.clientY;
      const row =
        e.pointerType === "mouse" && (e.target as Element).closest<HTMLElement>("#list .case-open");
      const p = row ? PROJECTS.find((x) => x.slug === row.dataset.slug) : undefined;
      if (p?.thumb) {
        if (!s.on) {
          s.tx = s.px;
          s.ty = s.py;
        }
        s.on = true;
        setPeek(p);
      } else if (s.on) {
        s.on = false;
        setPeek(null);
      }
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (s.on) {
        s.on = false;
        setPeek(null);
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  const choose = (t: Tab) => {
    setActive(t);
    try {
      localStorage.setItem(STORE, t);
    } catch {}
  };

  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring form semantics to plain filter toggles */}
      <div
        className="tabs"
        style={{ marginTop: "clamp(24px,4vw,56px)" }}
        role="group"
        aria-label="Filter projects"
        id="tabs"
      >
        {TABS.map((f) => (
          <button
            key={f}
            className="tab"
            type="button"
            id={`tab-${f}`}
            aria-pressed={f === active}
            onClick={() => choose(f)}
          >
            {f}
            <sup>{PROJECTS.filter((p) => matchesTab(p, f)).length}</sup>
          </button>
        ))}
      </div>
      <div className="list" id="list" tabIndex={-1} ref={listRef}>
        {PROJECTS.filter((p) => matchesTab(p, active)).map((p, i) => (
          <motion.div
            key={p.slug}
            className={`item ${p.status}`}
            variants={row}
            custom={i}
            initial={reduced ? false : "hidden"}
            whileInView="show"
            viewport={VIEW}
          >
            <button
              type="button"
              className="case-open"
              data-slug={p.slug}
              onClick={() => navigate(`/work/${p.slug}`)}
              onMouseEnter={() => router.prefetch(`/work/${p.slug}`)}
            >
              <span className="t">{p.title}</span>
              <span className="d">{p.desc}</span>
              <span className="y">{p.year}</span>
              <Arrow />
            </button>
          </motion.div>
        ))}
      </div>
      <div className={peek ? "peek on" : "peek"} id="peek" ref={peekRef} aria-hidden="true">
        {peek?.thumb ? (
          // biome-ignore lint/performance/noImgElement: cursor preview, sized by CSS
          <img alt="" id="peek-img" src={peek.thumb} />
        ) : null}
        <span className="peek-tag" id="peek-tag">
          {peek?.desc ?? ""}
        </span>
      </div>
    </>
  );
}
