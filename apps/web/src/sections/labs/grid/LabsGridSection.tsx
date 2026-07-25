import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/badge/Badge";
import { buttonVariants } from "@/components/button/Button";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { LABS } from "@/constants/labs-content";
import { cn } from "@/lib/utils";

export function LabsGridSection() {
  return (
    <section className="border-b border-border" aria-labelledby="labs-grid-heading">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            Templates
          </p>
          <h2
            id="labs-grid-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Ship the first version faster.
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {LABS.map((lab, index) => (
            <RevealOnScroll key={lab.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col border border-border bg-background">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={lab.image}
                    alt={`${lab.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-out-jab)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {lab.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{lab.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {lab.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {lab.stack.map((technology) => (
                      <Badge
                        key={technology}
                        variant="outline"
                        className="rounded-none font-mono text-[0.65rem] uppercase tracking-[0.08em]"
                      >
                        {technology}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={lab.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ variant: "default", size: "lg" }),
                        "rounded-none font-mono text-[0.7rem] uppercase tracking-[0.12em]",
                      )}
                    >
                      Live demo <ExternalLink aria-hidden="true" />
                    </Link>
                    <Link
                      href={lab.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "rounded-none font-mono text-[0.7rem] uppercase tracking-[0.12em]",
                      )}
                    >
                      GitHub <ExternalLink aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
