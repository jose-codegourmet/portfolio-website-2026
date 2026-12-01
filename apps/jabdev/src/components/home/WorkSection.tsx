import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ProjectCarousel } from "./ProjectCarousel";
import { WorkList } from "./WorkList";
import { WorkQuote } from "./WorkQuote";

export function WorkSection() {
  return (
    <section className="sec x" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <WorkQuote />
        <ProjectCarousel
          id="cards-2"
          label="Projects, row one"
          projects={PROJECTS.slice(0, 10)}
          speed={0.9}
        />
        <ProjectCarousel
          id="cards-3"
          label="Projects, row two"
          projects={PROJECTS.slice(10, 20)}
          speed={0.8}
          reverse
        />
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
