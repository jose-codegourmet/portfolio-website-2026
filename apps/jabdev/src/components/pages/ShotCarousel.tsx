"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pic } from "../ui/Pic";

type Props = { shots: string[]; title: string };

/**
 * Case study screenshots as a draggable carousel whose sides fade out. Clicking a screenshot
 * opens it full size in a dialog, where the arrows (or arrow keys) move between screenshots.
 */
export function ShotCarousel({ shots, title }: Props) {
  const [viewportRef, embla] = useEmblaCarousel({
    loop: shots.length > 2,
    align: "center",
    containScroll: false,
  });
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const alt = (k: number) => `${title} screen ${k + 1}`;

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  /* open the dialog on the clicked screenshot (Embla swallows the click that ends a drag) */
  const show = (k: number) => setOpen(k);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: 1 | -1) =>
    setOpen((k) => (k === null ? k : (k + dir + shots.length) % shots.length));

  return (
    <div className="shots">
      <div className="shots-vp" ref={viewportRef}>
        <div className="shots-track">
          {shots.map((s, k) => (
            <button
              key={s}
              type="button"
              className="shots-slide"
              onClick={() => show(k)}
              aria-label={`Open ${alt(k)} full size`}
            >
              <Pic src={s} alt={alt(k)} loading="lazy" decoding="async" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      {shots.length > 1 ? (
        <div className="shots-nav">
          <button
            type="button"
            className="pill pill-line"
            onClick={prev}
            aria-label="Previous screenshot"
          >
            &larr;
          </button>
          <button
            type="button"
            className="pill pill-line"
            onClick={next}
            aria-label="Next screenshot"
          >
            &rarr;
          </button>
        </div>
      ) : null}

      <dialog
        ref={dialog}
        className="shots-lb"
        aria-label={open === null ? "Screenshot" : alt(open)}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {open !== null ? (
          <>
            {/* biome-ignore lint/performance/noImgElement: full-size view of a static export screenshot */}
            <img src={shots[open]} alt={alt(open)} className="shots-lb-img" />
            <div className="shots-lb-bar">
              <span className="shots-lb-n">
                {open + 1} / {shots.length}
              </span>
              {shots.length > 1 ? (
                <>
                  <button type="button" className="pill pill-line" onClick={() => step(-1)}>
                    &larr; Prev
                  </button>
                  <button type="button" className="pill pill-line" onClick={() => step(1)}>
                    Next &rarr;
                  </button>
                </>
              ) : null}
              <button type="button" className="pill pill-signal" onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
