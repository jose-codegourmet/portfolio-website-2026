"use client";

import { useState } from "react";
import { EMAIL } from "@/data/site";
import { Arrow } from "../ui/Glyph";

const REASONS = [
  "Full-time role",
  "Contract project",
  "Product collaboration",
  "Technical consulting",
  "Other",
];

/** Composes an email in the visitor's mail app; nothing is sent from the site. */
export function InquireForm() {
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const mail = String(d.get("email") ?? "").trim();
    const det = String(d.get("details") ?? "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(mail) || !det) {
      setMsg({ text: "Add your name, a valid email, and a few details first.", ok: false });
      return;
    }
    const subject = `${d.get("interest")} inquiry from ${name}`;
    const body = `${det}\n\n${name}\n${mail}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMsg({ text: "Your email app should open with the message ready to send.", ok: true });
  };

  return (
    <form className="iq-form" id="iq-form" noValidate onSubmit={onSubmit}>
      <label className="iq-f">
        <span>Your name</span>
        <input name="name" autoComplete="name" required placeholder="Jane Doe" />
      </label>
      <label className="iq-f">
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="jane@company.com"
        />
      </label>
      <fieldset className="iq-f">
        <legend>I&apos;m reaching out about</legend>
        <div className="iq-chips">
          {REASONS.map((l, i) => (
            <label key={l} className="iq-chip">
              <input type="radio" name="interest" value={l} defaultChecked={i === 1} />
              <span>{l}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="iq-f">
        <span>Project details</span>
        <textarea
          name="details"
          rows={5}
          required
          placeholder="What are you building, and where are you stuck?"
        />
      </label>
      <div className="iq-send">
        <button className="pill pill-lg pill-signal" type="submit">
          Send message <Arrow />
        </button>
        <p className={msg ? `iq-msg ${msg.ok ? "ok" : "err"}` : "iq-msg"} id="iq-msg" role="status">
          {msg?.text}
        </p>
      </div>
    </form>
  );
}
