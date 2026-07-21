import Image from "next/image";
import Link from "next/link";
import { ScrollFloat } from "@/components/motion/scroll-float/ScrollFloat";
import { ScrollReveal } from "@/components/motion/scroll-reveal/ScrollReveal";
import { CAREER_CHAPTERS, HOW_I_WORK, SKILL_GROUPS } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

export function AboutIntroSection() {
  return (
    <section className="border-b border-border" aria-labelledby="about-intro-heading">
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
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src="/images/about/workspace.jpg"
            alt="Jose working at a multi-monitor desk setup"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}

export function AboutPhilosophySection() {
  return (
    <section className="border-b border-border" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 id="philosophy-heading" className="sr-only">
          Philosophy and expertise
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="bg-muted/50 p-8 sm:p-10">
            <h3 className="font-display text-2xl tracking-tight sm:text-3xl">
              <ScrollFloat>Bridging code and conversion.</ScrollFloat>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <ScrollReveal>
                {
                  "I connect polished interfaces with the systems behind them—Shopify, CMS setups, SaaS platforms, and custom software—so the product works in production, not only in demos."
                }
              </ScrollReveal>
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
              <ScrollFloat>{`${SITE.experienceYears}+`}</ScrollFloat>
            </p>
            <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-background/60">
              <ScrollReveal>Years shipping production software</ScrollReveal>
            </p>
          </article>

          <article className="bg-muted/50 p-8 sm:p-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              <ScrollReveal>02</ScrollReveal>
            </p>
            <h3 className="text-xl font-semibold tracking-tight">
              <ScrollFloat>Speed first.</ScrollFloat>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              <ScrollReveal>
                {
                  "Performance is a product decision. I remove unnecessary weight, keep interfaces responsive, and align technical choices with business goals."
                }
              </ScrollReveal>
            </p>
          </article>

          <article className="relative overflow-hidden bg-brand-ink p-8 text-brand-clean sm:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage: "url(/images/brand/hero-signal-dark.svg)",
                backgroundSize: "cover",
              }}
              aria-hidden
            />
            <div className="relative">
              <h3 className="text-xl font-semibold tracking-tight">
                <ScrollFloat>Modern stack mastery.</ScrollFloat>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-clean/70">
                <ScrollReveal>
                  {
                    "Next.js, TypeScript, Tailwind, Node, and thoughtful integrations are the foundation of how I ship durable product systems."
                  }
                </ScrollReveal>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function AboutCareerSection() {
  return (
    <section className="border-b border-border" aria-labelledby="career-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-4">
          <h2 id="career-heading" className="text-3xl font-semibold tracking-tight">
            <ScrollFloat>Career story</ScrollFloat>
          </h2>
        </div>
        <ol className="space-y-8 lg:col-span-8">
          {CAREER_CHAPTERS.map((chapter, i) => (
            <li key={chapter.title} className="border-t border-border pt-6">
              <p className="font-mono text-xs text-muted-foreground">
                <ScrollReveal>{String(i + 1).padStart(2, "0")}</ScrollReveal>
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                <ScrollFloat>{chapter.title}</ScrollFloat>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                <ScrollReveal>{chapter.body}</ScrollReveal>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutHowIWorkSection() {
  return (
    <section className="border-b border-border" aria-labelledby="how-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-4">
          <h2 id="how-heading" className="text-3xl font-semibold tracking-tight">
            <ScrollFloat>How I work</ScrollFloat>
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {HOW_I_WORK.map((principle, i) => (
            <li key={principle} className="border border-border p-5">
              <p className="font-mono text-xs text-muted-foreground">
                <ScrollReveal>{String(i + 1).padStart(2, "0")}</ScrollReveal>
              </p>
              <p className="mt-2 text-base font-medium">
                <ScrollReveal>{principle}</ScrollReveal>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutSkillsSection() {
  return (
    <section className="border-b border-border" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 id="skills-heading" className="text-3xl font-semibold tracking-tight">
          <ScrollFloat>Skills</ScrollFloat>
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                <ScrollFloat>{group.title}</ScrollFloat>
              </h3>
              <ul className="mt-4 space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-sm">
                    <ScrollReveal>{skill}</ScrollReveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutClosingSection() {
  return (
    <section
      className="bg-foreground py-20 text-center text-background"
      aria-labelledby="about-cta"
    >
      <div className="mx-auto max-w-3xl px-4">
        <h2 id="about-cta" className="font-display text-3xl tracking-tight sm:text-4xl">
          <ScrollFloat>Need someone who can think through the product and build it?</ScrollFloat>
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
  );
}
