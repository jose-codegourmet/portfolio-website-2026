import { Stagger, StaggerItem } from "../motion/Reveal";
import { Emo } from "../ui/Glyph";

export function AboutStory() {
  return (
    <Stagger className="story">
      <StaggerItem as="p">
        <Emo e="1f44b" /> I&apos;m Jose Adrian! <Emo e="1f60e" /> I started out in graphic design{" "}
        <Emo e="270f_fe0f" /> in Cebu, Philippines, then moved into frontend engineering and later
        took on the whole stack. For ten years I&apos;ve shipped products <Emo e="2728" /> for teams
        in fintech, iGaming, AI, and commerce, working with clients around the world.{" "}
        <Emo e="1f30f" />
      </StaggerItem>
      <StaggerItem as="p">
        <Emo e="1f4a1" /> Design still shapes how I build. It&apos;s how I judge hierarchy, spacing,
        and whether an interface feels usable. I&apos;ve joined startups early and helped ship them
        to where they needed to be <Emo e="1f680" />, building the shared patterns the rest of the
        product grew on.
      </StaggerItem>
      <StaggerItem as="p">
        Right now I&apos;m focused on AI-enabled products <Emo e="1f916" />, automation, and
        frontend systems: useful software that survives contact with real users. <Emo e="1f525" />
      </StaggerItem>
      <StaggerItem as="p">
        Have something worth building well? Let&apos;s make it <Emo e="1f48e" /> together!{" "}
        <Emo e="270c_fe0f" />
      </StaggerItem>
    </Stagger>
  );
}
