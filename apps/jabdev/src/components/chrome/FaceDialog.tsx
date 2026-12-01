"use client";

import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GREETINGS, nextGreeting } from "@/data/greetings";
import { prefersReducedMotion } from "@/lib/motion";

const INTRO = "Hey, I'm Jose!";
/* expressions that have an avatar variant; wink and the default use the base render */
const VARIANTS = ["laugh", "surprised", "smirk", "playful", "lockedin"] as const;

type Props = { open: boolean; onClose: () => void; trigger: RefObject<HTMLButtonElement | null> };

/** Big lime circle that grows out of the header avatar; the face tilts toward the cursor. */
export function FaceDialog({ open, onClose, trigger }: Props) {
  const [mounted, setMounted] = useState(false);
  const [on, setOn] = useState(false);
  const [greet, setGreet] = useState({ n: 0, i: -1 });
  const orb = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLButtonElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLParagraphElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const aim = useRef({ mx: 0, my: 0 });
  const face = greet.i < 0 ? null : GREETINGS[greet.i][1];
  const wasOpen = useRef(false);

  const fromAvatar = () => {
    const a = trigger.current?.getBoundingClientRect();
    const o = orb.current;
    if (!a || !o) return;
    const ow = o.getBoundingClientRect().width || Math.min(innerWidth, innerHeight) * 0.78;
    o.style.setProperty("--fx", `${a.left + a.width / 2 - innerWidth / 2}px`);
    o.style.setProperty("--fy", `${a.top + a.height / 2 - innerHeight / 2}px`);
    o.style.setProperty("--fs", (a.width / ow).toFixed(4));
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: open/close transitions only
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      setGreet({ n: 0, i: -1 });
      setMounted(true);
      document.documentElement.classList.add("face-open");
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    fromAvatar();
    setOn(false);
    const done = () => {
      setMounted(false);
      document.documentElement.classList.remove("face-open");
      trigger.current?.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) {
      done();
      return;
    }
    const t = window.setTimeout(done, 650);
    return () => window.clearTimeout(t);
  }, [open]);

  /* once visible: start from the avatar, then grow */
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the dialog mounts
  useLayoutEffect(() => {
    if (!mounted || !open) return;
    fromAvatar();
    orb.current?.getBoundingClientRect();
    const r = requestAnimationFrame(() => {
      setOn(true);
      stage.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(r);
  }, [mounted]);

  /* tilt loop */
  useEffect(() => {
    if (!open || prefersReducedMotion()) return;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const tick = () => {
      const { mx, my } = aim.current;
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      const s = stage.current?.style;
      const o = orb.current?.style;
      if (s && o) {
        s.setProperty("--ry", `${(cx * 16).toFixed(2)}deg`);
        s.setProperty("--rx", `${(-cy * 11).toFixed(2)}deg`);
        s.setProperty("--rz", `${(cx * 3).toFixed(2)}deg`);
        s.setProperty("--tx", `${(cx * 14).toFixed(1)}px`);
        s.setProperty("--ty", `${(cy * 8).toFixed(1)}px`);
        s.setProperty("--sx", `${(-cx * 18).toFixed(1)}px`);
        o.setProperty("--hx", `${(50 + cx * 30).toFixed(1)}%`);
        o.setProperty("--hy", `${(40 + cy * 30).toFixed(1)}%`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  /* keyboard: Escape closes, Tab cycles between the face and Close */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const f = [stage.current, closeBtn.current];
        const i = f.indexOf(document.activeElement as HTMLButtonElement);
        f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const boop = (e: React.MouseEvent) => {
    setGreet((g) => nextGreeting(g));
    const b = bubble.current;
    if (b) {
      b.classList.remove("pulse");
      void b.offsetWidth;
      b.classList.add("pulse");
    }
    if (prefersReducedMotion()) return;
    const st = stage.current;
    const o = orb.current;
    const layer = fx.current;
    if (!st || !o || !layer) return;
    st.classList.remove("boop");
    void st.offsetWidth;
    st.classList.add("boop");
    const r = o.getBoundingClientRect();
    const x = e.clientX ? e.clientX - r.left : r.width / 2;
    const y = e.clientY ? e.clientY - r.top : r.height / 2;
    for (let k = 0; k < 9; k++) {
      const i = document.createElement("i");
      const a = (k / 9) * Math.PI * 2 + Math.random() * 0.5;
      const d = 70 + Math.random() * 90;
      if (k % 3 === 0) i.className = "st";
      i.style.left = `${x}px`;
      i.style.top = `${y}px`;
      i.style.setProperty("--dx", `${Math.cos(a) * d}px`);
      i.style.setProperty("--dy", `${Math.sin(a) * d}px`);
      layer.appendChild(i);
      window.setTimeout(() => i.remove(), 850);
    }
  };

  return (
    <div
      className={on ? "face-dlg on" : "face-dlg"}
      id="face-dlg"
      role="dialog"
      aria-modal="true"
      aria-label="Jose's avatar"
      hidden={!mounted}
      onPointerMove={(e) => {
        const o = orb.current?.getBoundingClientRect();
        if (!o) return;
        const r = Math.max(o.width, 1);
        aim.current.mx = Math.max(-1, Math.min(1, (e.clientX - (o.left + o.width / 2)) / r));
        aim.current.my = Math.max(-1, Math.min(1, (e.clientY - (o.top + o.height / 2)) / r));
      }}
      onPointerLeave={() => {
        aim.current.mx = 0;
        aim.current.my = 0;
      }}
    >
      <div className="face-bg" onClick={onClose} aria-hidden="true" />
      <div className="face-orb" id="face-orb" ref={orb}>
        <div className="face-glow" aria-hidden="true" />
        <button
          className="face-stage"
          type="button"
          id="face-stage"
          aria-label="Boop the face"
          ref={stage}
          onClick={boop}
        >
          {/* biome-ignore lint/performance/noImgElement: transparent avatar art sized by CSS */}
          <img
            src="/face.webp"
            width={900}
            height={900}
            alt="Jose Adrian's 3D avatar, winking"
            draggable={false}
            id="face-img"
          />
          {VARIANTS.map((v) => (
            // biome-ignore lint/performance/noImgElement: expression layers stacked over the avatar
            <img
              key={v}
              className={face === v ? "face-var on" : "face-var"}
              src={`/face/face-${v}.webp`}
              width={900}
              height={900}
              alt=""
              draggable={false}
              loading="lazy"
            />
          ))}
        </button>
        <div className="face-fx" id="face-fx" ref={fx} aria-hidden="true" />
      </div>
      <p className="face-bubble" id="face-bubble" role="status" ref={bubble}>
        {greet.i < 0 ? INTRO : GREETINGS[greet.i][0]}
      </p>
      <p className="face-hint">Move around, then click my face</p>
      <button className="pill pill-line face-x" type="button" onClick={onClose} ref={closeBtn}>
        Close &#x2715;
      </button>
    </div>
  );
}
