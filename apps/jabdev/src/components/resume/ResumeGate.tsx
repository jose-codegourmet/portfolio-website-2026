"use client";

import { useActionState } from "react";
import { type GateState, unlock } from "@/app/resume/actions";
import { Arrow } from "../ui/Glyph";

const START: GateState = { error: null };

export function ResumeGate() {
  const [state, action, pending] = useActionState(unlock, START);
  return (
    <form className="iq-form rs-gate" action={action}>
      <label className="iq-f">
        <span>Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
        />
      </label>
      <div className="iq-send">
        <button className="pill pill-lg pill-signal" type="submit" disabled={pending}>
          {pending ? "Checking" : "Unlock"} <Arrow />
        </button>
        <p className={state.error ? "iq-msg err" : "iq-msg"} role="status">
          {state.error}
        </p>
      </div>
    </form>
  );
}
