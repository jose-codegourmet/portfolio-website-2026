"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { Emo } from "../ui/Glyph";
import { GlyphText } from "../ui/GlyphText";
import { SocialLinks } from "../ui/Socials";

/** Contact footer shown under every page. */
export function InquireSection() {
  const mail = useRef<HTMLAnchorElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy email");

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
      <div className="wrap">
        <figure className="inq-figure">
          <div className="rig" role="img" aria-label="Jose Adrian's character waving hello">
            {/* biome-ignore lint/performance/noImgElement: two layers of one rig, animated by CSS */}
            <img className="rig-body" src="/wave-rig.webp" width={900} height={1232} alt="" />
            {/* biome-ignore lint/performance/noImgElement: two layers of one rig, animated by CSS */}
            <img className="rig-arm" src="/wave-rig.webp" width={900} height={1232} alt="" />
          </div>
          <span className="inq-hi">
            Hi there! <Emo e="1f44b" />
          </span>
        </figure>
        <h2 className="inq-h" id="inq-h" aria-label="Let's talk">
          <GlyphText as="span" className="inq-hw" id="inq-hw" text="let's talk" aria-hidden />
        </h2>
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
        <div className="inq-row2">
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
        </div>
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
