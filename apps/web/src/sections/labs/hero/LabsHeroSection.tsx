import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";

export function LabsHeroSection() {
  return (
    <RevealOnScroll delay={0.05}>
      <section className="border-b border-border" aria-labelledby="labs-hero-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            Open Source
          </p>
          <h1
            id="labs-hero-heading"
            className="mt-4 font-sans text-[clamp(3rem,9vw,6rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          >
            Labs
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reusable foundations for ambitious websites, from focused marketing experiences to
            full-stack product platforms.
          </p>
        </div>
      </section>
    </RevealOnScroll>
  );
}
