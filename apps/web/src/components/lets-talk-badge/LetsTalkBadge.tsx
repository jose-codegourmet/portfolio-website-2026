"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function LetsTalkBadge({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.inquire}
      aria-label="Let's talk — start a conversation"
      className={cn(
        "group relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full animate-jab-spin" aria-hidden>
        <defs>
          <path
            id="letsTalkCirclePath"
            d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
          />
        </defs>
        <circle cx="50" cy="50" r="50" className="fill-background" />
        <text
          className="fill-foreground uppercase"
          style={{ fontSize: "11px", letterSpacing: "0.05em" }}
        >
          <textPath href="#letsTalkCirclePath">
            Let&apos;s talk &bull; Let&apos;s talk &bull; Let&apos;s talk &bull;
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="absolute size-1/3 text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
