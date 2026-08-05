"use client";

import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SKY_WORLD } from "@/constants/sky-world-content";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = SKY_WORLD.hero.frameCount;
const POSTER = SKY_WORLD.hero.poster;
const framePath = (i: number) => SKY_WORLD.hero.framePath(i);

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export type ScrollVideoScrubProps = {
  children?: ReactNode;
  className?: string;
  scrollDistance?: string;
};

export function ScrollVideoScrub({
  children,
  className,
  scrollDistance = "+=350%",
}: ScrollVideoScrubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [isReady, setIsReady] = useState(false);

  const shouldFallback = reducedMotion || isMobile;

  useEffect(() => {
    if (shouldFallback || typeof window === "undefined") return;
    if (!containerRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let active = true;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    let loadedCount = 0;

    const setSize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();

    const drawImage = (img: HTMLImageElement) => {
      if (!containerRef.current || !ctx) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const x = (rect.width - w) / 2;
      const y = (rect.height - h) / 2;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, x, y, w, h);
    };

    const drawFrame = (index: number) => {
      if (!active) return;
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, Math.floor(index)));
      const img = images[clamped];
      if (img && img.complete && img.naturalWidth) {
        drawImage(img);
      }
    };

    const loadFrame = (i: number) => {
      if (images[i]) return;
      const img = new Image();
      img.src = framePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount >= Math.min(30, FRAME_COUNT)) setIsReady(true);
      };
      images[i] = img;
    };

    const loadRange = (start: number, end: number) => {
      for (let i = start; i < end; i++) loadFrame(i);
    };

    loadRange(0, Math.min(30, FRAME_COUNT));
    if (FRAME_COUNT > 30) {
      requestAnimationFrame(() => loadRange(30, FRAME_COUNT));
    }

    const poster = new Image();
    poster.src = POSTER;
    poster.onload = () => {
      if (!active) return;
      if (loadedCount < 1) drawImage(poster);
    };

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: scrollDistance,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        drawFrame(self.progress * (FRAME_COUNT - 1));
      },
    });

    const handleResize = () => {
      setSize();
      drawFrame(st.progress * (FRAME_COUNT - 1));
    };
    window.addEventListener("resize", handleResize);

    return () => {
      active = false;
      window.removeEventListener("resize", handleResize);
      st.kill();
    };
  }, [shouldFallback, scrollDistance]);

  if (shouldFallback) {
    return (
      <div className={cn("relative h-screen w-full overflow-hidden", className)}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${POSTER})` }}
          aria-hidden
        />
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn("relative h-screen w-full overflow-hidden", className)}>
      <canvas
        ref={canvasRef}
        className={cn(
          "absolute inset-0 h-full w-full transition-opacity duration-700",
          isReady ? "opacity-100" : "opacity-0",
        )}
        aria-hidden
      />
      <div
        className={cn(
          "absolute inset-0 h-full w-full bg-cover bg-center transition-opacity duration-700",
          isReady ? "opacity-0" : "opacity-100",
        )}
        style={{ backgroundImage: `url(${POSTER})` }}
        aria-hidden
      />
      {children}
    </div>
  );
}
