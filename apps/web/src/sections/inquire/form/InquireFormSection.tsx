"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/button/Button";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { INQUIRE_REASONS } from "@/constants/portfolio-content";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export function InquireHeroSection() {
  return (
    <RevealOnScroll delay={0.05}>
      <div className="mb-10">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
          Contact / Collaboration
        </p>
        <h1 className="mt-4 font-sans text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
          Inquire about your next project.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {
            "Whether you're hiring for a senior role, starting a product from scratch, or optimizing an existing system—reach out below to start the conversation."
          }
        </p>
      </div>
    </RevealOnScroll>
  );
}

export function InquireFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState<string>("contract");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <RevealOnScroll>
        <div className="border border-border bg-muted/40 p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Thanks—your message is in.</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            I&apos;ll review the details and reply by email. You can also write directly to{" "}
            <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </RevealOnScroll>
    );
  }

  return (
    <RevealOnScroll>
      <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Your name
            </span>
            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              className="w-full border-0 border-b border-border bg-transparent py-3 text-base outline-none transition-colors focus:border-foreground"
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Email address
            </span>
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className="w-full border-0 border-b border-border bg-transparent py-3 text-base outline-none transition-colors focus:border-foreground"
            />
          </label>
        </div>

        <fieldset>
          <legend className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
            I&apos;m interested in
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {INQUIRE_REASONS.map((reason) => (
              <button
                key={reason.value}
                type="button"
                onClick={() => setInterest(reason.value)}
                aria-pressed={interest === reason.value}
                className={cn(
                  "h-10 rounded-full border px-4 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors",
                  interest === reason.value
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {reason.label}
              </button>
            ))}
          </div>
          <input type="hidden" name="interest" value={interest} />
        </fieldset>

        <label className="block space-y-2">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
            Project details
          </span>
          <textarea
            required
            name="details"
            rows={4}
            className="w-full resize-y border-0 border-b border-border bg-transparent py-3 text-base outline-none transition-colors focus:border-foreground"
          />
        </label>

        <Button
          type="submit"
          className="h-12 rounded-none bg-foreground px-6 text-xs font-medium uppercase tracking-[0.14em] text-background hover:bg-foreground/90"
        >
          Send inquiry
          <ArrowRight className="size-4" />
        </Button>
        <p className="font-mono text-[0.7rem] text-muted-foreground">
          This form currently confirms locally. For now, email{" "}
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
            {SITE.email}
          </a>{" "}
          for a guaranteed reply.
        </p>
      </form>
    </RevealOnScroll>
  );
}

export function InquireSidebarSection() {
  return (
    <RevealOnScroll>
      <aside className="space-y-8">
        <div className="flex items-start gap-3 border border-border bg-muted/40 p-4">
          <span className="mt-0.5 inline-flex size-6 items-center justify-center border border-border font-mono text-[0.6rem]">
            ▶
          </span>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
            {"Average response time: < 24h"}
          </p>
        </div>

        <div>
          <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
            Reach out directly
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:underline hover:underline-offset-4">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:underline-offset-4"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:underline-offset-4"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="relative overflow-hidden border border-border bg-muted/50 p-6">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Location
          </p>
          <p className="mt-3 text-lg font-semibold tracking-tight">{SITE.locationShort}</p>
          <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Available worldwide
          </p>
        </div>

        <blockquote className="bg-foreground p-6 text-background">
          <p className="font-display text-4xl leading-none text-background/40">&ldquo;</p>
          <p className="mt-2 text-sm leading-relaxed">
            {
              "Clear thinking, solid engineering, and software people can actually use—not just demos that look finished."
            }
          </p>
          <footer className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-background/55">
            Positioning
          </footer>
        </blockquote>
      </aside>
    </RevealOnScroll>
  );
}

export function InquirePartnershipSection() {
  return (
    <RevealOnScroll>
      <section className="border-t border-border" aria-labelledby="partnership-heading">
        <div className="mx-auto grid max-w-7xl gap-0 lg:grid-cols-2">
          <div className="relative min-h-[280px] bg-muted lg:min-h-[360px]">
            {/* decorative plate */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage: "url(/images/brand/croc-hero.jpg)",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
              aria-hidden
            />
          </div>
          <div className="bg-muted/40 px-6 py-12 sm:px-10 lg:py-16">
            <h2 id="partnership-heading" className="text-3xl font-semibold tracking-tight">
              Built for performance
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {
                "Every inquiry is treated as the start of a partnership. I focus on technical precision and product judgment so your digital experience holds up after launch."
              }
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Technical audits included on relevant projects",
                "Growth-focused product strategy",
                "End-to-end execution",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={`mailto:${SITE.email}`}
              className="mt-8 inline-flex font-mono text-xs uppercase tracking-[0.14em] underline-offset-4 hover:underline"
            >
              Email directly →
            </Link>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
