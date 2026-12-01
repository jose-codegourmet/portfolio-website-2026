"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import { useMemo } from "react";
import { SKILLS, type Skill } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { Logo } from "../ui/Logo";

const seen = new Set<string>();
const ALL: Skill[] = SKILLS.flatMap(([, s]) => s).filter(([name, slug]) => {
  const key = slug && slug !== "shopify" ? slug : name;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

/** Lime band of tool logos, one endless row; slows to a crawl on hover. */
export function SkillsCarousel() {
  const plugins = useMemo(
    () =>
      prefersReducedMotion()
        ? []
        : [
            AutoScroll({
              speed: 1.1,
              startDelay: 0,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ],
    [],
  );
  const [viewportRef] = useEmblaCarousel({ loop: true, dragFree: true, align: "start" }, plugins);

  return (
    <section
      className="skills"
      id="skills"
      aria-label={`Tools I work with: ${ALL.map((x) => x[0]).join(", ")}`}
    >
      <div className="lm-row l" ref={viewportRef}>
        <ul className="lm-track">
          {ALL.map(([name, slug, note]) => (
            <li key={name} title={note && slug ? note : undefined}>
              <Logo slug={slug} mono={note} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
