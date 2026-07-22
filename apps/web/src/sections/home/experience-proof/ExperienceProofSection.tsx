import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { EXPERIENCE_PROOF } from "@/constants/portfolio-content";

export function ExperienceProofSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border bg-muted/30" aria-labelledby="proof-heading">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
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
                  className="group block border-t border-border pt-6 transition-colors"
                >
                  <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
                    {item.label}
                  </p>
                  <span className="mt-4 inline-flex font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground group-hover:text-foreground">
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
