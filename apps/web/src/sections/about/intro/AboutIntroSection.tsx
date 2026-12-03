import Image from "next/image";
import Link from "next/link";
import DotField from "@/components/dot-field/DotField";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { CAREER_CHAPTERS, HOW_I_WORK, SKILL_GROUPS } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export function AboutIntroSection() {
  return (
    <RevealOnScroll delay={0.05}>
      <section
        className="relative overflow-hidden border-b border-border"
        aria-labelledby="about-intro-heading"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
              About
            </p>
            <h1
              id="about-intro-heading"
              className="mt-4 font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
            >
              A frontend eye with full-stack responsibility.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {`I'm Jose, a senior full-stack engineer based in the Philippines. I started in design and
            moved into engineering, which still shapes how I approach products today. I've been
            building software since 2016 and work with clients internationally.`}
            </p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              Born February 19, 1995 · Based in {SITE.locationShort}
            </p>
          </div>
          <figure className="relative aspect-[4/5] overflow-hidden border border-border/60 bg-muted">
            <Image
              src="/images/hero/headshot.png"
              alt="Portrait of Jose Adrian Buctuanon against a deep green wall"
              fill
              priority
              className="object-cover [filter:saturate(0.92)_sepia(0.14)_contrast(1.03)]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-multiply dark:mix-blend-screen"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.6'/></svg>\")",
              }}
              aria-hidden
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border/50 bg-background/85 px-4 py-2 backdrop-blur-sm dark:bg-background/70">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                Jose Adrian Buctuanon
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                Cebu, PH
              </span>
            </figcaption>
          </figure>
        </div>
        <DotField
          dotRadius={2}
          dotSpacing={19}
          bulgeStrength={79}
          glowRadius={50}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={100}
          cursorForce={0}
          gradientFrom="#515151"
          style={{ position: "absolute", inset: 0, opacity: 0.3 }}
        />
      </section>
    </RevealOnScroll>
  );
}

export function AboutPhilosophySection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-labelledby="philosophy-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 id="philosophy-heading" className="sr-only">
            Philosophy and expertise
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="bg-muted/50 p-8 sm:p-10">
              <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
                Bridging code and conversion.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {
                  "I connect polished interfaces with the systems behind them—Shopify, CMS setups, SaaS platforms, and custom software—so the product works in production, not only in demos."
                }
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Performance", "UX rigor", "Scalability"].map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            <article className="flex flex-col items-center justify-center bg-foreground p-10 text-center text-background">
              <p className="font-sans text-6xl font-semibold tracking-tight sm:text-7xl">
                {`${SITE.experienceYears}+`}
              </p>
              <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-background/60">
                Years shipping production software
              </p>
            </article>

            <article className="bg-muted/50 p-8 sm:p-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                02
              </p>
              <h3 className="text-xl font-semibold tracking-tight">Speed first.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {
                  "Performance is a product decision. I remove unnecessary weight, keep interfaces responsive, and align technical choices with business goals."
                }
              </p>
            </article>

            <article className="relative overflow-hidden bg-brand-ink p-8 text-brand-clean sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage: "url(/images/brand/croc-texture-dark.jpg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                aria-hidden
              />
              <div className="relative">
                <h3 className="text-xl font-semibold tracking-tight">Modern stack mastery.</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-clean/70">
                  {
                    "Next.js, TypeScript, Tailwind, Node, and thoughtful integrations are the foundation of how I ship durable product systems."
                  }
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export function AboutCareerSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-labelledby="career-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <h2 id="career-heading" className="text-3xl font-semibold tracking-tight">
              Career story
            </h2>
          </div>
          <ol className="space-y-8 lg:col-span-8">
            {CAREER_CHAPTERS.map((chapter, i) => (
              <li key={chapter.title} className="border-t border-border pt-6">
                <p className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{chapter.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {chapter.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export function AboutHowIWorkSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <h2 id="how-heading" className="text-3xl font-semibold tracking-tight">
              How I work
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {HOW_I_WORK.map((principle, i) => (
              <li key={principle} className="border border-border p-5">
                <p className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-base font-medium">{principle}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export function AboutSkillsSection() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border" aria-labelledby="skills-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 id="skills-heading" className="text-3xl font-semibold tracking-tight">
            Skills
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}

export function AboutClosingSection() {
  return (
    <RevealOnScroll>
      <section
        className="bg-foreground py-20 text-center text-background"
        aria-labelledby="about-cta"
      >
        <div className="mx-auto max-w-3xl px-4">
          <h2 id="about-cta" className="font-display text-3xl tracking-tight sm:text-4xl">
            Need someone who can think through the product and build it?
          </h2>
          <p className="mt-4 text-background/65">
            Start a conversation —{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
              {SITE.email}
            </a>
          </p>
          <Link
            href={ROUTES.inquire}
            className="mt-8 inline-flex h-12 items-center bg-background px-6 font-mono text-xs uppercase tracking-[0.14em] text-foreground"
          >
            {"Let's build"}
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}
