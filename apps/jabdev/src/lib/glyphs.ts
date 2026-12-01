export type GlyphName =
  | "burst"
  | "spark"
  | "ast"
  | "rays"
  | "clover"
  | "flower"
  | "pinwheel"
  | "sqcirc"
  | "circsq"
  | "dots"
  | "arcs"
  | "ddd"
  | "tri"
  | "orbit"
  | "globe"
  | "cross";

/** Glyphs that slowly rotate. */
export const SPIN = new Set<GlyphName>([
  "burst",
  "ast",
  "rays",
  "flower",
  "pinwheel",
  "tri",
  "orbit",
  "cross",
  "spark",
]);

/** Emoji code point -> brand glyph used in its place. */
export const EMOJI_GLYPH: Record<string, GlyphName> = {
  "1f4bb": "sqcirc",
  "2699_fe0f": "burst",
  "23f3": "ddd",
  "1f4e6": "dots",
  "1f3c6": "spark",
  "1f6e0_fe0f": "cross",
  "1f916": "orbit",
  "26a1": "tri",
  "1f9e0": "clover",
  "1f4c8": "arcs",
  "1f4b8": "circsq",
  "1f3b0": "dots",
  "1f44b": "spark",
  "1f60e": "clover",
  "270f_fe0f": "pinwheel",
  "2728": "spark",
  "1f30f": "globe",
  "1f4a1": "burst",
  "1f680": "tri",
  "1f525": "rays",
  "1f48e": "sqcirc",
  "270c_fe0f": "flower",
};

/** Glyphs the heading letter-swap effect picks from. */
export const SWAP_GLYPHS: GlyphName[] = [
  "burst",
  "spark",
  "clover",
  "pinwheel",
  "flower",
  "sqcirc",
  "circsq",
  "cross",
];
