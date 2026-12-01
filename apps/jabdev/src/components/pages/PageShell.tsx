import type { ReactNode } from "react";
import { VoxelField } from "../effects/VoxelField";
import { GlyphText } from "../ui/GlyphText";

/** <main> for every page but home, with its own voxel layer. */
export function PageMain({ children }: { children: ReactNode }) {
  return (
    <main id="page" className="page" tabIndex={-1}>
      <VoxelField />
      {children}
    </main>
  );
}

export function PageHero({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <section className="pg-hero">
      <div className="wrap">
        <GlyphText as="h1" className="pg-h" text={title} underline />
        {lead ? <p className="pg-lead">{lead}</p> : null}
      </div>
    </section>
  );
}

export function Pills({ items }: { items: string[] }) {
  return items.map((x) => (
    <span key={x} className="pill pill-line">
      {x}
    </span>
  ));
}
