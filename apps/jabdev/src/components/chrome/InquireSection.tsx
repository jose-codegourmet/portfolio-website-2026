"use client";

import { useEffect, useRef, useState } from "react";
import { GREETINGS, nextGreeting } from "@/data/greetings";
import { EMAIL } from "@/data/site";
import { CONTACT_VOXELS } from "@/data/voxels";
import { prefersReducedMotion } from "@/lib/motion";
import { VoxelField } from "../effects/VoxelField";
import { Reveal } from "../motion/Reveal";
import { Emo } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";
import { SocialLinks } from "../ui/Socials";
import { RiveWave } from "./RiveWave";

/** Contact footer shown under every page. */
export function InquireSection() {
  const mail = useRef<HTMLAnchorElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const [greet, setGreet] = useState({ n: 0, i: 0 });

  useEffect(() => {
    const el = mail.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const copy = () => {
    const done = (t: string) => {
      setCopyLabel(t);
      window.setTimeout(() => setCopyLabel("Copy email"), 2000);
    };
    const fallback = () => {
      const el = mail.current;
      const sel = window.getSelection();
      if (!el || !sel) return;
      const r = document.createRange();
      r.selectNodeContents(el);
      sel.removeAllRanges();
      sel.addRange(r);
      done("Selected, press ⌘C");
    };
    navigator.clipboard?.writeText(EMAIL).then(() => done("Copied"), fallback) ?? fallback();
  };

  return (
    <section className="inq x" id="inquire" aria-labelledby="inq-h">
      <VoxelField layout={CONTACT_VOXELS} />
      <div className="wrap">
        <figure className="inq-figure">
          <button
            type="button"
            className="rig-btn"
            aria-label="Say hi to Jose"
            onClick={() => setGreet((g) => nextGreeting(g))}
          >
            <RiveWave expression={GREETINGS[greet.i][1]} />
          </button>
          <span className="inq-hi" role="status">
            <span key={greet.n} className="inq-hi-t">
              {GREETINGS[greet.i][0]}
            </span>{" "}
            <Emo e="1f44b" />
          </span>
        </figure>
        <Reveal mask>
          <h2 className="inq-h" id="inq-h" aria-label="Let's talk">
            <GlyphText as="span" className="inq-hw" id="inq-hw" text="let's talk" aria-hidden />
          </h2>
        </Reveal>
        <a
          className="big-mail"
          id="email"
          href={`mailto:${EMAIL}`}
          aria-label={`Email ${EMAIL}`}
          ref={mail}
        >
          <span className="bm-l">
            jose<span className="bm-at">@</span>
          </span>
          <br />
          <span className="bm-l">
            codegourmet<span className="bm-dot">.</span>
            <span className="bm-tld">io</span>
          </span>
        </a>
        <Reveal className="inq-row2" delay={0.1}>
          <div className="open">
            <p className="open-h">I&apos;m open to</p>
            <div className="open-pills">
              <span className="pill pill-line">Full-time roles</span>
              <span className="pill pill-line">Contract projects</span>
              <span className="pill pill-line">Product collaboration</span>
              <span className="pill pill-line">Technical consulting</span>
            </div>
          </div>
          <div className="acts">
            <button className="pill pill-lg pill-signal" type="button" id="copy" onClick={copy}>
              {copyLabel}
            </button>
            <a
              className="pill pill-lg pill-line"
              href="https://joseadrianbuctuanon.dev/inquire"
              target="_blank"
              rel="noopener"
            >
              Inquiry form ↗
            </a>
          </div>
          <div className="socials">
            <SocialLinks large />
          </div>
        </Reveal>
        <div className="grid foot muted">
          <span>© 2026 JAB.DEV</span>
          <span>Cebu · GMT+8</span>
          <span />
          <span style={{ textAlign: "right" }}>
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </div>
    </section>
  );
}
