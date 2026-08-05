"use client";

import { useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type AmbientVideoBackgroundProps = {
  src: string;
  poster: string;
  children?: ReactNode;
  className?: string;
  overlayClassName?: string;
  playWhenVisible?: boolean;
};

export function AmbientVideoBackground({
  src,
  poster,
  children,
  className,
  overlayClassName,
  playWhenVisible = true,
}: AmbientVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    if (!playWhenVisible || reducedMotion || typeof window === "undefined") return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked; poster remains visible.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [playWhenVisible, reducedMotion]);

  if (reducedMotion) {
    return (
      <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${poster})` }}
          aria-hidden
        />
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          canPlay ? "opacity-100" : "opacity-0",
        )}
        aria-hidden
        onCanPlay={() => setCanPlay(true)}
      />
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center transition-opacity duration-700",
          canPlay ? "opacity-0" : "opacity-100",
          overlayClassName,
        )}
        style={{ backgroundImage: `url(${poster})` }}
        aria-hidden
      />
      {children}
    </div>
  );
}
