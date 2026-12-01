import { ICONS } from "@/data/icons";

export function Logo({ slug, mono }: { slug: string | null; mono?: string }) {
  const d = slug ? ICONS[slug] : undefined;
  if (d) {
    return (
      <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
        <path d={d} />
      </svg>
    );
  }
  return (
    <span className="logo mono" aria-hidden="true">
      {mono ?? ""}
    </span>
  );
}
