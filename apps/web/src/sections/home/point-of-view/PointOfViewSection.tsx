import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { ROUTES } from "@/constants/routes";

export function PointOfViewSection() {
  return (
    <RevealOnScroll>
      <section
        className="relative border-b border-border/30 sky-world-gradient"
        aria-labelledby="pov-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background/30 dark:from-transparent dark:via-background/10 dark:to-background/50"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70">
              01 / Point of view
            </p>
            <h2
              id="pov-heading"
              className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-foreground"
            >
              Software is easier to generate. Useful software is still difficult to build.
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
              AI can generate more software than ever. The difficult part is still deciding what
              deserves to be built, making it usable, and keeping it reliable after launch.
            </p>
            <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
              I bring product judgment together with engineering depth—so teams get systems people
              can actually use, not just interfaces that look finished.
            </p>
            <Link
              href={ROUTES.about}
              className="inline-flex font-mono text-xs uppercase tracking-[0.14em] text-foreground underline-offset-4 hover:underline"
            >
              About how I work →
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-background/30 backdrop-blur-sm lg:col-span-3">
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-[0.14em] text-foreground/60">
              Human judgment, engineered
            </p>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
