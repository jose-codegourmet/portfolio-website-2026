"use client";

import { useEffect, useRef } from "react";
import { Arrow } from "../ui/Glyph";

/** Decorative elements that link out: `data-go` holds the URL, `data-go-label` the tooltip text. */
const SEL = "[data-go]";

/**
 * Hovering a decorative element marked with `data-go` (the shuttlecock voxels) shows the cast's
 * speech-bubble tooltip next to the cursor; a click opens the link in a new tab. Mouse only.
 */
export function GoTip() {
  const tip = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const t = tip.current;
    if (!t) return;
    let cur: HTMLElement | null = null;
    const set = (el: HTMLElement | null) => {
      if (el === cur) return;
      cur = el;
      t.classList.toggle("on", el !== null);
      if (el && label.current) label.current.textContent = el.dataset.goLabel ?? "Open link";
    };
    const onMove = (e: PointerEvent) => {
      const el =
        e.pointerType === "mouse"
          ? ((e.target as Element | null)?.closest?.<HTMLElement>(SEL) ?? null)
          : null;
      set(el);
      if (!el) return;
      /* near the right edge the bubble flips to the cursor's left, tail on the other corner */
      const flip = e.clientX + 14 + t.offsetWidth > window.innerWidth - 8;
      t.classList.toggle("flip", flip);
      t.style.translate = flip
        ? `${e.clientX - 14 - t.offsetWidth}px ${e.clientY - 12}px`
        : `${e.clientX + 14}px ${e.clientY - 12}px`;
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(SEL);
      const href = el?.dataset.go;
      if (!href || e.button !== 0) return;
      e.preventDefault();
      set(null);
      window.open(href, "_blank", "noopener,noreferrer");
    };
    const hide = () => set(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div className="cast-tip cast-bubble" ref={tip} aria-hidden="true">
      <span ref={label}>Open link</span>
      <i className="cast-go">
        <Arrow />
      </i>
    </div>
  );
}
