import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { CAPABILITIES } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";

export function CapabilitiesPreviewSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-labelledby="capabilities-preview-heading">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                02 / Capabilities
              </p>
              <h2
                id="capabilities-preview-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              From polished interfaces to the systems behind them—organized by the problems I solve.
            </p>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {CAPABILITIES.map((capability) => (
              <li key={capability.id}>
                <Link
                  href={`${ROUTES.capabilities}#${capability.id}`}
                  className="group grid gap-4 py-8 transition-colors hover:bg-muted/40 sm:grid-cols-12 sm:items-start sm:gap-8 sm:px-2"
                >
                  <span className="font-mono text-xs text-muted-foreground sm:col-span-1">
                    {capability.index}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                      {capability.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {capability.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground sm:col-span-2 sm:text-right">
                    Reach out →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </RevealOnScroll>
  );
}
