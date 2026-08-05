import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/button/Button";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { SKY_WORLD } from "@/constants/sky-world-content";
import { cn } from "@/lib/utils";

export function ClosingCtaSection() {
  return (
    <RevealOnScroll>
      <section
        className="relative border-b border-border/30 sky-world-gradient"
        aria-labelledby="closing-cta-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent dark:from-background/95 dark:via-background/80 dark:to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70">
              05 / Next step
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-4 font-sans text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-foreground"
            >
              Let&apos;s build something sharp.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
              Have a product that needs a real developer? Whether it is a high-performance
              storefront, an AI-enabled workflow, or a custom platform, I bring technical rigor and
              product judgment.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={ROUTES.inquire}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-14 rounded-none bg-foreground px-6 text-xs font-medium uppercase tracking-[0.14em] text-background hover:bg-foreground/90 sm:w-auto",
                )}
              >
                Start a conversation
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={`mailto:${SITE.email}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-14 rounded-none border-foreground/30 px-6 text-xs font-medium uppercase tracking-[0.14em]",
                )}
              >
                Email directly
              </a>
            </div>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-sm lg:aspect-[4/3]">
            <Image
              src={SKY_WORLD.character.src}
              alt={SKY_WORLD.character.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
