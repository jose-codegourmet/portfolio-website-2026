import Image from "next/image";
import Link from "next/link";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { ROUTES } from "@/constants/routes";

export function PointOfViewSection() {
  return (
    <section className="border-b border-border" aria-labelledby="pov-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:col-span-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            <ScrollReveal>01 / Point of view</ScrollReveal>
          </p>
          <h2
            id="pov-heading"
            className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] tracking-tight"
          >
            <ScrollFloat>
              Software is easier to generate. Useful software is still difficult to build.
            </ScrollFloat>
          </h2>
        </div>
        <div className="space-y-6 lg:col-span-5">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            <ScrollReveal>
              AI can generate more software than ever. The difficult part is still deciding what
              deserves to be built, making it usable, and keeping it reliable after launch.
            </ScrollReveal>
          </p>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            <ScrollReveal>
              I bring product judgment together with engineering depth—so teams get systems people
              can actually use, not just interfaces that look finished.
            </ScrollReveal>
          </p>
          <Link
            href={ROUTES.about}
            className="inline-flex font-mono text-xs uppercase tracking-[0.14em] text-foreground underline-offset-4 hover:underline"
          >
            About how I work →
          </Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-muted lg:col-span-3">
          <Image
            src="/images/work/chatsi/01.jpg"
            alt="Selected product interface from recent work"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 25vw"
          />
        </div>
      </div>
    </section>
  );
}
