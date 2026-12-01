import type { CSSProperties } from "react";

type Word = { id: string; chars: { id: string; c: string; i: number }[] };

function split(text: string): Word[] {
  let i = 0;
  return text.split(" ").map((w, wi) => ({
    id: `w${wi}`,
    chars: [...w].map((c, ci) => ({ id: `w${wi}c${ci}`, c, i: i++ })),
  }));
}

/** Splits text into per-character spans with a running --i index for staggered reveals. */
export function Chars({ text }: { text: string }) {
  return split(text).map((w, wi) => (
    <span key={w.id}>
      {wi > 0 ? " " : null}
      <span className="cw">
        {w.chars.map(({ id, c, i }) => (
          <span key={id} className="ch" style={{ "--i": i } as CSSProperties}>
            {c}
          </span>
        ))}
      </span>
    </span>
  ));
}
