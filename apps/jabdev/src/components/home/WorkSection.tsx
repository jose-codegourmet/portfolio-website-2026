import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Parallax, Reveal } from "../motion/Reveal";
import { GlyphText } from "../ui/GlyphText";
import { ProjectCarousel } from "./ProjectCarousel";
import { WorkList } from "./WorkList";

export function WorkSection() {
  return (
    <section className="sec x" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <Parallax speed={0.05}>
          <Reveal className="grid sec-head" mask>
            <GlyphText as="h2" className="disp" id="work-h" text="My works" underline />
          </Reveal>
        </Parallax>
        <Reveal y={70}>
          <ProjectCarousel
            id="cards-2"
            label="Projects, row one"
            projects={PROJECTS.slice(0, 10)}
            speed={0.9}
          />
        </Reveal>
        <Reveal y={70} delay={0.08}>
          <ProjectCarousel
            id="cards-3"
            label="Projects, row two"
            projects={PROJECTS.slice(10, 20)}
            speed={0.8}
            reverse
          />
        </Reveal>
        <WorkList />
        <p className="all-work">
          <Link className="pill pill-lg pill-solid" href="/work">
            See every project &rarr;
          </Link>
        </p>
        <p className="legend">
          <i aria-hidden="true" />
          Live in production
        </p>
      </div>
    </section>
  );
}
