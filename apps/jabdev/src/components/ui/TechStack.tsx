import { techIcon } from "@/lib/tech-icons";

/** A project's stack as round icon chips; the name shows on hover and is read by screen readers. */
export function TechStack({ items }: { items: string[] }) {
  return (
    <ul className="lx-stack" aria-label="Built with">
      {items.map((s) => {
        const icon = techIcon(s);
        return (
          <li key={s} className="lx-tech" title={s}>
            {icon ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon} />
              </svg>
            ) : (
              <b aria-hidden="true">{s.slice(0, 2)}</b>
            )}
            <span className="sr">{s}</span>
          </li>
        );
      })}
    </ul>
  );
}
