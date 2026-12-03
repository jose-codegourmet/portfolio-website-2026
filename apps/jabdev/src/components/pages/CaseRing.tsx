"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { Arrow } from "../ui/Glyph";

type Props = { href: string; text: string; label: string; external?: boolean };

/** The hero's rotating text ring, as a case study call to action. Spins faster while hovered. */
export function CaseRing({ href, text, label, external }: Props) {
  const rot = useRef<SVGGElement>(null);
  const target = useRef(14);

  useEffect(() => {
    const g = rot.current;
    if (!g || prefersReducedMotion()) return;
    let angle = 0;
    let speed = 14;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (target.current - speed) * Math.min(1, dt * 4);
      angle = (angle + speed * dt) % 360;
      g.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fast = () => {
    target.current = 90;
  };
  const slow = () => {
    target.current = 14;
  };

  return (
    <a
      className="ring cs-ring"
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      onPointerEnter={fast}
      onPointerLeave={slow}
      onFocus={fast}
      onBlur={slow}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="cs-ring-path" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <g ref={rot} style={{ transformOrigin: "50px 50px" }}>
          <text>
            <textPath href="#cs-ring-path" textLength="250" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="core">
        <Arrow />
      </span>
    </a>
  );
}
