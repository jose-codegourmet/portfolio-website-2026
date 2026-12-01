import { SKILLS } from "@/data/site";
import { Logo } from "../ui/Logo";

const GROUP_TITLES: Record<string, string> = {
  "Product & Frontend": "Product and frontend",
  "Backend & Data": "Backend and data",
  "Commerce & Content": "Commerce and content",
  "Platform & Delivery": "Platform and delivery",
};

/** Tool logos grouped by area; hovering or focusing one shows its name. */
export function Toolbox() {
  return (
    <div className="ab-sk">
      {SKILLS.map(([group, items]) => (
        <div key={group}>
          <h3>{GROUP_TITLES[group] ?? group}</h3>
          <ul className="tb">
            {items.map(([name, slug, note]) => {
              const tip = note && slug ? `${name} · ${note}` : name;
              return (
                <li key={name} className="tb-i">
                  <span className="tb-ic" aria-hidden="true">
                    <Logo slug={slug} mono={note} />
                  </span>
                  <span className="sr">{tip}</span>
                  <span className="tb-tip" aria-hidden="true">
                    {tip}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
