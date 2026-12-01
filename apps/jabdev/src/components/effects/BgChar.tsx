"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The falling cast: Jose and Johnny stay fixed to the viewport and drift through the whole page,
 * each at its own speed (GSAP ScrollTrigger, scrubbed), with a little pointer parallax.
 */
export function BgChar() {
  const root = useRef<HTMLDivElement>(null);
  /* desktop only: phones get a static cast inside the hero instead (see Hero) */
  const mobile = useIsMobile();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const jose = root.current?.querySelector<HTMLElement>(".bg-char-move");
      const johnny = root.current?.querySelector<HTMLElement>(".johnny");
      if (!jose || !johnny) return;

      /* scroll: Jose reveals head to feet; Johnny drops faster and tumbles */
      const joseTravel = () => Math.max(0, jose.offsetHeight - window.innerHeight * 0.9);
      gsap
        .timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        .to(jose, { y: () => -joseTravel(), ease: "none" }, 0)
        .to(
          johnny,
          { y: () => -joseTravel() * 1.9 - window.innerHeight * 0.4, rotate: -38, ease: "none" },
          0,
        );

      /* pointer parallax on inner wrappers so it never fights the scroll tween */
      const jx = gsap.quickTo(".bg-char-par", "x", { duration: 1.2, ease: "power3" });
      const jy = gsap.quickTo(".bg-char-par", "y", { duration: 1.2, ease: "power3" });
      const dx = gsap.quickTo(".johnny-par", "x", { duration: 0.9, ease: "power3" });
      const dy = gsap.quickTo(".johnny-par", "y", { duration: 0.9, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        const mx = e.clientX / window.innerWidth - 0.5;
        const my = e.clientY / window.innerHeight - 0.5;
        jx(mx * -28);
        jy(my * -18);
        dx(mx * -46);
        dy(my * -30);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    },
    { scope: root, dependencies: [mobile] },
  );

  if (mobile !== false) return null;

  return (
    <div className="bg-char" aria-hidden="true" ref={root}>
      <div className="bg-char-move" id="bgchar">
        <div className="bg-char-par">
          <div className="drop">
            {/* biome-ignore lint/performance/noImgElement: decorative full-height art sized by CSS */}
            <img className="bob" src="/jab-fall.webp" width={1040} height={1272} alt="" />
          </div>
        </div>
      </div>
      <div className="johnny">
        <div className="johnny-par">
          {/* biome-ignore lint/performance/noImgElement: decorative cutout sized by CSS */}
          <img src="/johnny-fall.webp" width={1000} height={708} alt="" draggable={false} />
        </div>
      </div>
    </div>
  );
}
