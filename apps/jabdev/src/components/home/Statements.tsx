import { Parallax, Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { Emo } from "../ui/Glyph";

export function StateSection() {
  return (
    <section className="sec state x" aria-labelledby="state-h">
      <div className="wrap">
        <Stagger as="h2" className="disp" id="state-h">
          <StaggerItem as="span" className="ln">
            <span className="num">10</span> years. <Emo e="23f3" />
          </StaggerItem>
          <StaggerItem as="span" className="ln">
            <span className="num">20</span> shipped <Emo e="1f4e6" />
          </StaggerItem>
          <StaggerItem as="span" className="ln">
            projects<span className="sig">.</span> <Emo e="1f3c6" />
          </StaggerItem>
        </Stagger>
        <Parallax speed={-0.08}>
          <Reveal as="p" className="aside" delay={0.15}>
            Across fintech <Emo e="1f4b8" />, iGaming <Emo e="1f3b0" />, AI <Emo e="1f916" />, SaaS,
            commerce, healthcare, and hospitality, for clients around the world <Emo e="1f30f" />. I
            help startups ship and get to where they need to be <Emo e="1f4c8" />, with a
            designer&apos;s eye on every build.
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
