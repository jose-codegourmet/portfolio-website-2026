"use client";

import { Menu, Monitor, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/button/Button";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll/RevealOnScroll";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/sheet/Sheet";
import { NAV_LINKS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme, type ThemeMode } from "@/store/slices/themeSlice";

type HeaderProps = { className?: string; defaultMobileOpen?: boolean };

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Auto", icon: Monitor },
];

function ThemeToggle({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  return (
    <fieldset
      className={cn(
        "m-0 flex h-11 items-center gap-0.5 rounded-sm border border-border p-0.5",
        className,
      )}
    >
      <legend className="sr-only">Theme</legend>
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center rounded-sm px-2 text-xs transition-colors",
              active
                ? "bg-brand-signal text-brand-ink"
                : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => dispatch(setTheme(value))}
            aria-label={label}
            aria-pressed={active}
            title={label}
          >
            <Icon className="size-3.5" />
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </fieldset>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.home}
      className={cn(
        "font-mono text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-70",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      {SITE.shortName}
    </Link>
  );
}

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center gap-1", className)} aria-label="Main">
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "relative px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={active ? "page" : undefined}
          >
            {link.label}
            {active ? (
              <span className="absolute inset-x-3 -bottom-0.5 h-px bg-brand-signal" aria-hidden />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function HeaderActions({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <ThemeToggle />
      <Link
        href={ROUTES.inquire}
        onClick={onNavigate}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 rounded-none bg-foreground px-4 text-xs font-medium uppercase tracking-[0.12em] text-background hover:bg-foreground/90",
        )}
      >
        Let&apos;s build
      </Link>
    </div>
  );
}

function Header({ className, defaultMobileOpen = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(defaultMobileOpen);

  return (
    <header
      data-slot="header"
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md",
        className,
      )}
    >
      <RevealOnScroll delay={0.05}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />
          <NavLinks className="hidden lg:flex" />
          <HeaderActions className="hidden lg:flex" />

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-11")}
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full max-w-sm border-l border-border bg-background"
              >
                <SheetHeader>
                  <SheetTitle className="font-mono text-sm">{SITE.shortName}</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-8 px-4 pb-8">
                  <NavLinks
                    className="flex-col items-start gap-2 [&_a]:px-0 [&_a]:text-2xl [&_a]:normal-case [&_a]:tracking-tight"
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <Link
                    href={ROUTES.inquire}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-12 w-full rounded-none bg-foreground text-background",
                    )}
                  >
                    Start a conversation
                  </Link>
                  <p className="font-mono text-xs text-muted-foreground">{SITE.availability}</p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </RevealOnScroll>
    </header>
  );
}

export { NAV_LINKS } from "@/constants/navigation";
export { Header, ThemeToggle };
