"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/data/site";
import type { GlyphName } from "@/lib/glyphs";
import { Arrow, Glyph } from "../ui/Glyph";

type Opt = readonly [label: string, glyph: GlyphName];

/** Each reason sets the question and the choices of the details step. */
const REASONS: readonly { label: string; glyph: GlyphName; ask: string; opts: readonly Opt[] }[] = [
  {
    label: "Full-time role",
    glyph: "clover",
    ask: "What does the team need?",
    opts: [
      ["Frontend engineering", "tri"],
      ["Full-stack engineering", "cross"],
      ["AI features", "orbit"],
      ["Design systems", "sqcirc"],
      ["Technical leadership", "rays"],
    ],
  },
  {
    label: "Contract project",
    glyph: "cross",
    ask: "What are you building?",
    opts: [
      ["A new product", "burst"],
      ["A website", "globe"],
      ["An online store", "dots"],
      ["AI or automation", "orbit"],
      ["Fixes to an existing system", "circsq"],
    ],
  },
  {
    label: "Product collaboration",
    glyph: "flower",
    ask: "Where do I fit in?",
    opts: [
      ["Building the first version", "burst"],
      ["Design and frontend", "pinwheel"],
      ["AI features", "orbit"],
      ["Technical direction", "rays"],
      ["Scaling what exists", "arcs"],
    ],
  },
  {
    label: "Technical consulting",
    glyph: "rays",
    ask: "What do you need a second opinion on?",
    opts: [
      ["Architecture", "sqcirc"],
      ["Performance", "tri"],
      ["A code audit", "ddd"],
      ["Choosing a stack", "dots"],
      ["AI strategy", "orbit"],
    ],
  },
  { label: "Something else", glyph: "spark", ask: "What can I help with?", opts: [] },
];

const STEPS = ["Reason", "Details", "You", "Send"] as const;

/** Four-step inquiry. The last step composes an email in the visitor's mail app; nothing is sent from the site. */
export function InquireWizard() {
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState<number | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const [other, setOther] = useState(false);
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  // Move focus into each new step, but leave it alone on first load.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs once per step change
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    box.current?.querySelector<HTMLElement>("[data-focus]")?.focus();
  }, [step]);

  const go = (n: number) => {
    setErr("");
    setNote("");
    setStep(n);
  };

  const r = REASONS[reason ?? 1];
  const subject = `${r.label} inquiry from ${name.trim()}`;
  // "Something else" has no choices, so its text box is always open.
  const open = other || r.opts.length === 0;
  const summary = [picks.join(", "), open ? details.trim() : ""].filter(Boolean).join("\n\n");
  const body = `${summary}\n\n${name.trim()}\n${mail.trim()}`;
  const toggle = (l: string) => {
    setErr("");
    setPicks((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));
  };

  const next = () => {
    if (step === 0) {
      if (reason === null) return setErr("Pick one to continue.");
    } else if (step === 1) {
      if (open && !details.trim())
        return setErr(
          r.opts.length ? "Tell me what the other thing is." : "Add a few details first.",
        );
      if (!open && !picks.length) return setErr("Pick at least one to continue.");
    } else if (step === 2) {
      if (!name.trim() || !/^\S+@\S+\.\S+$/.test(mail.trim()))
        return setErr("Add your name and a valid email.");
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setNote("Your email app should open with the message ready to send.");
      return;
    }
    go(step + 1);
  };

  const copy = () => {
    const text = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;
    navigator.clipboard?.writeText(text).then(
      () => setNote(`Copied. Paste it into an email to ${EMAIL}.`),
      () => setNote(`Copying failed. Email ${EMAIL} directly.`),
    );
  };

  return (
    <form
      className="iw-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
    >
      <div className="iw-top">
        <div className="iw-prog">
          <span>
            Step {step + 1} of {STEPS.length} · {STEPS[step]}
          </span>
          <ol className="iw-bar" aria-hidden="true">
            {STEPS.map((s, i) => (
              <li key={s} className={i <= step ? "on" : undefined} />
            ))}
          </ol>
        </div>
        <p className="iw-fast">
          <i className="dot" aria-hidden="true" />
          Reply within 24 hours
        </p>
      </div>

      <div className="iw-step" key={step} ref={box}>
        {step === 0 ? (
          <>
            <h1 className="iw-q">What are you reaching out about?</h1>
            <div className="iw-opts">
              {REASONS.map((x, i) => (
                <button
                  key={x.label}
                  type="button"
                  className="iw-opt"
                  aria-pressed={reason === i}
                  onClick={() => {
                    if (reason !== i) {
                      setPicks([]);
                      setOther(false);
                    }
                    setReason(i);
                    go(1);
                  }}
                >
                  <span className="iw-g">
                    <Glyph name={x.glyph} />
                  </span>
                  {x.label}
                </button>
              ))}
            </div>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <h1 className="iw-q">{r.ask}</h1>
            {r.opts.length ? (
              <div className="iw-opts">
                {r.opts.map(([l, g], i) => (
                  <button
                    key={l}
                    type="button"
                    className="iw-opt"
                    aria-pressed={picks.includes(l)}
                    data-focus={i === 0 ? "" : undefined}
                    onClick={() => toggle(l)}
                  >
                    <span className="iw-g">
                      <Glyph name={g} />
                    </span>
                    {l}
                  </button>
                ))}
                <button
                  type="button"
                  className="iw-opt"
                  aria-pressed={other}
                  aria-expanded={other}
                  onClick={() => {
                    setErr("");
                    setOther(!other);
                  }}
                >
                  <span className="iw-g">
                    <Glyph name="spark" />
                  </span>
                  Other
                </button>
              </div>
            ) : null}
            {open ? (
              <label className="iw-f iw-other">
                <span>
                  {r.opts.length ? "What else should I know?" : "A sentence or two is enough."}
                </span>
                <textarea
                  // biome-ignore lint/a11y/noAutofocus: opened by the visitor's own click on "Other"
                  autoFocus={r.opts.length > 0}
                  data-focus={r.opts.length ? undefined : ""}
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) next();
                  }}
                  placeholder="Type here"
                />
              </label>
            ) : null}
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h1 className="iw-q">Who should I reply to?</h1>
            <div className="iw-two">
              <label className="iw-f">
                <span>Your name</span>
                <input
                  data-focus
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </label>
              <label className="iw-f">
                <span>Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  value={mail}
                  onChange={(e) => setMail(e.target.value)}
                  placeholder="jane@company.com"
                />
              </label>
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h1 className="iw-q" data-focus tabIndex={-1}>
              Ready to send?
            </h1>
            <div className="iw-rev">
              <dl className="iw-sum">
                {(
                  [
                    ["About", r.label, 0],
                    ["Details", summary, 1],
                    ["From", `${name.trim()} · ${mail.trim()}`, 2],
                  ] as const
                ).map(([k, v, n]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                    <button type="button" className="iw-edit" onClick={() => go(n)}>
                      Edit<span className="sr"> {k}</span>
                    </button>
                  </div>
                ))}
              </dl>
              <div className="iw-next">
                <p className="iw-next-h">What happens next</p>
                <ol>
                  <li>
                    The button opens a draft in your email app. Nothing is sent from this site.
                  </li>
                  <li>You press send, and I reply within 24 hours.</li>
                  <li>Asking commits you to nothing.</li>
                </ol>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className="iw-nav">
        {step > 0 ? (
          <button className="pill pill-lg pill-line" type="button" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : null}
        {step > 0 || reason !== null ? (
          <button className="pill pill-lg pill-signal" type="submit">
            {step === 3 ? "Open email draft" : "Next"} <Arrow />
          </button>
        ) : null}
        {step === 3 ? (
          <button className="pill pill-lg pill-ghost" type="button" onClick={copy}>
            Copy the message instead
          </button>
        ) : null}
        {step === 1 && r.opts.length ? <span className="iw-key">Pick all that apply</span> : null}
        <p className={err ? "iw-msg err" : "iw-msg"} role="status">
          {err || note}
        </p>
      </div>
    </form>
  );
}
