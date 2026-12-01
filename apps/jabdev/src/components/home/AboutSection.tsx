import { Parallax, Reveal } from "../motion/Reveal";
import { GlyphText } from "../ui/GlyphText";
import { AboutStory } from "./AboutStory";

export function AboutSection() {
  return (
    <section className="sec x" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <Parallax speed={0.05}>
          <Reveal className="grid sec-head" mask>
            <GlyphText
              as="h2"
              className="disp"
              id="about-h"
              text="Design first, then code"
              underline
            />
          </Reveal>
        </Parallax>
        <AboutStory />
      </div>
    </section>
  );
}
