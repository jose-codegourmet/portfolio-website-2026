"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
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

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: SITE.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const localTime = useLocalTime();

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
          className="absolute inset-0 z-10 bg-gradient-to-b from-background/10 via-transparent to-background/85 dark:from-background/40 dark:to-background/95"
          aria-hidden
        />

        <div className="relative z-20 flex h-full flex-col justify-between px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/80"
            >
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              {`${SITE.locationShort} · ${SITE.availability}`}
            </motion.p>
            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/60 sm:block"
            >
              {localTime ? `${localTime} GMT+8` : "GMT+8"}
            </motion.p>
          </div>

          <div className="max-w-5xl">
            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground/70"
            >
              01 / {SITE.role} — 2026
            </motion.p>
            <motion.div
              initial={reducedMotion ? undefined : { scaleX: 0 }}
              animate={reducedMotion ? undefined : { scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
              className="mt-4 h-px w-24 origin-left bg-foreground/40"
              aria-hidden
            />

            <h1 id="hero-heading" className="mt-6 leading-[0.9] tracking-[-0.04em] text-foreground">
              <motion.span
                className="block font-sans text-[clamp(3.25rem,11vw,9.5rem)] font-semibold uppercase"
                initial={enter.hidden}
                animate={enter.visible}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                Jose Adrian
              </motion.span>
              <motion.span
                className="block font-display text-[clamp(3.25rem,11vw,9.5rem)] italic"
                initial={enter.hidden}
                animate={enter.visible}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                Buctuanon
                <span className="text-accent not-italic" aria-hidden>
                  .
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl"
            >
              <span className="bg-accent px-1.5 py-0.5 text-accent-foreground">Real</span> products.
              Real systems. A real developer — building useful products, AI-enabled systems, and
              high-performance web experiences.
            </motion.p>

            <motion.div
              initial={enter.hidden}
              animate={enter.visible}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap gap-3"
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
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="absolute bottom-10 right-4 z-20 hidden flex-col items-center gap-2 sm:bottom-12 sm:right-6 lg:right-8 md:flex"
          aria-hidden
        >
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground/60">
            Scroll
          </span>
          <div className="h-8 w-px bg-foreground/40" />
        </motion.div>
      </ScrollVideoScrub>
    </section>
  );
}
