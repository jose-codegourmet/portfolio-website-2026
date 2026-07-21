import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { PROJECTS } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { ClosingCtaSection } from "@/sections/home/closing-cta/ClosingCtaSection";
import { ProjectGalleryClient } from "./ProjectGalleryClient";

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function ProjectHeaderSection({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <section className="border-b border-border" aria-labelledby="project-title">
      <div className="relative z-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          <ScrollReveal>{project.descriptor}</ScrollReveal>
        </p>
        <h1
          id="project-title"
          className="mt-4 font-sans text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
        >
          <ScrollFloat>{project.title}</ScrollFloat>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          <ScrollReveal>{project.excerpt}</ScrollReveal>
        </p>
        <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Role", project.role],
            ["Year", String(project.year)],
            ["Status", project.status],
            ["Industry", project.industries.join(", ")],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                <ScrollReveal>{label}</ScrollReveal>
              </dt>
              <dd className="mt-1 text-sm font-medium capitalize">
                <ScrollReveal>{value}</ScrollReveal>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-border px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="relative z-0 mx-auto aspect-[16/9] max-w-7xl overflow-hidden bg-muted">
        <Image
          src={project.thumbnail}
          alt={`${project.title} hero media`}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>
    </section>
  );
}

export function ProjectBodySection({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <section className="border-b border-border" aria-labelledby="project-context">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-4">
          <h2 id="project-context" className="text-2xl font-semibold tracking-tight">
            <ScrollFloat>Context</ScrollFloat>
          </h2>
        </div>
        <div className="space-y-6 lg:col-span-7">
          <p className="text-base leading-relaxed text-muted-foreground">
            <ScrollReveal>{project.excerpt}</ScrollReveal>
          </p>
          <div>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              <ScrollFloat>Contribution</ScrollFloat>
            </h3>
            <p className="mt-2 text-base leading-relaxed">
              <ScrollReveal>
                {`My role covered ${project.role.toLowerCase()} work across ${project.categories.join(", ").toLowerCase()}—with an emphasis on usable interfaces, maintainable systems, and clear technical decisions.`}
              </ScrollReveal>
            </p>
          </div>
          <div>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              <ScrollFloat>Reflection</ScrollFloat>
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              <ScrollReveal>
                {
                  "Full case-study write-ups with feature deep dives and architecture notes are in progress. This page establishes the project framing while detailed stories are completed."
                }
              </ScrollReveal>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectGallerySection({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();
  if (project.gallery.length === 0) return null;

  return (
    <section className="border-b border-border" aria-labelledby="more-images">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 id="more-images" className="text-2xl font-semibold tracking-tight">
          <ScrollFloat>More images</ScrollFloat>
        </h2>
        <div className="relative mt-8">
          <ProjectGalleryClient gallery={project.gallery} title={project.title} />
        </div>
      </div>
    </section>
  );
}

export function ProjectMoreSection({ slug }: { slug: string }) {
  const related = PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border" aria-labelledby="more-work">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="more-work" className="text-2xl font-semibold tracking-tight">
              <ScrollFloat>More work</ScrollFloat>
            </h2>
            <Link
              href={ROUTES.work}
              className="font-mono text-xs uppercase tracking-[0.14em] underline-offset-4 hover:underline"
            >
              Full archive →
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {related.map((project) => (
              <li key={project.slug}>
                <Link href={ROUTES.project(project.slug)} className="group block space-y-3">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={project.thumbnail}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <p className="font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                    <ScrollReveal>{project.title}</ScrollReveal>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCtaSection />
    </>
  );
}
