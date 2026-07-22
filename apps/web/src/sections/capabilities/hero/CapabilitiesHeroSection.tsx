import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { CAPABILITIES, PROJECTS } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";

export function CapabilitiesHeroSection() {
  return (
    <RevealOnScroll delay={0.05}>
      <section className="border-b border-border" aria-labelledby="capabilities-hero-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            Capabilities
          </p>
          <h1
            id="capabilities-hero-heading"
            className="mt-4 max-w-3xl font-sans text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1] tracking-[-0.03em]"
          >
            From polished interfaces to the systems behind them.
          </h1>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export function CapabilitiesListSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-label="Capability details">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="space-y-20">
            {CAPABILITIES.map((capability) => {
              const related = PROJECTS.filter((p) =>
                (capability.projects as readonly string[]).includes(p.slug),
              );
              return (
                <article
                  key={capability.id}
                  id={capability.id}
                  className="scroll-mt-24 grid gap-8 border-t border-border pt-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs text-muted-foreground">{capability.index}</p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                      {capability.title}
                    </h2>
                  </div>
                  <div className="space-y-6 lg:col-span-8">
                    <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                      {capability.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {related.length > 0 ? (
                      <div>
                        <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                          Relevant work
                        </p>
                        <ul className="flex flex-wrap gap-3">
                          {related.map((project) => (
                            <li key={project.slug}>
                              <Link
                                href={ROUTES.project(project.slug)}
                                className="text-sm font-medium underline-offset-4 hover:underline"
                              >
                                {project.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    <Link
                      href={ROUTES.inquire}
                      className="inline-flex font-mono text-xs uppercase tracking-[0.14em] underline-offset-4 hover:underline"
                    >
                      Discuss this capability →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
