import Image from "next/image";
import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { CAPABILITIES } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { SKY_WORLD } from "@/constants/sky-world-content";

export function CapabilitiesPreviewSection() {
  return (
    <RevealOnScroll>
      <section
        className="relative border-b border-border/30 sky-world-gradient"
        aria-labelledby="capabilities-preview-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-transparent dark:from-background/40 dark:via-background/20 dark:to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70">
                02 / Capabilities
              </p>
              <h2
                id="capabilities-preview-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-foreground/80">
              From polished interfaces to the systems behind them—organized by the problems I solve.
            </p>
          </div>

          <ul className="relative divide-y divide-border/40 border-y border-border/40">
            {CAPABILITIES.map((capability) => (
              <li key={capability.id}>
                <Link
                  href={`${ROUTES.capabilities}#${capability.id}`}
                  className="group grid gap-4 py-8 transition-colors hover:bg-background/40 sm:grid-cols-12 sm:items-start sm:gap-8 sm:px-2"
                >
                  <span className="font-mono text-xs text-foreground/70 sm:col-span-1">
                    {capability.index}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:underline group-hover:underline-offset-4">
                      {capability.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-sm leading-relaxed text-foreground/80">
                      {capability.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border/60 bg-background/40 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-foreground/70"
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

          <div className="pointer-events-none absolute -bottom-8 right-0 hidden w-48 opacity-30 lg:block">
            <Image
              src={SKY_WORLD.character.src}
              alt=""
              width={192}
              height={108}
              className="object-contain"
              aria-hidden
            />
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
