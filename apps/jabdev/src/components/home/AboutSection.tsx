import { GlyphText } from "../ui/GlyphText";
import { AboutStory } from "./AboutStory";
import { SkillsCarousel } from "./SkillsCarousel";

export function AboutSection() {
  return (
    <section className="sec x" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <div className="grid sec-head">
          <GlyphText
            as="h2"
            className="disp"
            id="about-h"
            text="Design first, then code"
            underline
          />
        </div>
        <AboutStory />
        <SkillsCarousel />
      </div>
    </section>
  );
}
