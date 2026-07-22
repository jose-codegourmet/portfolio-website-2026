"use client";

import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/button/Button";
import { LetsTalkBadge } from "@/components/lets-talk-badge/LetsTalkBadge";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

const FaultyTerminal = dynamic(() => import("./FaultyTerminal"), { ssr: false });

export function HeroSection() {
  return (
    <RevealOnScroll delay={0.05}>
      <section
        className="relative overflow-hidden border-b border-border"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 z-0 opacity-20" aria-hidden>
          <FaultyTerminal
            scale={3}
            gridMul={[2, 1]}
            digitSize={3}
            timeScale={1}
            pause={false}
            scanlineIntensity={1}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={0.8}
            chromaticAberration={0}
            dither={0}
            curvature={0.38}
            mouseReact
            mouseStrength={0.8}
            pageLoadAnimation={false}
            brightness={1}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
            <div className="order-last lg:order-first">
              <p className="mb-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                {`${SITE.locationShort} · ${SITE.availability}`}
              </p>
              <h1
                id="hero-heading"
                className="font-sans text-[clamp(3rem,12vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-foreground"
              >
                Jose Adrian
                <br />
                Buctuanon
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Senior full-stack engineer building useful products, AI-enabled systems, and
                high-performance web experiences.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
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
                    "h-12 rounded-none border-foreground/30 px-5 text-xs font-medium uppercase tracking-[0.14em]",
                    "w-full sm:w-auto",
                  )}
                >
                  Start a conversation
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="relative order-first w-full sm:w-64 lg:order-last lg:w-full">
              <div className="relative aspect-square sm:aspect-[2/3] overflow-hidden rounded-[10%]  sm:rounded-full">
                <Image
                  src="/images/hero/headshot.png"
                  alt="Portrait of Jose Adrian Buctuanon"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 256px, 360px"
                  priority
                />
              </div>
              <LetsTalkBadge className="absolute -bottom-2 -right-2 size-16 sm:-bottom-3 sm:-right-3 sm:size-20 lg:-bottom-4 lg:-right-4 lg:size-24" />
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
