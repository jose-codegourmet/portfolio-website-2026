import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Quicksand } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { InquireSection } from "@/components/chrome/InquireSection";
import { Loader } from "@/components/chrome/Loader";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { BgChar } from "@/components/effects/BgChar";
import { GoTip } from "@/components/effects/GoTip";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { GLYPH_SPRITE } from "@/lib/sprite";
import "lenis/dist/lenis.css";
import "./globals.css";

/* General Sans by Indian Type Foundry (Fontshare, ITF Free Font License), self-hosted */
const display = localFont({
  src: [
    { path: "../fonts/GeneralSans-500.woff2", weight: "500" },
    { path: "../fonts/GeneralSans-600.woff2", weight: "600" },
    { path: "../fonts/GeneralSans-700.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});
const text = Quicksand({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "JAB.DEV", template: "%s | JAB.DEV" },
  description:
    "Jose Adrian Buctuanon, Senior Full-Stack Engineer in Cebu. Real products, real systems: AI-enabled software, frontend systems, and commerce since 2016.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#10110f" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <Loader />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, first-party SVG sprite */}
        <div hidden dangerouslySetInnerHTML={{ __html: GLYPH_SPRITE }} />
        <SiteChrome />
        <div className="rails" aria-hidden="true" />
        <BgChar />
        <GoTip />
        {children}
        <InquireSection />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
