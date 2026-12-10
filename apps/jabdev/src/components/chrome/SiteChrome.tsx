"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { EMAIL, NAV } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { Glyph } from "../ui/Glyph";
import { SocialLinks } from "../ui/Socials";
import { FaceDialog } from "./FaceDialog";
import { MenuFace } from "./MenuFace";

/** Header, fullscreen menu, avatar dialog, and the page-level html classes they drive. */
export function SiteChrome() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [faceOpen, setFaceOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const avatar = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuWasOpen = useRef(false);

  const closeFace = useCallback(() => setFaceOpen(false), []);

  /* scroll through Lenis when it runs (it is off for reduced motion) */
  const lenis = useLenis();
  const scrollToY = useCallback(
    (top: number, immediate = false) => {
      if (lenis) lenis.scrollTo(top, { immediate, force: true });
      else
        window.scrollTo({
          top,
          behavior: immediate || prefersReducedMotion() ? "instant" : "smooth",
        });
    },
    [lenis],
  );

  /* freeze the page while the menu or the avatar dialog is open */
  useEffect(() => {
    if (!lenis) return;
    if (menuOpen || faceOpen) lenis.stop();
    else lenis.start();
  }, [lenis, menuOpen, faceOpen]);

  /* html.route-page on every page but home */
  useEffect(() => {
    document.documentElement.classList.toggle("route-page", pathname !== "/");
  }, [pathname]);

  /* new pages open at the very top (Next would stop at <main>, under the header spacer);
     back/forward keeps the browser's restored position */
  const popped = useRef(false);
  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const firstPath = useRef(true);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every navigation
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;
    const r = requestAnimationFrame(() => scrollToY(0, true));
    return () => cancelAnimationFrame(r);
  }, [pathname]);

  /* header becomes a glass island once you scroll */
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-check after each navigation
  useEffect(() => {
    const root = document.documentElement;
    const check = () => root.classList.toggle("scrolled", window.scrollY > 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  /* same-page hash links scroll smoothly and clear the sticky header */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href") ?? "";
      if (id.length < 2) return;
      const target = id === "#top" ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const head = header.current?.offsetHeight ?? 0;
      const y = id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - head + 1;
      scrollToY(y);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollToY]);

  /* menu: random left offsets each time it opens, focus handling, Escape + Tab trap */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", menuOpen);
    const m = menu.current;
    if (!m) return;
    if (!menuOpen) {
      if (menuWasOpen.current) burger.current?.focus({ preventScroll: true });
      menuWasOpen.current = false;
      return;
    }
    menuWasOpen.current = true;
    const shuffle = () => {
      const meta = m.querySelector(".menu-meta");
      if (meta) {
        m.style.setProperty(
          "--mmh",
          `${Math.round(m.getBoundingClientRect().bottom - meta.getBoundingClientRect().top)}px`,
        );
      }
      const lis = [...m.querySelectorAll<HTMLLIElement>(".menu-links li")];
      const face = m.querySelector<HTMLElement>(".menu-face");
      const nav = m.querySelector("nav");
      const limit =
        (face?.offsetParent
          ? face.getBoundingClientRect().left
          : (nav?.getBoundingClientRect().right ?? window.innerWidth)) - 24;
      const cap = Math.min(window.innerWidth * 0.16, 260);
      let prev = -1;
      for (const li of lis) {
        const first = li.firstElementChild;
        if (!first) continue;
        const room = Math.max(
          0,
          limit -
            (first.getBoundingClientRect().right -
              Number.parseFloat(getComputedStyle(li).paddingLeft || "0")),
        );
        let r = Math.random();
        while (Math.abs(r - prev) < 0.25 && lis.length > 1) r = Math.random();
        prev = r;
        li.style.setProperty("--off", `${Math.round(r * Math.min(room, cap))}px`);
      }
    };
    const raf = requestAnimationFrame(shuffle);
    const ft = window.setTimeout(
      () => m.querySelector<HTMLElement>(".menu-links a")?.focus({ preventScroll: true }),
      150,
    );
    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.classList.contains("face-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
      }
      if (e.key === "Tab") {
        const f = [burger.current, ...m.querySelectorAll<HTMLElement>("a")].filter(Boolean);
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1]?.focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0]?.focus();
        }
      }
    };
    window.addEventListener("resize", shuffle);
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(ft);
      window.removeEventListener("resize", shuffle);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /* the wordmark goes home (and closes the menu); on home it scrolls to the top */
  const onHome = (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollToY(0);
    }
  };

  return (
    <>
      <header className="top" ref={header}>
        <div className="wrap">
          <div className="mark">
            <button
              className="mark-btn"
              type="button"
              id="face-open"
              aria-haspopup="dialog"
              aria-label="Open Jose's avatar"
              ref={avatar}
              onClick={() => setFaceOpen(true)}
            >
              {/* biome-ignore lint/performance/noImgElement: tiny avatar sized by CSS */}
              <img className="mark-av" src="/avatar.webp" width={192} height={192} alt="" />
            </button>
            <Link className="mark-home" href="/" aria-label="JAB.DEV home" onClick={onHome}>
              <span className="mark-t" aria-hidden="true">
                jab
                <span className="mark-dot" />
                <b>dev</b>
              </span>
            </Link>
          </div>
          <div className="top-actions">
            <Link
              className="pill pill-signal"
              href="/inquire"
              data-burst
              onClick={() => setMenuOpen(false)}
            >
              Let&apos;s build it
            </Link>
            <button
              className="pill pill-ghost burger"
              type="button"
              id="burger"
              aria-expanded={menuOpen}
              aria-controls="menu"
              ref={burger}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="sr">{menuOpen ? "Close" : "Menu"}</span>
              <span className="bars" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={menuOpen ? "menu open" : "menu"}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!menuOpen}
        data-lenis-prevent
        ref={menu}
      >
        <div className="wrap">
          <nav aria-label="Primary">
            <ul className="menu-links">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-label={l.label} onClick={() => setMenuOpen(false)}>
                    <span className="w">
                      {[...l.label].map((c, i) => (
                        <span
                          // biome-ignore lint/suspicious/noArrayIndexKey: letters of a fixed label
                          key={i}
                          className="ch"
                          style={{ "--i": i } as CSSProperties}
                          aria-hidden="true"
                        >
                          {c}
                        </span>
                      ))}
                    </span>
                    <span className="mg" aria-hidden="true">
                      <Glyph name={l.glyph} />
                    </span>
                    <span className="b">{l.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <MenuFace open={menuOpen} />
          </nav>
          <div className="menu-meta">
            {/* mobile only: compact contact card (the big face is desktop-only) */}
            <div className="mm-card">
              <span className="mm-face" aria-hidden="true">
                {/* biome-ignore lint/performance/noImgElement: tiny lazy avatar, hidden on desktop */}
                <img src="/menu-face.m.webp" width={640} height={640} alt="" loading="lazy" />
              </span>
              <span className="mm-who">
                <span className="mm-status">
                  <i className="mm-dot" aria-hidden="true" />
                  Available for the right team
                </span>
                <span className="mm-where">Cebu, Philippines · GMT+8</span>
              </span>
            </div>
            <a className="mm-mail" id="menu-mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <div className="mm-acts">
              <span className="pill pill-line mm-pill">
                <i className="mm-dot" aria-hidden="true" />
                Available
              </span>
              <span className="pill pill-line mm-pill">Cebu · GMT+8</span>
              <SocialLinks />
              <Link
                className="pill pill-signal"
                href="/inquire"
                data-burst
                onClick={() => setMenuOpen(false)}
              >
                Let&apos;s build it
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FaceDialog open={faceOpen} onClose={closeFace} trigger={avatar} />
    </>
  );
}
