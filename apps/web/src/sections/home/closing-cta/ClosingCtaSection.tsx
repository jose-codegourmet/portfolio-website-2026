import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/button/Button";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function ClosingCtaSection() {
  return (
    <section
      className="border-b border-border bg-foreground text-background"
      aria-labelledby="closing-cta-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-end lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <h2
            id="closing-cta-heading"
            className="font-sans text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          >
            <ScrollFloat>{"Let's build!"}</ScrollFloat>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-background/70">
            <ScrollReveal>
              {
                "Have a product that needs a real developer? Whether it's a high-performance storefront, an AI-enabled workflow, or a custom platform—I bring technical rigor and product judgment."
              }
            </ScrollReveal>
          </p>
        </div>
        <div className="space-y-4 lg:justify-self-end">
          <Link
            href={ROUTES.inquire}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-14 w-full rounded-none bg-background px-6 text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:bg-background/90 sm:w-auto",
            )}
          >
            Start a conversation
            <ArrowRight className="size-4" />
          </Link>
          <p className="font-mono text-xs text-background/55">
            Or email{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
