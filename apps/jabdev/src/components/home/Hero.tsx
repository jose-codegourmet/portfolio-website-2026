"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";
import { Arrow, Emo } from "../ui/Glyph";

const ROT_WORDS = ["developer", "designer", "builder", "engineer", "visionary"];
const clockFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Manila",
});

function Clock() {
  const [time, setTime] = useState("GMT+8");
  useEffect(() => {
    const tick = () => setTime(`${clockFmt.format(new Date())} GMT+8`);
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);
  return <span id="clock">{time}</span>;
}

/** Cycles the last word of the headline, resizing its box to each word. */
function RotatingWord() {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    let i = 0;
    const fit = (w: Element | null) => {
      if (w) el.style.width = `${w.getBoundingClientRect().width}px`;
    };
    fit(el.firstElementChild);
    const onResize = () => {
      el.style.width = "";
      fit(el.lastElementChild);
    };
    window.addEventListener("resize", onResize);
    const t = window.setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % ROT_WORDS.length;
      const old = el.lastElementChild;
      const next = document.createElement("span");
      next.className = "rot-w enter";
      next.textContent = ROT_WORDS[i];
      el.appendChild(next);
      fit(next);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          next.classList.remove("enter");
          old?.classList.add("leave");
        }),
      );
      window.setTimeout(() => old?.remove(), 260);
    }, 1600);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <>
      <span className="rot" ref={box} aria-hidden="true">
        <span className="rot-w">developer</span>
      </span>
      <span className="sr">developer, designer, builder, engineer and visionary</span>
    </>
  );
}

/** Rotating text ring; spins faster while hovered or focused. */
function Ring() {
  const rot = useRef<SVGGElement>(null);
  const target = useRef(14);
  useEffect(() => {
    const g = rot.current;
    if (!g || prefersReducedMotion()) return;
    let angle = 0;
    let speed = 14;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (target.current - speed) * Math.min(1, dt * 4);
      angle = (angle + speed * dt) % 360;
      g.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const fast = () => {
    target.current = 90;
  };
  const slow = () => {
    target.current = 14;
  };
  return (
    <a
      className="ring"
      href="#inquire"
      id="ring"
      aria-label="Start a conversation"
      onPointerEnter={fast}
      onPointerLeave={slow}
      onFocus={fast}
      onBlur={slow}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="ring-path" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <g id="ring-rot" ref={rot} style={{ transformOrigin: "50px 50px" }}>
          <text>
            <textPath href="#ring-path" textLength="250" lengthAdjust="spacing">
              Available for the right team ✳ Cebu GMT+8 ✳{" "}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="core">
        <Arrow />
      </span>
    </a>
  );
}

/** Phones: a light, static Jose + Johnny under the hero copy (no fixed layer, no GSAP). */
function HeroCast() {
  return (
    <div className="hero-cast">
      {/* biome-ignore lint/performance/noImgElement: small static cutout sized by CSS */}
      <img
        className="hc-jose"
        src="/jab-fall.m.webp"
        width={560}
        height={685}
        alt=""
        aria-hidden="true"
      />
      {/* biome-ignore lint/performance/noImgElement: small static cutout sized by CSS */}
      <img
        className="hc-johnny"
        src="/johnny-fall.m.webp"
        width={420}
        height={297}
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}

/** Phones have no hover, so the cast's speech bubbles are always out (above the copy, tappable). */
function HeroCastTips() {
  return (
    <div className="hero-cast-tips">
      <Link className="cast-bubble hc-tip hc-tip-jose" href="/about">
        About Jab
        <i className="cast-go" aria-hidden="true">
          <Arrow />
        </i>
      </Link>
      <Link
        className="cast-bubble hc-tip hc-tip-johnny"
        href="/johnny"
        aria-label="Arf arf: Johnny's story"
      >
        Arf arf
        <i className="cast-go" aria-hidden="true">
          <Arrow />
        </i>
      </Link>
    </div>
  );
}

export function Hero() {
  const mobile = useIsMobile();
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="intro">
          <p className="intro-who">
            <b>Jose Adrian Buctuanon</b> <span className="muted">Senior Full-Stack Engineer</span>
          </p>
          <div className="intro-pills">
            <span className="pill pill-line">
              <i className="dot" aria-hidden="true" />
              Available for the right team
            </span>
            <span className="pill pill-line">
              Cebu, PH · <Clock />
            </span>
          </div>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <h1 className="disp" id="hero-h">
              <span className="ln">
                Real products. <Emo e="1f4bb" />
              </span>
              <span className="ln ind">
                Real systems. <Emo e="2699_fe0f" />
              </span>
              <span className="ln">
                A real <RotatingWord />
                <span className="sig">.</span> <Emo e="1f9e0" />
              </span>
            </h1>
            <div className="hero-row">
              <div className="hero-row-main">
                <p className="say">
                  Building useful products <Emo e="1f6e0_fe0f" />, AI-enabled systems{" "}
                  <Emo e="1f916" />, and high-performance web experiences <Emo e="26a1" /> since
                  2016.
                </p>
                <div className="links">
                  <a className="pill pill-lg pill-solid" href="#work">
                    View selected work <Arrow />
                  </a>
                  <a className="pill pill-lg pill-line" href="#inquire">
                    Start a conversation
                  </a>
                </div>
              </div>
              <Ring />
            </div>
          </div>
        </div>
      </div>
      {mobile ? <HeroCast /> : null}
      {mobile ? <HeroCastTips /> : null}
    </section>
  );
}
