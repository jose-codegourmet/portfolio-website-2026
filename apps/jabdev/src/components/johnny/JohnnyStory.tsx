"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { FaceDialog, type Persona } from "../chrome/FaceDialog";
import { Arrow, Glyph } from "../ui/Glyph";
import { Pic } from "../ui/Pic";
import { ArcHello } from "./ArcHello";
import { cv, Lit, Rise } from "./Lit";
import { Signature } from "./Signature";

const IMG = "/johnny";

/** Johnny in the big lime circle. He only speaks dog, and each bark gets its own face. */
const JOHNNY: Persona = {
  name: "Johnny",
  src: `${IMG}/face/base.webp`,
  width: 900,
  height: 900,
  alt: "Johnny as a Pixar-style dachshund with little angel wings, smiling",
  intro: "Arf arf!",
  lines: [
    ["Arf arf!?", "wow"],
    ["Bark bark!!", "bark"],
    ["Arf??", "tilt"],
    ["Bark bark??", "tilt"],
    ["Arf arf arf!!", "bark"],
    ["Bark!?", "wow"],
    ["Arf!!", "tongue"],
    ["Bark bark bark!?", "wow"],
    ["Arf arf??", "tilt"],
    ["Bark!!", "bark"],
    ["Arf arf!", "tongue"],
  ],
  variants: ["bark", "tilt", "wow", "tongue"],
  variantSrc: (v) => `${IMG}/face/${v}.webp`,
  hint: "Move around, then boop me",
  className: "face-johnny",
};

/** A drifting voxel that pops in (and out) at its beat. Near = big and sharp, far = small and soft. */
function Vox({
  n,
  at,
  out,
  w,
  r,
  far,
  slow,
  style,
}: {
  n: string;
  at: [number, number];
  out?: [number, number];
  w: number;
  r: number;
  far?: boolean;
  slow?: boolean;
  style: CSSProperties;
}) {
  const v: Record<string, number | string> = {
    "--a": at[0],
    "--b": at[1],
    "--w": `${w}px`,
    "--r": `${r}deg`,
  };
  if (out) {
    v["--c"] = out[0];
    v["--d"] = out[1];
  }
  return (
    <div
      className={["jn-vx", far ? "far" : "", slow ? "slow" : ""].filter(Boolean).join(" ")}
      style={{ ...cv(v), ...style }}
      aria-hidden="true"
    >
      {/* biome-ignore lint/performance/noImgElement: small decorative voxel sized by CSS */}
      <img src={`/vox/${n}.webp`} alt="" width={256} height={256} loading="lazy" />
    </div>
  );
}

/** Johnny with his wings (and, by default, his halo). */
function Angel({ alt, halo = true }: { alt: string; halo?: boolean }) {
  return (
    <>
      {halo ? <span className="jn-halo" aria-hidden="true" /> : null}
      <Pic src={`${IMG}/angel.webp`} alt={alt} width={1000} height={720} loading="lazy" />
    </>
  );
}

function Photo({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) {
  return (
    <Pic className="jn-img" src={`${IMG}/${src}.webp`} alt={alt} decoding="async" style={style} />
  );
}

/**
 * Johnny's page: his own story, told by him. Every chapter pins for a few screens and is
 * scrubbed by scroll (one --p per chapter, 0-1); elements read their slice of it from --a/--b
 * (in) and --c/--d (out). Without JS or with reduced motion it reads as a plain stacked page.
 */
export function JohnnyStory() {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [faceOpen, setFaceOpen] = useState(false);
  const closeFace = useCallback(() => setFaceOpen(false), []);
  const avatar = useRef<HTMLButtonElement>(null);
  /* the circle grows out of whichever Johnny was clicked (header avatar or the hero) */
  const origin = useRef<HTMLButtonElement | null>(null);
  const openFace = (e: React.MouseEvent<HTMLButtonElement>) => {
    origin.current = e.currentTarget;
    setFaceOpen(true);
  };
  const lenis = useLenis();

  /* the hero badge jumps to the first chapter of the story */
  const toStory = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = e.currentTarget.closest("section")?.nextElementSibling as HTMLElement | null;
    if (!next) return;
    const y = next.getBoundingClientRect().top + window.scrollY;
    if (lenis) lenis.scrollTo(y, { immediate: prefersReducedMotion() });
    else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  /* the wordmark only lives on /johnny, so it takes you back to the start of the story */
  const toTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, { immediate: prefersReducedMotion() });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  /* freeze the story while Johnny's circle is open */
  useEffect(() => {
    if (!lenis) return;
    if (faceOpen) lenis.stop();
    else lenis.start();
  }, [lenis, faceOpen]);

  /* this route swaps the site header and contact footer for Johnny's own */
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("route-johnny");
    return () => html.classList.remove("route-johnny");
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion()) setLive(true);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!live || !el) return;
    const secs = [...el.querySelectorAll<HTMLElement>("[data-pin]")];
    const scrubs = [...el.querySelectorAll<HTMLVideoElement>("video[data-scrub]")].map((v) => ({
      v,
      sec: v.closest<HTMLElement>("[data-pin]"),
      from: Number(v.dataset.from ?? 0),
      to: Number(v.dataset.to ?? 1),
    }));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        const total = r.height - vh;
        const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        s.style.setProperty("--p", p.toFixed(4));
      }
      for (const { v, sec, from, to } of scrubs) {
        if (!sec || !v.duration) continue;
        const p = Number(sec.style.getPropertyValue("--p") || 0);
        const k = Math.min(1, Math.max(0, (p - from) / (to - from)));
        const t = k * (v.duration - 0.05);
        if (Math.abs(v.currentTime - t) > 0.02) v.currentTime = t;
      }
      const max = document.documentElement.scrollHeight - vh;
      el.style.setProperty("--gp", (max > 0 ? window.scrollY / max : 0).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    for (const { v } of scrubs) v.addEventListener("loadedmetadata", onScroll);
    const near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const v = scrubs.find((x) => x.sec === e.target)?.v;
          if (v && v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
          near.unobserve(e.target);
        }
      },
      { rootMargin: "150% 0px" },
    );
    for (const { sec } of scrubs) if (sec) near.observe(sec);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      for (const { v } of scrubs) v.removeEventListener("loadedmetadata", onScroll);
      near.disconnect();
    };
  }, [live]);

  return (
    <main id="page" className={live ? "jn jn-live" : "jn"} ref={root} tabIndex={-1}>
      <div className="jn-progress" aria-hidden="true">
        <i />
      </div>

      <header className="jn-top">
        <div className="jn-bar">
          <div className="jn-mark">
            <button
              className="jn-mark-av"
              type="button"
              aria-haspopup="dialog"
              aria-label="Open Johnny's avatar"
              ref={avatar}
              onClick={openFace}
            >
              {/* biome-ignore lint/performance/noImgElement: tiny avatar sized by CSS */}
              <img src={`${IMG}/angel.m.webp`} alt="" width={560} height={403} />
            </button>
            <Link href="/johnny" aria-label="Johnny, back to the top" onClick={toTop}>
              johnny
            </Link>
          </div>
          <Link className="pill pill-signal" href="/">
            Back home <Arrow />
          </Link>
        </div>
      </header>

      {/* hello */}
      <section className="jn-ch jn-lime jn-hello x" data-pin style={cv({ "--len": 2 })}>
        <div className="jn-stage">
          <Vox
            n="bone"
            at={[-1, 0]}
            out={[0.6, 0.8]}
            w={120}
            r={-12}
            slow
            style={{ left: "5%", bottom: "8%" }}
          />
          <Vox
            n="sparkle"
            at={[-1, 0]}
            out={[0.5, 0.7]}
            w={84}
            r={10}
            style={{ right: "7%", top: "44%" }}
          />
          <div className="wrap jn-hi">
            <h1
              className="jn-hi-title jn-f"
              style={cv({ "--a": -1, "--b": 0, "--c": 0.24, "--d": 0.44 })}
            >
              <span className="sr">Hi, my name is Johnny.</span>
              <ArcHello />
              <Signature className="jn-hi-sig" />
            </h1>
            <div className="jn-hi-film">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={`${IMG}/catch-poster.webp`}
                aria-label="My human throws the ball, I catch it mid-air and bring it back"
              >
                <source
                  src={`${IMG}/video/catch.m.mp4`}
                  type="video/mp4"
                  media="(max-width: 759px)"
                />
                <source src={`${IMG}/video/catch.mp4`} type="video/mp4" />
              </video>
            </div>
            <Lit
              as="p"
              className="jn-say jn-hi-say"
              from={-0.5}
              to={-0.2}
              exit={[0.22, 0.42]}
              parts={["My human didn't know a thing about dogs. So I'm telling this one."]}
            />
          </div>
          <button
            className="ring jn-hi-ring"
            type="button"
            onClick={toStory}
            aria-label="Scroll down to my story"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <path id="jn-hi-ring-path" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <g className="jn-ring-rot">
                <text>
                  <textPath href="#jn-hi-ring-path" textLength="250" lengthAdjust="spacing">
                    Scroll down ✳ Scroll down ✳{" "}
                  </textPath>
                </text>
              </g>
            </svg>
            <span className="core">
              <Arrow />
            </span>
          </button>
        </div>
      </section>

      {/* the arrival */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 2.6 })}>
        <div className="jn-stage">
          <div className="wrap jn-cols">
            <div className="jn-c7 jn-col jn-left">
              <Lit
                className="disp jn-lg"
                from={0}
                to={0.4}
                parts={["I showed up when my human wasn't", { hl: "okay" }, { sig: true }]}
              />
              <Lit
                as="p"
                className="jn-say"
                from={0.42}
                to={0.8}
                parts={[
                  "My human had no idea how to feed me, train me, or what a harness was. I didn't care.",
                  { glyph: "flower" },
                ]}
              />
            </div>
            <div className="jn-c5r jn-grid2">
              <div
                className="jn-tile jn-fly jn-h30"
                style={cv({
                  "--a": 0.05,
                  "--b": 0.25,
                  "--dx": "60vw",
                  "--dy": "-20vh",
                  "--rot": -3,
                  "--rr": 30,
                })}
              >
                <Photo src="johnny-bed" alt="Me as a puppy, belly-up on a round fluffy bed" />
              </div>
              <div
                className="jn-tile jn-fly jn-h30 jn-down"
                style={cv({
                  "--a": 0.2,
                  "--b": 0.4,
                  "--dx": "60vw",
                  "--dy": "30vh",
                  "--rot": 2,
                  "--rr": -25,
                })}
              >
                <Photo src="johnny-hawaii" alt="Me as a puppy in a Hawaiian shirt" />
              </div>
              <div
                className="jn-tile jn-fly jn-h30"
                style={cv({
                  "--a": 0.4,
                  "--b": 0.6,
                  "--dx": "60vw",
                  "--dy": "40vh",
                  "--rot": 2,
                  "--rr": 20,
                })}
              >
                <Photo src="johnny-leash" alt="Me, tiny, on a leash with my tongue out" />
              </div>
              <div
                className="jn-tile jn-fly jn-h30 jn-up"
                style={cv({
                  "--a": 0.56,
                  "--b": 0.76,
                  "--dx": "60vw",
                  "--dy": "-30vh",
                  "--rot": -2,
                  "--rr": -20,
                })}
              >
                <Photo src="johnny-closeup2" alt="Me under a chair, looking at the camera" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the look */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 2 })}>
        <div className="jn-stage jn-bottom">
          <div
            className="jn-zm jn-fill"
            style={cv({ "--a": 0, "--b": 0.55, "--s0": 0.3, "--s1": 1 })}
          >
            <Photo
              src="johnny-closeup"
              alt="Me looking up with big eyes"
              style={{ objectPosition: "center 40%" }}
            />
          </div>
          <div className="jn-fill jn-shade" />
          <div className="wrap jn-above">
            <Lit
              className="disp jn-xl jn-narrow"
              from={0.5}
              to={0.9}
              parts={[
                "I looked up like my human",
                { hl: "had it all figured out" },
                { sig: true },
                { glyph: "spark" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* learning to be needed */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 2.6 })}>
        <div className="jn-stage">
          <Vox
            n="coffee"
            at={[0.04, 0.16]}
            out={[0.34, 0.42]}
            w={130}
            r={-8}
            style={{ right: "9%", top: "12%" }}
          />
          <Vox
            n="bolt"
            at={[0.62, 0.74]}
            w={110}
            r={12}
            slow
            style={{ right: "5%", bottom: "6%" }}
          />
          <div className="wrap jn-col jn-tight">
            <div className="jn-brow">
              <h2
                className="disp jn-mega jn-fly"
                style={cv({ "--a": 0, "--b": 0.16, "--dx": "-70vw" })}
              >
                Breakfast<span className="sig">.</span>
              </h2>
              <p className="jn-say jn-f" style={cv({ "--a": 0.1, "--b": 0.22 })}>
                I needed breakfast, so my human woke up on time.
              </p>
            </div>
            <div className="jn-brow jn-end">
              <p className="jn-say jn-f jn-right" style={cv({ "--a": 0.36, "--b": 0.48 })}>
                I needed walks, so we went outside.
              </p>
              <h2
                className="disp jn-mega jn-fly"
                style={cv({ "--a": 0.26, "--b": 0.42, "--dx": "70vw" })}
              >
                Walks<span className="sig">.</span>
              </h2>
            </div>
            <div className="jn-brow">
              <h2 className="disp jn-mega">
                <Rise a={0.52} b={0.66}>
                  <span className="jn-hl">Better</span>
                  <span className="sig">.</span>
                </Rise>
              </h2>
              <p className="jn-say jn-f" style={cv({ "--a": 0.62, "--b": 0.74 })}>
                Somewhere in there, my human started getting better. You&apos;re welcome.
              </p>
              <div
                className="jn-tile jn-zm jn-hotdog"
                style={cv({ "--a": 0.72, "--b": 0.88, "--s0": 0, "--s1": 1, "--rr": -30 })}
              >
                <Photo src="johnny-hotdog" alt="Me in a hotdog costume" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* a son */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 4.8 })}>
        <div className="jn-stage">
          <div className="jn-bgl jn-breathe jn-f" style={cv({ "--a": 0.31, "--b": 0.384 })}>
            <Photo src="johnny-chest" alt="Me asleep on my human's chest" />
            <div className="jn-fill jn-shade-soft" />
          </div>
          <Vox
            n="heart"
            at={[0.248, 0.31]}
            out={[0.372, 0.422]}
            w={150}
            r={12}
            slow
            style={{ right: "10%", top: "16%" }}
          />
          <div className="wrap jn-center jn-stack jn-above">
            <h2 className="disp jn-xl">
              <Rise a={0} b={0.05} c={0.186} d={0.229}>
                People said
              </Rise>
              <Rise a={0.025} b={0.074} c={0.192} d={0.236}>
                <span className="jn-strike" style={cv({ "--a": 0.099, "--b": 0.161 })}>
                  &ldquo;it&apos;s just a dog.&rdquo;
                  <span className="jn-sx" style={cv({ "--a": 0.099, "--b": 0.161 })} />
                </span>
              </Rise>
            </h2>
            <h2 className="disp jn-mega">
              <Rise a={0.223} b={0.285} c={0.384} d={0.435}>
                I was
              </Rise>
              <Rise a={0.248} b={0.31} c={0.391} d={0.44}>
                <span className="jn-hl">a son</span>
                <span className="sig">.</span>
              </Rise>
            </h2>
            <div className="jn-col jn-mid jn-candle">
              <h2 className="disp jn-xl">
                <Rise a={0.446} b={0.508} c={0.64} d={0.72}>
                  One year<span className="sig">.</span>
                </Rise>
                <Rise a={0.484} b={0.546} c={0.645} d={0.725}>
                  One candle<span className="sig">.</span>
                </Rise>
              </h2>
            </div>
          </div>
          <div
            className="jn-screen-dim"
            style={cv({ "--c": 0.62, "--d": 0.9 })}
            aria-hidden="true"
          />
          <div
            className="jn-screen"
            style={cv({ "--a": 0.53, "--b": 0.6, "--c": 0.62, "--d": 0.94 })}
          >
            <video
              src={`${IMG}/video/cake1.mp4`}
              poster={`${IMG}/johnny-cake1.webp`}
              data-scrub
              data-from="0.6"
              data-to="1"
              muted
              playsInline
              preload="none"
              aria-label="My first birthday: the JOHNNY cake and its number 1 candle"
            />
          </div>
        </div>
      </section>

      {/* the goodbye */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 3.6 })}>
        <div className="jn-stage">
          <svg
            className="jn-flood"
            style={cv({ "--a": 0.48, "--b": 0.66 })}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <use href="#g-burst" />
          </svg>
          <Vox n="sparkle" at={[0.74, 0.84]} w={120} r={-10} style={{ left: "9%", top: "18%" }} />
          <Vox
            n="heart"
            at={[0.78, 0.88]}
            w={90}
            r={14}
            far
            slow
            style={{ right: "11%", bottom: "14%" }}
          />
          <div className="wrap jn-center jn-stack jn-above">
            <div className="jn-col jn-mid">
              <h2 className="disp jn-xl">
                <Rise a={0} b={0.07} c={0.28} d={0.34}>
                  I had to leave
                </Rise>
                <Rise a={0.03} b={0.1} c={0.29} d={0.35}>
                  after a year<span className="sig">.</span>
                </Rise>
              </h2>
              <div className="jn-pair">
                <div
                  className="jn-tile jn-f jn-last"
                  style={cv({ "--a": 0.08, "--b": 0.18, "--c": 0.34, "--d": 0.42 })}
                >
                  <div className="jn-gray" style={cv({ "--a": 0.2, "--b": 0.32 })}>
                    <Photo src="johnny-last" alt="My last video, tongue out" />
                  </div>
                </div>
                <div
                  className="jn-tile jn-f jn-last"
                  style={cv({ "--a": 0.14, "--b": 0.26, "--c": 0.36, "--d": 0.44 })}
                >
                  <div className="jn-gray" style={cv({ "--a": 0.22, "--b": 0.34 })}>
                    <Photo src="johnny-away" alt="Me turned away from the camera" />
                  </div>
                </div>
              </div>
            </div>
            <h2 className="disp jn-xl">
              <Rise a={0.36} b={0.44} c={0.5} d={0.56}>
                Nobody was
              </Rise>
              <Rise a={0.39} b={0.47} c={0.51} d={0.57}>
                ready<span className="sig">.</span>
              </Rise>
            </h2>
            <div className="jn-angel">
              <div
                className="jn-johnny jn-fly jn-rise"
                style={cv({ "--a": 0.64, "--b": 0.8, "--dy": "70vh", "--rot": -6 })}
              >
                <Angel alt="Me, drawn as a 3D cartoon with angel wings and a halo, leaping upward" />
              </div>
              <h2 className="disp jn-xl">
                <Rise a={0.8} b={0.88}>
                  So I got
                </Rise>
                <Rise a={0.84} b={0.92}>
                  my wings{" "}
                  <span className="emo emo-g" aria-hidden="true">
                    <Glyph name="spark" />
                  </span>
                </Rise>
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* my brothers */}
      <section className="jn-ch x jn-lime" data-pin style={cv({ "--len": 2.4 })}>
        <div className="jn-stage">
          <div className="wrap jn-cols">
            <div className="jn-c6 jn-col jn-left">
              <Lit
                className="disp jn-xl"
                from={0}
                to={0.7}
                parts={["My mom had two more. Tommy & Jerry", { sig: true }, { glyph: "dots" }]}
              />
              <p className="jn-say jn-f" style={cv({ "--a": 0.6, "--b": 0.72 })}>
                My little brothers. I sent them down right after I left, so my human wouldn&apos;t
                be alone.
              </p>
            </div>
            <div className="jn-c6r jn-grid2 jn-rel">
              <div className="jn-johnny jn-f jn-watch" style={cv({ "--a": 0.72, "--b": 0.86 })}>
                <Angel alt="Me with wings and a halo, watching over my brothers" />
              </div>
              <div
                className="jn-tile jn-fly jn-h56"
                style={cv({ "--a": 0.05, "--b": 0.22, "--dy": "60vh" })}
              >
                <div className="jn-gray" style={cv({ "--a": 0.36, "--b": 0.52 })}>
                  <Photo src="johnny-holding" alt="My human holding me in 2022" />
                </div>
              </div>
              <div
                className="jn-tile jn-fly jn-h56"
                style={cv({ "--a": 0.36, "--b": 0.52, "--dy": "60vh" })}
              >
                <Photo
                  src="twopups"
                  alt="My human holding Tommy and Jerry as puppies, one in each arm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* the pack */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 2.8 })}>
        <div className="jn-stage">
          <div
            className="jn-johnny jn-fly jn-peek"
            style={cv({ "--a": 0.86, "--b": 0.96, "--dy": "-50vh" })}
          >
            <Angel alt="Me peeking in upside down" halo={false} />
          </div>
          <Vox
            n="heart"
            at={[0.74, 0.84]}
            w={110}
            r={-10}
            slow
            style={{ right: "6%", top: "22%" }}
          />
          <div className="wrap jn-col jn-gap-md">
            <div className="jn-col jn-harry">
              <h2 className="disp jn-md">
                Harry was supposed to{" "}
                <span className="jn-strike">
                  leave
                  <span className="jn-sx" style={cv({ "--a": 0.14, "--b": 0.24 })} />
                </span>{" "}
                <span className="jn-hl jn-f jn-inline" style={cv({ "--a": 0.24, "--b": 0.32 })}>
                  stay
                </span>
                <span className="sig">.</span>
              </h2>
              <p className="jn-say jn-f" style={cv({ "--a": 0.28, "--b": 0.38 })}>
                My brothers said no. Now he&apos;s pack.
              </p>
            </div>
            <div className="jn-pack">
              {[
                {
                  n: "Tommy",
                  src: "tommy",
                  meta: "Black and tan, 4",
                  alt: "Tommy on a camo cot with a rope bone",
                  a: 0.36,
                  rot: -2,
                  rr: -14,
                },
                {
                  n: "Jerry",
                  src: "jerry",
                  meta: "Red, 4",
                  alt: "Jerry in an orange tiger-stripe harness",
                  a: 0.44,
                  rot: 1,
                  rr: 12,
                },
                {
                  n: "Harry",
                  src: "harry",
                  meta: "Adopted",
                  alt: "Harry belly-up on red and grey tiles",
                  a: 0.52,
                  rot: -1,
                  rr: -10,
                },
              ].map((d) => (
                <article
                  key={d.n}
                  className="jn-card jn-fly"
                  style={cv({
                    "--a": d.a,
                    "--b": d.a + 0.16,
                    "--dy": "80vh",
                    "--rot": d.rot,
                    "--rr": d.rr,
                  })}
                >
                  <div className="jn-card-ph">
                    <Photo src={d.src} alt={d.alt} />
                  </div>
                  <div className="jn-card-meta">
                    <h3 className="disp">{d.n}</h3>
                    <p>{d.meta}</p>
                  </div>
                </article>
              ))}
            </div>
            <h2 className="disp jn-lg jn-right">
              <Rise a={0.72} b={0.84}>
                Three down there. <span className="jn-hl">One up here</span>
                <span className="sig">.</span>
              </Rise>
            </h2>
          </div>
        </div>
      </section>

      {/* the halo */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 3 })}>
        <div className="jn-stage">
          <Vox n="sparkle" at={[0.7, 0.82]} w={120} r={10} style={{ right: "5%", top: "12%" }} />
          <div className="wrap jn-cols">
            <div className="jn-c5 jn-stack">
              <Lit
                className="disp jn-lg"
                from={0}
                to={0.3}
                exit={[0.38, 0.46]}
                parts={[
                  "At their first birthday, there was a cake for",
                  { hl: "me" },
                  "too",
                  { sig: true },
                ]}
              />
              <h2 className="disp jn-xl">
                <Rise a={0.46} b={0.56}>
                  Candle
                </Rise>
                <Rise a={0.5} b={0.6}>
                  number
                </Rise>
                <Rise a={0.54} b={0.64}>
                  <span className="jn-hl">two</span>
                  <span className="sig">.</span>{" "}
                  <span className="emo emo-g" aria-hidden="true">
                    <Glyph name="burst" />
                  </span>
                </Rise>
              </h2>
            </div>
            <div className="jn-c7r jn-tile jn-f jn-cakes" style={cv({ "--a": 0, "--b": 0.08 })}>
              <div
                className="jn-zm jn-fill jn-cake-zoom"
                style={cv({ "--a": 0.26, "--b": 0.66, "--s0": 1, "--s1": 4.6 })}
              >
                <Photo
                  src="cakes"
                  alt="Birthday cakes for me (candle 2, with a halo), Jerry, Tommy, Harry and Loki"
                />
              </div>
              <div
                className="jn-zm jn-orb"
                style={cv({ "--a": 0.66, "--b": 0.82, "--s0": 0, "--s1": 1 })}
              >
                <Angel alt="Me with wings" halo={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* still here */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 2.6 })}>
        <div className="jn-stage">
          <Vox n="heart" at={[0.6, 0.72]} w={140} r={-12} slow style={{ left: "7%", top: "14%" }} />
          <Vox
            n="sparkle"
            at={[0.64, 0.76]}
            w={90}
            r={10}
            far
            style={{ right: "9%", bottom: "16%" }}
          />
          <div className="wrap jn-center jn-stack">
            <Lit
              className="disp jn-lg jn-measure"
              from={0}
              to={0.42}
              exit={[0.5, 0.56]}
              parts={[
                "I was only down there for a year. I taught my human how to care for something. Then I made sure",
                { hl: "that never stopped" },
                { sig: true },
              ]}
            />
            <div className="jn-col jn-mid">
              <div className="jn-f" style={cv({ "--a": 0.56, "--b": 0.64 })}>
                <h2
                  className="disp jn-zm jn-name"
                  style={cv({ "--a": 0.56, "--b": 0.74, "--s0": 0.4, "--s1": 1 })}
                >
                  Johnny
                </h2>
              </div>
              <p className="jn-say jn-f" style={cv({ "--a": 0.7, "--b": 0.8 })}>
                2021 to 2022. Still the first candle they light.
              </p>
              <div className="jn-avatars jn-f" style={cv({ "--a": 0.8, "--b": 0.92 })}>
                <div>
                  <span className="jn-av jn-av-johnny">
                    {/* biome-ignore lint/performance/noImgElement: tiny avatar sized by CSS */}
                    <img
                      src={`${IMG}/angel.m.webp`}
                      alt=""
                      width={560}
                      height={403}
                      loading="lazy"
                    />
                  </span>
                  Johnny
                </div>
                {[
                  { n: "Tommy", src: "tommy", pos: "40% 40%" },
                  { n: "Jerry", src: "jerry", pos: "center 20%" },
                  { n: "Harry", src: "harry", pos: "20% 30%" },
                ].map((d) => (
                  <div key={d.n}>
                    <span className="jn-av">
                      <Photo src={d.src} alt="" style={{ objectPosition: d.pos }} />
                    </span>
                    {d.n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* enough yap */}
      <section className="jn-ch x" data-pin style={cv({ "--len": 1.6 })}>
        <div className="jn-stage">
          <Vox n="heart" at={[0.1, 0.3]} w={120} r={-8} style={{ left: "6%", top: "14%" }} />
          <Vox
            n="sparkle"
            at={[0.2, 0.4]}
            w={90}
            r={14}
            far
            slow
            style={{ right: "8%", top: "12%" }}
          />
          <div className="wrap jn-cols">
            <div
              className="jn-c5 jn-johnny jn-zm"
              style={cv({ "--a": 0.05, "--b": 0.3, "--s0": 0.4, "--s1": 1, "--rr": 20 })}
            >
              <Angel alt="Me with wings and a halo" />
            </div>
            <div className="jn-c7r jn-col">
              <div
                className="jn-bubble jn-zm"
                style={cv({ "--a": 0.2, "--b": 0.45, "--s0": 0.6, "--s1": 1 })}
              >
                <Lit
                  className="disp jn-xl"
                  from={0.3}
                  to={0.62}
                  parts={[
                    "Enough yap",
                    { sig: true },
                    "Take me back to my",
                    { hl: "owner" },
                    { sig: true },
                  ]}
                />
              </div>
              <div className="jn-acts jn-f" style={cv({ "--a": 0.62, "--b": 0.76 })}>
                <Link className="pill pill-lg pill-signal" href="/">
                  Take me home <Arrow />
                </Link>
                <Link className="ring jn-ring" href="/" aria-label="Take me home">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <defs>
                      <path
                        id="jn-ring-path"
                        d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
                      />
                    </defs>
                    <g className="jn-ring-rot">
                      <text>
                        <textPath href="#jn-ring-path" textLength="250" lengthAdjust="spacing">
                          Back to my owner ✳ jab.dev ✳{" "}
                        </textPath>
                      </text>
                    </g>
                  </svg>
                  <span className="core">
                    <Arrow />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FaceDialog open={faceOpen} onClose={closeFace} trigger={origin} who={JOHNNY} />
    </main>
  );
}
