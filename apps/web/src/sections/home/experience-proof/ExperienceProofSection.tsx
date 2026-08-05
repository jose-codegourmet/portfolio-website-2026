import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { EXPERIENCE_PROOF } from "@/constants/portfolio-content";

export function ExperienceProofSection() {
  return (
    <RevealOnScroll>
      <section
        className="relative border-b border-border/30 sky-world-gradient"
        aria-labelledby="proof-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background/30 dark:from-transparent dark:via-background/10 dark:to-background/50"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70">
            04 / Experience
          </p>
          <h2 id="proof-heading" className="sr-only">
            Experience proof
          </h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {EXPERIENCE_PROOF.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group block border-t border-border/50 pt-6 transition-colors"
                >
                  <p className="font-display text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                    {item.label}
                  </p>
                  <span className="mt-4 inline-flex font-mono text-xs uppercase tracking-[0.14em] text-foreground/70 group-hover:text-foreground">
                    See more →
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
