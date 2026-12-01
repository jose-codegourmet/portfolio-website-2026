"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import { useMemo } from "react";
import type { Project } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { ProjectCard } from "../ui/ProjectCard";

type Props = {
  id: string;
  label: string;
  projects: Project[];
  /** Pixels per frame. */
  speed: number;
  reverse?: boolean;
};

/** Endless project row. Auto-scrolls, pauses while hovered or focused, and can be dragged. */
export function ProjectCarousel({ id, label, projects, speed, reverse }: Props) {
  const plugins = useMemo(
    () =>
      prefersReducedMotion()
        ? []
        : [
            AutoScroll({
              speed,
              direction: reverse ? "backward" : "forward",
              startDelay: 0,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ],
    [speed, reverse],
  );
  const [viewportRef] = useEmblaCarousel({ loop: true, dragFree: true, align: "start" }, plugins);

  return (
    <section
      className={reverse ? "mq mq-rev" : "mq"}
      id={id}
      aria-label={label}
      aria-roledescription="carousel"
      ref={viewportRef}
    >
      <div className="mq-track">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
