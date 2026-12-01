import { Reveal } from "../motion/Reveal";
import { SkillsCarousel } from "./SkillsCarousel";

/** The lime tools band, between What I build and the work. */
export function SkillsSection() {
  return (
    <section className="x skills-sec" aria-label="Tools I work with">
      <div className="wrap">
        <Reveal y={36}>
          <SkillsCarousel />
        </Reveal>
      </div>
    </section>
  );
}
