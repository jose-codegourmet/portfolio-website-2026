"use client";

import Link from "next/link";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import { NAV_LINKS } from "@/constants/navigation";
import { FEATURED_PROJECTS } from "@/constants/portfolio-content";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme, type ThemeMode } from "@/store/slices/themeSlice";

type FooterProps = { className?: string };

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "GitHub", href: SITE.github },
  { label: "Email", href: `mailto:${SITE.email}` },
] as const;

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Auto" },
];

function FooterThemeSelector() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  return (
    <fieldset className="m-0 flex items-center gap-1 border-0 p-0">
      <legend className="sr-only">Theme</legend>
      {THEME_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={cn(
            "h-9 px-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] transition-colors",
            mode === value
              ? "bg-brand-signal text-brand-ink"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => dispatch(setTheme(value))}
          aria-label={label}
          aria-pressed={mode === value}
        >
          {label}
        </button>
      ))}
    </fieldset>
  );
}

function Footer({ className }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <RevealOnScroll>
      <footer
        data-slot="footer"
        className={cn("mt-auto border-t border-border bg-muted/40", className)}
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            <div className="space-y-4 lg:col-span-1">
              <p className="font-mono text-sm font-medium tracking-tight">{SITE.shortName}</p>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Dedicated to building useful digital products through technical precision and
                product judgment.
              </p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
                {SITE.location}
              </p>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Work
              </h3>
              <ul className="space-y-2">
                {FEATURED_PROJECTS.slice(0, 4).map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={ROUTES.project(project.slug)}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Navigate
              </h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Connect
              </h3>
              <ul className="space-y-2">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground">
              © {year} {SITE.name}. {SITE.tagline}
            </p>
            <FooterThemeSelector />
          </div>
        </div>
      </footer>
    </RevealOnScroll>
  );
}

export { Footer };
