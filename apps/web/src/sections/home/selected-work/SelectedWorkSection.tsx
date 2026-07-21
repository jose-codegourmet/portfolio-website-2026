"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { FEATURED_PROJECTS, type ProjectSummary } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

type ViewMode = "visual" | "index";

const STORAGE_KEY = "jab-project-view";
const viewListeners = new Set<() => void>();

function subscribeView(onStoreChange: () => void) {
  viewListeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    viewListeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getViewSnapshot(): ViewMode {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "index" ? "index" : "visual";
}

function getServerViewSnapshot(): ViewMode {
  return "visual";
}

function persistView(next: ViewMode) {
  window.localStorage.setItem(STORAGE_KEY, next);
  viewListeners.forEach((listener) => {
    listener();
  });
}

function ProjectCard({ project, large }: { project: ProjectSummary; large?: boolean }) {
  return (
    <Link
      href={ROUTES.project(project.slug)}
      className={cn("group flex flex-col gap-4", large ? "md:col-span-2" : "md:col-span-1")}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          large ? "aspect-[16/9]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          className="object-cover transition-transform duration-500 ease-[var(--ease-out-jab)] group-hover:scale-[1.03]"
          sizes={large ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">
            <ScrollFloat>{project.title}</ScrollFloat>
          </h3>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
            {project.status === "live" || project.status === "archived"
              ? `Completed ${project.year}`
              : project.status}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          <ScrollReveal>{project.descriptor}</ScrollReveal>
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="border border-border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="inline-flex font-mono text-xs uppercase tracking-[0.14em] text-foreground opacity-0 transition-opacity group-hover:opacity-100">
          View project →
        </span>
      </div>
    </Link>
  );
}

function ProjectIndexRow({ project, index }: { project: ProjectSummary; index: number }) {
  return (
    <Link
      href={ROUTES.project(project.slug)}
      className="group grid grid-cols-12 items-center gap-3 border-b border-border py-4 transition-colors hover:bg-muted/40"
    >
      <span className="col-span-1 font-mono text-xs text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="col-span-4 text-sm font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4 sm:col-span-3">
        {project.title}
      </span>
      <span className="col-span-7 hidden text-sm text-muted-foreground sm:col-span-3 sm:block">
        {project.role}
      </span>
      <span className="hidden font-mono text-xs text-muted-foreground md:col-span-2 md:block">
        {project.industries[0]}
      </span>
      <span className="hidden font-mono text-xs text-muted-foreground lg:col-span-2 lg:block">
        {project.technologies.slice(0, 2).join(", ")}
      </span>
      <span className="col-span-3 text-right font-mono text-xs text-muted-foreground sm:col-span-1">
        {project.year}
      </span>
    </Link>
  );
}

export function SelectedWorkSection({
  projects = FEATURED_PROJECTS,
  showArchiveLink = true,
  heading = "Selected Work",
  eyebrow = "03 / Work",
}: {
  projects?: ProjectSummary[];
  showArchiveLink?: boolean;
  heading?: string;
  eyebrow?: string;
}) {
  const view = useSyncExternalStore(subscribeView, getViewSnapshot, getServerViewSnapshot);

  const setAndPersist = useCallback((next: ViewMode) => {
    persistView(next);
  }, []);

  return (
    <section className="border-b border-border" aria-labelledby="selected-work-heading">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
              <ScrollReveal>{eyebrow}</ScrollReveal>
            </p>
            <h2
              id="selected-work-heading"
              className="mt-3 font-sans text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              <ScrollFloat>{heading}</ScrollFloat>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              <ScrollReveal>
                A curated selection of products, platforms, and commerce experiences built for real
                users and real constraints.
              </ScrollReveal>
            </p>
          </div>

          <fieldset
            className="m-0 inline-flex min-w-0 border border-border p-0.5"
            aria-label="Project view"
          >
            {(
              [
                ["visual", "Card"],
                ["index", "List"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setAndPersist(mode)}
                aria-pressed={view === mode}
                className={cn(
                  "h-10 min-w-[4.5rem] px-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors",
                  view === mode
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </fieldset>
        </div>

        {view === "visual" ? (
          <div className="grid gap-10 md:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} large={i === 0 || i === 3} />
            ))}
          </div>
        ) : (
          <div>
            <div className="mb-2 hidden grid-cols-12 gap-3 border-b border-border pb-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground sm:grid">
              <span className="col-span-1">No.</span>
              <span className="col-span-3">Project</span>
              <span className="col-span-3">Contribution</span>
              <span className="hidden md:col-span-2 md:block">Industry</span>
              <span className="hidden lg:col-span-2 lg:block">Stack</span>
              <span className="col-span-1 text-right">Year</span>
            </div>
            {projects.map((project, i) => (
              <ProjectIndexRow key={project.slug} project={project} index={i} />
            ))}
          </div>
        )}

        {showArchiveLink ? (
          <div className="mt-12 text-center">
            <Link
              href={ROUTES.work}
              className="inline-flex h-12 items-center border border-foreground/30 px-5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:bg-foreground hover:text-background"
            >
              View more projects +
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
