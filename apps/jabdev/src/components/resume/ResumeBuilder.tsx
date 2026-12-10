"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { lock } from "@/app/resume/actions";
import { AUDIENCES, type Audience, type ResumeData } from "@/data/resume";
import { ResumeSheet } from "./ResumeSheet";

export type Mode = "graphic" | "recruiter";
export type Photo = "pro" | "pro2" | "a" | "b" | "avatar" | "none";
type Paper = "A4" | "Letter";
type View = "scroll" | "paged" | "grid";

/** Page size in CSS px (96 per inch). */
const SIZE: Record<Paper, [w: number, h: number]> = {
  A4: [(210 * 96) / 25.4, (297 * 96) / 25.4],
  Letter: [8.5 * 96, 11 * 96],
};
const VIEWS: { id: View; label: string }[] = [
  { id: "scroll", label: "Scroll" },
  { id: "paged", label: "Paged" },
  { id: "grid", label: "Grid" },
];

type Saved = {
  mode: Mode;
  audience: Audience;
  photo: Photo;
  paper: Paper;
  view: View;
  panel: boolean;
  /** Upwork version: no contact details or outbound links. */
  upwork: boolean;
  /** Per-audience on/off overrides, keyed by entry id. */
  picks: Partial<Record<Audience, Record<string, boolean>>>;
  headline: Partial<Record<Audience, string>>;
  summary: Partial<Record<Audience, string>>;
};

const KEY = "jab:resume:v3";
const START: Saved = {
  mode: "graphic",
  audience: "corporate",
  photo: "pro",
  paper: "A4",
  view: "scroll",
  panel: true,
  upwork: false,
  picks: {},
  headline: {},
  summary: {},
};

const PHOTOS: { id: Photo; label: string; src: string | null }[] = [
  { id: "pro", label: "Professional", src: "/resume/headshot-pro.webp" },
  { id: "pro2", label: "Professional, alternate", src: "/resume/headshot-pro-2.webp" },
  { id: "a", label: "Studio", src: "/resume/headshot-a.webp" },
  { id: "b", label: "Classic", src: "/resume/headshot-b.webp" },
  { id: "avatar", label: "Avatar", src: "/avatar.webp" },
  { id: "none", label: "None", src: null },
];

export function ResumeBuilder({ data }: { data: ResumeData }) {
  const [s, setS] = useState<Saved>(START);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [locking, startLock] = useTransition();
  const sheet = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(1);
  const board = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<[w: number, h: number]>([1000, 800]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox([el.clientWidth, el.clientHeight]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Count the columns the sheet overflows into: each one is a printed page. */
  useEffect(() => {
    const el = flow.current;
    if (!el) return;
    const measure = () => {
      const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
      setPages(Math.max(1, Math.round((el.scrollWidth + gap) / (el.clientWidth + gap))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    el.addEventListener("load", measure, true);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      el.removeEventListener("load", measure, true);
    };
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...START, ...(JSON.parse(raw) as Partial<Saved>) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, ready]);

  const set = (patch: Partial<Saved>) => setS((p) => ({ ...p, ...patch }));
  const { audience } = s;

  const groups = useMemo(
    () => [
      {
        title: "Employment",
        items: data.employment.map((e) => ({ id: e.id, label: e.org, sub: e.role, in: e.in })),
      },
      {
        title: "Independent & clients",
        items: data.clients.map((e) => ({ id: e.id, label: e.org, sub: e.role, in: e.in })),
      },
      {
        title: "Projects",
        items: data.projects.map((p) => ({ id: p.id, label: p.title, sub: p.category, in: p.in })),
      },
      {
        title: "Sections",
        items: [
          { id: "summary", label: "Profile summary", sub: "", in: AUDIENCES.map((a) => a.id) },
          { id: data.other.id, label: "Other engagements", sub: "", in: data.other.in },
          ...data.skills.map((k) => ({ id: k.id, label: `Skills: ${k.group}`, sub: "", in: k.in })),
          { id: "education", label: "Education", sub: "", in: AUDIENCES.map((a) => a.id) },
        ],
      },
    ],
    [data],
  );

  const isOn = (id: string, defaults: Audience[]) =>
    s.picks[audience]?.[id] ?? defaults.includes(audience);
  const toggle = (id: string, defaults: Audience[]) =>
    set({
      picks: {
        ...s.picks,
        [audience]: { ...s.picks[audience], [id]: !isOn(id, defaults) },
      },
    });

  const on = new Set<string>();
  for (const g of groups) for (const i of g.items) if (isOn(i.id, i.in)) on.add(i.id);

  const headline = s.headline[audience] ?? data.headline[audience];
  const summary = s.summary[audience] ?? data.summary[audience].join("\n\n");
  const photo = PHOTOS.find((p) => p.id === s.photo)?.src ?? null;

  const copy = async () => {
    if (!sheet.current) return;
    await navigator.clipboard.writeText(sheet.current.innerText.replace(/\n{3,}/g, "\n\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const reset = () =>
    set({
      picks: { ...s.picks, [audience]: {} },
      headline: { ...s.headline, [audience]: undefined },
      summary: { ...s.summary, [audience]: undefined },
    });

  const cur = Math.min(page, pages - 1);
  const [pw, ph] = SIZE[s.paper];
  const [bw, bh] = box;
  const cols = Math.min(pages, bw > 1100 ? 3 : bw > 620 ? 2 : 1);
  const scale = Math.max(
    0.2,
    s.view === "paged"
      ? Math.min((bw - 64) / pw, (bh - 64) / ph, 1.6)
      : s.view === "grid"
        ? Math.min((bw - 64 - 28 * (cols - 1)) / cols / pw, 0.62)
        : Math.min((bw - 64) / pw, 1.15),
  );

  const paged = s.view === "paged";
  useEffect(() => {
    if (!paged) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      if (e.key === "ArrowRight") setPage((p) => Math.min(p + 1, pages - 1));
      if (e.key === "ArrowLeft") setPage((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paged, pages]);

  return (
    <div className={`rs-app${s.panel ? "" : " rs-closed"}`}>
      <style>{`@page { size: ${s.paper}; margin: 12mm 12mm 13mm; }`}</style>
      <aside className="rs-panel" aria-label="Resume options" data-lenis-prevent inert={!s.panel}>
        <header className="rs-brand">
          <Link className="mark-t" href="/" aria-label="JAB.DEV home">
            jab
            <span className="mark-dot" />
            <b>dev</b>
          </Link>
          <button
            className="rs-icon"
            type="button"
            aria-label="Collapse sidebar"
            onClick={() => set({ panel: false })}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3 5 8l5 5" />
            </svg>
          </button>
        </header>
        <h1 className="rs-title">Resume builder</h1>

        <fieldset className="rs-set">
          <legend className="lbl">Mode</legend>
          <div className="rs-seg">
            {(
              [
                ["graphic", "Full graphic"],
                ["recruiter", "Recruiter"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={s.mode === id}
                onClick={() => set({ mode: id })}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="rs-note">
            {s.mode === "graphic"
              ? "Branded layout with photo and project thumbnails."
              : "Black and white, text only. Safe for ATS and printing."}
          </p>
        </fieldset>

        <fieldset className="rs-set">
          <legend className="lbl">Audience</legend>
          <div className="rs-seg">
            {AUDIENCES.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-pressed={audience === a.id}
                onClick={() => set({ audience: a.id })}
              >
                {a.label}
              </button>
            ))}
          </div>
          <p className="rs-note">{AUDIENCES.find((a) => a.id === audience)?.note}.</p>
        </fieldset>

        {s.mode === "graphic" ? (
          <fieldset className="rs-set">
            <legend className="lbl">Headshot</legend>
            <div className="rs-photos">
              {PHOTOS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={s.photo === p.id}
                  aria-label={`Headshot: ${p.label}`}
                  onClick={() => set({ photo: p.id })}
                >
                  {/* biome-ignore lint/performance/noImgElement: tiny picker thumbnail */}
                  {p.src ? <img src={p.src} alt="" width={44} height={44} /> : <span>None</span>}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        <fieldset className="rs-set">
          <legend className="lbl">Headline</legend>
          <input
            className="rs-in"
            value={headline}
            onChange={(e) => set({ headline: { ...s.headline, [audience]: e.target.value } })}
            aria-label="Headline"
          />
          <textarea
            className="rs-in"
            rows={7}
            value={summary}
            onChange={(e) => set({ summary: { ...s.summary, [audience]: e.target.value } })}
            aria-label="Profile summary"
          />
        </fieldset>

        {groups.map((g) => (
          <fieldset className="rs-set" key={g.title}>
            <legend className="lbl">{g.title}</legend>
            <ul className="rs-checks">
              {g.items.map((i) => (
                <li key={i.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={on.has(i.id)}
                      onChange={() => toggle(i.id, i.in)}
                    />
                    <span>
                      {i.label}
                      {i.sub ? <small>{i.sub}</small> : null}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}

        <fieldset className="rs-set">
          <legend className="lbl">Paper</legend>
          <div className="rs-seg">
            {(["A4", "Letter"] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={s.paper === p}
                onClick={() => set({ paper: p })}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="rs-actions">
          <button className="pill pill-signal" type="button" onClick={() => window.print()}>
            Print / Save PDF
          </button>
          <button
            className={`pill ${s.upwork ? "pill-signal" : "pill-line"}`}
            type="button"
            aria-pressed={s.upwork}
            onClick={() =>
              set(s.upwork ? { upwork: false } : { upwork: true, audience: "freelance" })
            }
          >
            {s.upwork ? "Upwork version: on" : "Generate for Upwork"}
          </button>
          {s.upwork ? (
            <p className="rs-note">
              Email, links and profiles are removed, so Upwork has nothing to flag. Click again to
              put them back.
            </p>
          ) : null}
          <button className="pill pill-line" type="button" onClick={copy}>
            {copied ? "Copied" : "Copy as text"}
          </button>
          <button className="pill pill-ghost" type="button" onClick={reset}>
            Reset this audience
          </button>
          <button
            className="pill pill-ghost"
            type="button"
            disabled={locking}
            onClick={() => startLock(() => lock())}
          >
            Lock
          </button>
        </div>
      </aside>

      <div className="rs-stage">
        <div className="rs-bar">
          <button
            className="rs-icon"
            type="button"
            aria-label={s.panel ? "Collapse sidebar" : "Open sidebar"}
            aria-expanded={s.panel}
            onClick={() => set({ panel: !s.panel })}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 3.5h12v9H2zM6 3.5v9" />
            </svg>
          </button>
          <div className="rs-seg rs-views">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={s.view === v.id}
                onClick={() => set({ view: v.id })}
              >
                {v.label}
              </button>
            ))}
          </div>
          {paged ? (
            <div className="rs-nav">
              <button
                className="rs-icon"
                type="button"
                aria-label="Previous page"
                disabled={cur === 0}
                onClick={() => setPage(cur - 1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3 5 8l5 5" />
                </svg>
              </button>
              <span className="lbl">
                {cur + 1} / {pages}
              </span>
              <button
                className="rs-icon"
                type="button"
                aria-label="Next page"
                disabled={cur === pages - 1}
                onClick={() => setPage(cur + 1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m6 3 5 5-5 5" />
                </svg>
              </button>
            </div>
          ) : null}
          <p className="rs-count lbl" role="status">
            {s.upwork ? "Upwork · " : ""}
            {s.paper} · {pages} {pages === 1 ? "page" : "pages"}
          </p>
          <button
            className="pill pill-signal rs-print"
            type="button"
            onClick={() => window.print()}
          >
            Print / PDF
          </button>
        </div>
        <div className={`rs-board rs-v-${s.view}`} ref={board} data-lenis-prevent>
          {/* One paper per printed page: the sheet flows through fixed-height columns (the same
              fragmentation print uses) and each paper shows one column of it. */}
          {Array.from({ length: pages }, (_, i) => (
            // biome-ignore lint/a11y/noStaticElementInteractions: grid thumbnails open the page; the toolbar is the keyboard path
            // biome-ignore lint/a11y/useKeyWithClickEvents: same as above
            <div
              className={`rs-slot${paged && i !== cur ? " rs-off" : ""}`}
              // biome-ignore lint/suspicious/noArrayIndexKey: pages are positional
              key={i}
              style={{ width: pw * scale, height: ph * scale }}
              onClick={
                s.view === "grid"
                  ? () => {
                      setPage(i);
                      set({ view: "paged" });
                    }
                  : undefined
              }
            >
              <div
                className={`rs-paper rs-${s.paper.toLowerCase()}`}
                style={{ transform: `scale(${scale})` }}
              >
                <div className="rs-clip">
                  <div
                    className="rs-flow"
                    ref={i === 0 ? flow : undefined}
                    style={{ transform: `translateX(calc(${-i} * (100% + var(--rs-gap))))` }}
                    aria-hidden={i > 0}
                  >
                    <ResumeSheet
                      ref={i === 0 ? sheet : undefined}
                      data={data}
                      mode={s.mode}
                      audience={audience}
                      on={on}
                      headline={headline}
                      summary={summary}
                      photo={photo}
                      bare={s.upwork}
                    />
                  </div>
                </div>
                <span className="rs-pn">
                  {i + 1} / {pages}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
