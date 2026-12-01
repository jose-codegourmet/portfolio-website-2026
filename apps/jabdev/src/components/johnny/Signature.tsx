import { type CSSProperties, useId } from "react";
import { JOHNNY_SIGNATURE } from "./signature-paths";

/**
 * "Johnny" signed by hand: a slanted pen edge sweeps left to right and the ink appears behind
 * it, while a fine pen line traces each stroke's outline (after spell.sh/signature).
 */
export function Signature({ className }: { className?: string }) {
  const id = `sig${useId().replace(/:/g, "")}`;
  const { w, h, strokes } = JOHNNY_SIGNATURE;
  const ink = strokes.join(" ");
  return (
    <svg
      className={["jn-sig", className].filter(Boolean).join(" ")}
      viewBox={`0 0 ${w} ${h}`}
      style={{ "--sw": `${w * 1.45}px` } as CSSProperties}
      aria-hidden="true"
    >
      <defs>
        {/* white up to a soft edge at 66%; the rect is wide enough that, wherever the edge
            sits, everything to its left stays inked (so no flourish gets clipped at the end) */}
        <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".64" stopColor="#fff" />
          <stop offset=".68" stopColor="#000" />
        </linearGradient>
        <mask id={id} maskUnits="userSpaceOnUse" x={-w} y={-h} width={w * 3} height={h * 3}>
          {/* leaned like the handwriting */}
          <g transform="skewX(-14)">
            <rect
              className="jn-sig-wipe"
              x={-w * 2.4}
              y={-h * 0.5}
              width={w * 3.4}
              height={h * 2}
              fill={`url(#${id}g)`}
            />
          </g>
        </mask>
      </defs>
      <g className="jn-sig-pen">
        {strokes.map((d, i) => (
          <path key={d.slice(0, 32)} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />
        ))}
      </g>
      <path className="jn-sig-ink" d={ink} fillRule="evenodd" mask={`url(#${id})`} />
    </svg>
  );
}
