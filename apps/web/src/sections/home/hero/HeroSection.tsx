"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { buttonVariants } from "@/components/button/Button";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

const ScrollVideoScrub = dynamic(
  () =>
    import("@/components/motion/scroll-video-scrub/ScrollVideoScrub").then(
      (m) => m.ScrollVideoScrub,
    ),
  { ssr: false },
);

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const enter = reducedMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
      };

  return (
    <section aria-labelledby="hero-heading" className="relative">
      <ScrollVideoScrub className="bg-background">
        <div
          className="absolute inset-0 z-10 bg-gradient-to-b from-background/20 via-transparent to-background/80 dark:from-background/50 dark:to-background/95"
          aria-hidden
        />

        <div className="relative z-20 flex h-full flex-col justify-between px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex items-start justify-between">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/80">
              {`${SITE.locationShort} · ${SITE.availability}`}
            </p>
          </div>

          <div className="mx-auto max-w-5xl text-center">
            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70"
            >
              Senior full-stack engineer
            </motion.p>

            <h1
              id="hero-heading"
              className="font-sans text-[clamp(3.5rem,14vw,10rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-foreground"
            >
              <motion.span
                className="block"
                initial={enter.hidden}
                animate={enter.visible}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                Jose Adrian
              </motion.span>
              <motion.span
                className="block"
                initial={enter.hidden}
                animate={enter.visible}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                Buctuanon
              </motion.span>
            </h1>

            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl"
            >
              Building useful products, AI-enabled systems, and high-performance web experiences.
            </motion.p>

            <motion.div
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <Link
                href={ROUTES.work}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-none bg-foreground px-5 text-xs font-medium uppercase tracking-[0.14em] text-background hover:bg-foreground/90",
                  "w-full sm:w-auto",
                )}
              >
                View selected work
              </Link>
              <Link
                href={ROUTES.inquire}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-none border-foreground/40 bg-background/70 px-5 text-xs font-medium uppercase tracking-[0.14em] backdrop-blur-sm",
                  "w-full sm:w-auto",
                )}
              >
                Start a conversation
                <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground/60">
              Scroll
            </span>
            <div className="h-8 w-px bg-foreground/40" />
          </motion.div>
        </div>
      </ScrollVideoScrub>
    </section>
  );
}
