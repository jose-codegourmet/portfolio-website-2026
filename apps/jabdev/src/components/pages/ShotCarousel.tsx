"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pic } from "../ui/Pic";

type Props = { shots: string[]; title: string };

/**
 * Case study screenshots as a draggable carousel whose sides fade out. Clicking a screenshot
 * opens a fullscreen viewer that you can drag or swipe through, or step with the arrows / arrow keys.
 */
export function ShotCarousel({ shots, title }: Props) {
  const [viewportRef, embla] = useEmblaCarousel({
    loop: shots.length > 2,
    align: "center",
    containScroll: false,
  });
  const [open, setOpen] = useState<number | null>(null);
  const alt = (k: number) => `${title} screen ${k + 1}`;

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  /* closing the viewer leaves the inline carousel on the last screenshot viewed */
  const close = useCallback(
    (last: number) => {
      setOpen(null);
      embla?.scrollTo(last, true);
    },
    [embla],
  );

  return (
    <div className="shots">
      <div className="shots-vp" ref={viewportRef}>
        <div className="shots-track">
          {shots.map((s, k) => (
            <button
              key={s}
              type="button"
              className="shots-slide"
              onClick={() => setOpen(k)}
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

      {open !== null ? (
        <Viewer shots={shots} start={open} alt={alt} title={title} onClose={close} />
      ) : null}
    </div>
  );
}

type ViewerProps = {
  shots: string[];
  start: number;
  title: string;
  alt: (k: number) => string;
  onClose: (last: number) => void;
};

/** Fullscreen dialog with its own Embla carousel, mounted only while open so it starts on `start`. */
function Viewer({ shots, start, title, alt, onClose }: ViewerProps) {
  const many = shots.length > 1;
  const [ref, embla] = useEmblaCarousel({
    loop: many,
    align: "center",
    startIndex: start,
    duration: 28,
    watchDrag: many,
  });
  const dialog = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(start);
  const curRef = useRef(start);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const i = embla.selectedScrollSnap();
      curRef.current = i;
      setCur(i);
    };
    const onDown = () => setDragging(true);
    const onUp = () => setDragging(false);
    embla.on("select", onSelect).on("pointerDown", onDown).on("pointerUp", onUp).on("settle", onUp);
    return () => {
      embla
        .off("select", onSelect)
        .off("pointerDown", onDown)
        .off("pointerUp", onUp)
        .off("settle", onUp);
    };
  }, [embla]);

  const finish = () => onClose(curRef.current);
  const n = (k: number) => String(k + 1).padStart(2, "0");

  return (
    <dialog
      ref={dialog}
      className={`slb${dragging ? " is-dragging" : ""}`}
      aria-label={`${title} screenshots`}
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        finish();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") embla?.scrollPrev();
        if (e.key === "ArrowRight") embla?.scrollNext();
        if (e.key === "Escape") {
          e.preventDefault();
          finish();
        }
      }}
    >
      <div className="slb-top">
        <p className="slb-count" aria-live="polite">
          <b>{n(cur)}</b>
          <span>/ {n(shots.length - 1)}</span>
        </p>
        <p className="slb-title">{title}</p>
        <button type="button" className="slb-btn slb-close" onClick={finish} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="slb-vp" ref={ref}>
        <div className="slb-track">
          {shots.map((s, k) => (
            <div
              key={s}
              className={`slb-slide${k === cur ? " is-on" : ""}`}
              aria-hidden={k !== cur}
              onClick={(e) => {
                if (e.target === e.currentTarget) finish();
              }}
            >
              {/* biome-ignore lint/performance/noImgElement: full-size view of a static export screenshot */}
              <img
                src={s}
                alt={alt(k)}
                className="slb-img"
                draggable={false}
                decoding="async"
                loading={Math.abs(k - start) <= 1 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      {many ? (
        <>
          <button
            type="button"
            className="slb-btn slb-prev"
            onClick={() => embla?.scrollPrev()}
            aria-label="Previous screenshot"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="slb-btn slb-next"
            onClick={() => embla?.scrollNext()}
            aria-label="Next screenshot"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="slb-dots">
            {shots.map((s, k) => (
              <button
                key={s}
                type="button"
                className={k === cur ? "is-on" : undefined}
                onClick={() => embla?.scrollTo(k)}
                aria-label={`Go to screenshot ${k + 1}`}
                aria-current={k === cur ? "true" : undefined}
              />
            ))}
          </div>
        </>
      ) : null}
    </dialog>
  );
}
