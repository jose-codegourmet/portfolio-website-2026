"use client";

import { useEffect, useRef, useState } from "react";

/* "HI" + a gap for the wave + "MY NAME IS", laid on an arch */
const LINE = "HI   MY NAME IS";
const GAP = [3, 3] as const;
const EMOJI = 104;

/** "Hi 👋 my name is" set on an arc; the 3D wave sits in the gap, turned with the curve. */
export function ArcHello() {
  const text = useRef<SVGTextElement>(null);
  const [wave, setWave] = useState<{ x: number; y: number; r: number } | null>(null);

  useEffect(() => {
    let off = false;
    const place = () => {
      const t = text.current;
      if (!t || off || t.getNumberOfChars() <= GAP[1]) return;
      const a = t.getStartPositionOfChar(GAP[0]);
      const b = t.getEndPositionOfChar(GAP[1]);
      const r = (t.getRotationOfChar(GAP[0]) + t.getRotationOfChar(GAP[1])) / 2;
      setWave({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, r });
    };
    place();
    document.fonts?.ready.then(place);
    return () => {
      off = true;
    };
  }, []);

  return (
    <svg className="jn-arc" viewBox="0 40 1000 290" aria-hidden="true">
      <defs>
        <path id="jn-arc-path" d="M 30 318 A 980 980 0 0 1 970 318" />
      </defs>
      <text ref={text}>
        <textPath href="#jn-arc-path" startOffset="50%" textAnchor="middle">
          {LINE}
        </textPath>
      </text>
      {wave ? (
        <g
          transform={`translate(${wave.x.toFixed(1)} ${wave.y.toFixed(1)}) rotate(${wave.r.toFixed(1)})`}
        >
          <g className="jn-wave">
            <image
              href="/johnny/paw-wave.webp"
              x={-EMOJI / 2}
              y={-EMOJI * 0.9}
              width={EMOJI}
              height={EMOJI}
            />
          </g>
        </g>
      ) : null}
    </svg>
  );
}
