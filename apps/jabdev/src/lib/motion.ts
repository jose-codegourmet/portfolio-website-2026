export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let boost = 0;
let started = false;

/**
 * Scroll velocity, smoothed. Marquees add it to their speed so they rush while you scroll.
 * Starts a single rAF loop the first time it is read.
 */
export function scrollBoost(): number {
  if (!started && typeof window !== "undefined") {
    started = true;
    if (!prefersReducedMotion()) {
      let lastY = window.scrollY;
      let lastT = performance.now();
      const loop = (now: number) => {
        const dt = Math.max(1, now - lastT);
        const v = Math.abs(window.scrollY - lastY) / dt;
        lastY = window.scrollY;
        lastT = now;
        boost += (Math.min(14, v * 9) - boost) * 0.12;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
  return boost;
}

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>_";
const busy = new WeakSet<HTMLElement>();

/** Scramble-decode a text-only element back to its own text. */
export function scramble(el: HTMLElement | null): void {
  if (!el || busy.has(el) || el.children.length || prefersReducedMotion()) return;
  const final = el.dataset.final ?? el.textContent ?? "";
  el.dataset.final = final;
  busy.add(el);
  const start = performance.now();
  const dur = 380 + final.length * 22;
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const reveal = Math.floor(p * final.length);
    el.textContent = [...final]
      .map((c, i) =>
        i < reveal || c === " " ? c : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)],
      )
      .join("");
    if (p < 1) requestAnimationFrame(step);
    else {
      el.textContent = final;
      busy.delete(el);
    }
  };
  requestAnimationFrame(step);
}
