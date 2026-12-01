"use client";

import { Alignment, Fit, Layout, useRive } from "@rive-app/react-canvas";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/* stable across renders: a new Layout each render would re-create the Rive instance */
const FACE_LAYOUT = new Layout({ fit: Fit.Contain, alignment: Alignment.BottomCenter });

/* how far the pupils may travel inside the eye whites, and the head tilt, in artboard units */
const LOOK_X = 22;
const LOOK_Y = 12;
const TILT = 3;
/* eye line as a fraction of the face box, used as the "look from" point */
const EYE_Y = 0.485;

/**
 * Interactive face (Rive, MenuFace artboard): Higgsfield layers spliced into a base face,
 * irises and a blink lid, driven through the Face view model. Eyes and head follow the cursor;
 * it blinks every few seconds. Only runs while the menu is open.
 */
function RiveFace({ open }: { open: boolean }) {
  const [ready, setReady] = useState(false);
  const { rive, RiveComponent } = useRive({
    src: "/rive/jab.riv",
    artboard: "MenuFace",
    stateMachine: "State Machine 1",
    autoplay: false,
    autoBind: true,
    layout: FACE_LAYOUT,
    onLoad: () => setReady(true),
  });
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rive) return;
    if (!open) {
      rive.pause();
      return;
    }
    rive.play();
    const vm = rive.viewModelInstance;
    const lookX = vm?.number("lookX");
    const lookY = vm?.number("lookY");
    const tilt = vm?.number("tilt");
    const blink = vm?.number("blink");
    const reduced = prefersReducedMotion();
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * EYE_Y);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / (r.width * 0.45));
      tx = (dx / d) * k;
      ty = (dy / d) * k;
    };
    const tick = () => {
      const f = reduced ? 1 : 0.14;
      cx += (tx - cx) * f;
      cy += (ty - cy) * f;
      if (lookX) lookX.value = cx * LOOK_X;
      if (lookY) lookY.value = cy * LOOK_Y;
      if (tilt) tilt.value = cx * TILT;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });

    /* blink: close fast, open a touch slower, every 2.5-6s */
    let bt = 0;
    let braf = 0;
    if (!reduced && blink) {
      const doBlink = () => {
        const start = performance.now();
        const step = (now: number) => {
          const t = (now - start) / 190;
          blink.value = t < 0.4 ? t / 0.4 : Math.max(0, 1 - (t - 0.4) / 0.6);
          if (t < 1) braf = requestAnimationFrame(step);
          else blink.value = 0;
        };
        braf = requestAnimationFrame(step);
        bt = window.setTimeout(doBlink, 2500 + Math.random() * 3500);
      };
      bt = window.setTimeout(doBlink, 1800);
    }
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(braf);
      window.clearTimeout(bt);
      window.removeEventListener("pointermove", onMove);
      if (blink) blink.value = 0;
    };
  }, [rive, open]);

  return (
    <div className="mf-rive" ref={box}>
      {/* biome-ignore lint/performance/noImgElement: poster frame until the rig is ready */}
      <img
        className={ready ? "mf-poster off" : "mf-poster"}
        src="/menu-face.webp"
        width={1000}
        height={1000}
        alt=""
        decoding="async"
      />
      <RiveComponent className="mf-canvas" />
    </div>
  );
}

/** Edge-to-edge face in the menu: interactive Rive rig on desktop, a still on touch/small screens. */
export function MenuFace({ open }: { open: boolean }) {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 861px) and (hover: hover)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <figure className="menu-face" aria-hidden="true">
      {desktop ? (
        <RiveFace open={open} />
      ) : (
        // biome-ignore lint/performance/noImgElement: static fallback art sized by CSS
        <img src="/menu-face.webp" width={1000} height={1000} alt="" decoding="async" />
      )}
    </figure>
  );
}
