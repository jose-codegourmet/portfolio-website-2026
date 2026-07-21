import Link from "next/link";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

type NotFoundHeroSectionProps = {
  className?: string;
};

function NotFoundHeroSection({ className }: NotFoundHeroSectionProps) {
  return (
    <section
      data-slot="not-found-hero-section"
      className={cn("border-b border-border px-4 py-24 sm:px-6 lg:px-8", className)}
    >
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          <ScrollReveal>404</ScrollReveal>
        </p>
        <h1 className="mt-4 font-sans text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          <ScrollFloat>This page does not exist.</ScrollFloat>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
          <ScrollReveal>
            {
              "The link may have moved, or the page was never published. Head home or browse selected work."
            }
          </ScrollReveal>
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={ROUTES.home}
            className="inline-flex h-12 items-center bg-foreground px-5 font-mono text-xs uppercase tracking-[0.14em] text-background"
          >
            Return home
          </Link>
          <Link
            href={ROUTES.work}
            className="inline-flex h-12 items-center border border-border px-5 font-mono text-xs uppercase tracking-[0.14em]"
          >
            View work
          </Link>
        </div>
        <p className="mt-8 font-mono text-xs text-muted-foreground">
          Need something specific?{" "}
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
            {SITE.email}
          </a>
        </p>
      </div>
    </section>
  );
}

export { NotFoundHeroSection };
