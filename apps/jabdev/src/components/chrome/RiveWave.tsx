"use client";

import { Alignment, Fit, Layout, useRive } from "@rive-app/react-canvas";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/* stable across renders: a new Layout each render would re-create the Rive instance */
const WAVE_LAYOUT = new Layout({ fit: Fit.Contain, alignment: Alignment.BottomCenter });

/** Face overlays in jab-wave.riv; each is a view-model number bound to that face's opacity. */
export const EXPRESSIONS = ["wink", "laugh", "surprised", "smirk", "playful", "lockedin"] as const;
export type Expression = (typeof EXPRESSIONS)[number];

const FADE_MS = 180;

/**
 * Jose's waving character, rigged in Rive (bones + traced mesh on the Higgsfield render).
 * The wave loops in the state machine; `expression` crossfades a face overlay that rides the
 * head bone (null = the base face). A static poster shows until the .riv is ready.
 */
export function RiveWave({ expression }: { expression: Expression | null }) {
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const levels = useRef<Record<string, number>>({});
  const { rive, RiveComponent } = useRive({
    src: "/rive/jab.riv",
    artboard: "JabWave",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: true,
    layout: WAVE_LAYOUT,
    onLoad: () => setReady(true),
  });

  /* pause while off screen; stay still for reduced motion */
  useEffect(() => {
    const el = box.current;
    if (!rive || !el) return;
    if (prefersReducedMotion()) {
      rive.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) rive.play();
      else rive.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [rive]);

  /* crossfade to the requested face */
  useEffect(() => {
    const vm = rive?.viewModelInstance;
    if (!rive || !vm) return;
    const from = { ...levels.current };
    const start = performance.now();
    const dur = prefersReducedMotion() ? 0 : FADE_MS;
    let raf = 0;
    const step = (now: number) => {
      const t = dur ? Math.min(1, (now - start) / dur) : 1;
      for (const name of EXPRESSIONS) {
        const a = from[name] ?? 0;
        const b = name === expression ? 1 : 0;
        const v = a + (b - a) * t;
        levels.current[name] = v;
        const prop = vm.number(name);
        if (prop) prop.value = v;
      }
      if (rive.isPaused) rive.drawFrame();
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [rive, expression]);

  return (
    <div className="rig" role="img" aria-label="Jose Adrian's character waving hello" ref={box}>
      {/* biome-ignore lint/performance/noImgElement: placeholder frame under the Rive canvas */}
      <img
        className={ready ? "rig-poster off" : "rig-poster"}
        src="/rive/jab-wave-poster.webp"
        width={820}
        height={1074}
        alt=""
      />
      <RiveComponent className="rig-canvas" aria-hidden="true" />
    </div>
  );
}
