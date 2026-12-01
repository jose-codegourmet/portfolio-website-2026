"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { type CSSProperties, type ReactNode, useRef } from "react";

/* one easing for the whole site: quick start, long soft landing */
const EASE = [0.22, 1, 0.36, 1] as const;
/* reveal once the element's top edge is 15% up from the bottom of the screen. Keyed to any part
   being in view (not a share of the element), so very tall blocks (the stacked capability cards
   on phones) still trigger. It resets once it leaves, so scrolling back up plays it again. */
export const VIEW = { once: false, amount: "some", margin: "0px 0px -15% 0px" } as const;

type Tag = "div" | "section" | "p" | "ul" | "li" | "span" | "header" | "figure" | "h2" | "article";

type RevealProps = {
  children: ReactNode;
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** Seconds before this one starts. */
  delay?: number;
  /** Rise distance in px. */
  y?: number;
  /** Wipe up out of a mask (for headings) instead of a soft rise. */
  mask?: boolean;
};

/** Rises a short way into place the first time it scrolls into view. */
export function Reveal({
  children,
  as = "div",
  className,
  style,
  id,
  delay = 0,
  y = 28,
  mask = false,
}: RevealProps) {
  const reduced = useReducedMotion();
  const M = motion[as];
  if (mask) {
    /* the outer box is what gets watched (a fully clipped element never counts as in view);
       the inner one wipes up out of the mask */
    return (
      <motion.div initial={reduced ? false : "hidden"} whileInView="show" viewport={VIEW}>
        <M
          className={className}
          style={style}
          id={id}
          variants={{
            hidden: { clipPath: "inset(0% 0% 100% 0%)", y: y * 1.6 },
            show: {
              clipPath: "inset(0% 0% -20% 0%)",
              y: 0,
              transition: { duration: 1, ease: EASE, delay },
            },
          }}
        >
          {children}
        </M>
      </motion.div>
    );
  }
  const from = { opacity: 0, y };
  const to = { opacity: 1, y: 0 };
  return (
    <M
      className={className}
      style={style}
      id={id}
      initial={reduced ? false : from}
      whileInView={to}
      viewport={VIEW}
      transition={{ duration: mask ? 1 : 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

export const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
export const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** A group whose `StaggerItem` children rise in one after another, once. */
export function Stagger({
  children,
  as = "div",
  className,
  style,
  id,
}: Omit<RevealProps, "delay" | "y">) {
  const reduced = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      id={id}
      variants={group}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={VIEW}
    >
      {children}
    </M>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className,
  style,
}: Omit<RevealProps, "delay" | "y" | "id">) {
  const M = motion[as];
  return (
    <M className={className} style={style} variants={item}>
      {children}
    </M>
  );
}

/**
 * Moves its content against the scroll while it passes through the viewport, by up to
 * `speed` x 400px each way: positive drifts up (feels further away), negative drifts down.
 * Kept small so neighbouring blocks never meet.
 */
export function Parallax({
  children,
  speed = 0.05,
  className,
  style,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 400, -speed * 400]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y: reduced ? 0 : y }}>
      {children}
    </motion.div>
  );
}
