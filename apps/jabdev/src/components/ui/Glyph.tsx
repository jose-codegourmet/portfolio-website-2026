import { EMOJI_GLYPH, type GlyphName, SPIN } from "@/lib/glyphs";

export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  const cls = ["gl", SPIN.has(name) ? "spin" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <svg className={cls} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <use href={`#g-${name}`} />
    </svg>
  );
}

/** An emoji slot rendered as its brand glyph. */
export function Emo({ e }: { e: string }) {
  const g = EMOJI_GLYPH[e] ?? "spark";
  return (
    <span className="emo emo-g" data-g={g} aria-hidden="true">
      <Glyph name={g} />
    </span>
  );
}

export function Arrow() {
  return (
    <svg
      className="arr"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}
