import type { CSSProperties, ElementType, ReactNode } from "react";
import type { GlyphName } from "@/lib/glyphs";
import { Glyph } from "../ui/Glyph";

/** Inline style that only sets custom properties (the scroll timeline reads them). */
export const cv = (o: Record<string, number | string>) => o as CSSProperties;

export type Part = string | { hl: string } | { sig: true } | { glyph: GlyphName };

type Token = { id: string } & (
  | { kind: "word"; text: string; hl?: boolean }
  | { kind: "sig" }
  | { kind: "glyph"; name: GlyphName }
);

function tokenize(parts: Part[]): Token[] {
  const out: Token[] = [];
  for (const p of parts) {
    if (typeof p === "string") {
      for (const w of p.split(/\s+/).filter(Boolean))
        out.push({ id: `t${out.length}`, kind: "word", text: w });
    } else if ("hl" in p) {
      for (const w of p.hl.split(/\s+/).filter(Boolean))
        out.push({ id: `t${out.length}`, kind: "word", text: w, hl: true });
    } else if ("sig" in p) out.push({ id: `t${out.length}`, kind: "sig" });
    else out.push({ id: `t${out.length}`, kind: "glyph", name: p.glyph });
  }
  return out;
}

/**
 * A sentence whose words light up one after another across a slice of its chapter's scroll
 * (`from` to `to`, 0-1), like the home page statement. `exit` fades the whole sentence out.
 */
export function Lit({
  as: Tag = "h2",
  className,
  parts,
  from,
  to,
  exit,
}: {
  as?: ElementType;
  className?: string;
  parts: Part[];
  from: number;
  to: number;
  exit?: [number, number];
}) {
  const toks = tokenize(parts);
  const step = (to - from) / Math.max(1, toks.length);
  const span = Math.max(step * 2.2, 0.04);
  const nodes: ReactNode[] = [];
  /* a word keeps the period and glyph after it on its own line */
  let group: ReactNode[] = [];
  let groupId = "";
  const flush = () => {
    if (group.length === 1) nodes.push(group[0]);
    else if (group.length > 1)
      nodes.push(
        <span key={`g${groupId}`} className="jn-nw">
          {group}
        </span>,
      );
    group = [];
  };
  toks.forEach((t, i) => {
    const a = from + i * step;
    const style = cv({ "--a": a.toFixed(3), "--b": (a + span).toFixed(3) });
    if (t.kind === "word") {
      flush();
      if (i > 0) nodes.push(" ");
      groupId = t.id;
      group.push(
        <span key={t.id} className={t.hl ? "jn-lw jn-hl" : "jn-lw"} style={style}>
          {t.text}
        </span>,
      );
    } else if (t.kind === "sig")
      group.push(
        <span key={t.id} className="jn-lw sig" style={style}>
          .
        </span>,
      );
    else {
      group.push(" ");
      group.push(
        <span key={t.id} className="jn-lw emo emo-g" style={style} aria-hidden="true">
          <Glyph name={t.name} />
        </span>,
      );
    }
  });
  flush();
  return (
    <Tag className={className} style={exit ? cv({ "--c": exit[0], "--d": exit[1] }) : undefined}>
      {nodes}
    </Tag>
  );
}

/** A line that rises out of a mask (and drops away again if `c`/`d` are set). */
export function Rise({
  a,
  b,
  c,
  d,
  children,
}: {
  a: number;
  b: number;
  c?: number;
  d?: number;
  children: ReactNode;
}) {
  const v: Record<string, number> = { "--a": a, "--b": b };
  if (c !== undefined && d !== undefined) {
    v["--c"] = c;
    v["--d"] = d;
  }
  return (
    <span className="jn-ln">
      <span className="jn-w" style={cv(v)}>
        {children}
      </span>
    </span>
  );
}
