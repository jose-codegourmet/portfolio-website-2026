"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollFloatProps = {
  children: ReactNode;
  className?: string;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
  scrollContainerRef?: RefObject<HTMLElement | null>;
};

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function ScrollFloat({
  children,
  className,
  animationDuration = 1,
  ease = "back.inOut(2)",
  scrollStart = "center bottom+=50%",
  scrollEnd = "bottom bottom-=40%",
  stagger = 0.03,
  scrollContainerRef,
}: ScrollFloatProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const text = typeof children === "string" ? children.trim().replace(/\s+/g, " ") : null;

  const splitText = useMemo(() => {
    if (!text) return null;
    return text.split("").map((char, index) => (
      <span className="char inline-block" key={index}>
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  }, [text]);

  useEffect(() => {
    if (!text || reducedMotion) return;

    const el = containerRef.current;
    if (!el) return;

    const scroller =
      scrollContainerRef?.current instanceof HTMLElement ? scrollContainerRef.current : window;

    const charElements = el.querySelectorAll<HTMLElement>(".char");

    const tween = gsap.fromTo(
      charElements,
      {
        willChange: "opacity, transform",
        opacity: 0,
        yPercent: 120,
        scaleY: 2.3,
        scaleX: 0.7,
        transformOrigin: "50% 0%",
      },
      {
        duration: animationDuration,
        ease,
        opacity: 1,
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        stagger,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: scrollEnd,
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [
    text,
    reducedMotion,
    scrollContainerRef,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger,
  ]);

  if (text === null) {
    return <>{children}</>;
  }

  if (reducedMotion) {
    return <span className={cn(className)}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={cn("inline-block overflow-hidden", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block">
        {splitText}
      </span>
    </span>
  );
}

export type { ScrollFloatProps };
export { ScrollFloat };
