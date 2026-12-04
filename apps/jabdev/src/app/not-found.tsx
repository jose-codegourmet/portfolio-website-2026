import type { Metadata } from "next";
import Link from "next/link";
import { LostWords } from "@/components/pages/LostWords";

export const metadata: Metadata = { title: "Lost?" };

const IMG = "/johnny";

export default function NotFound() {
  return (
    <main id="page" className="page nf" tabIndex={-1}>
      <section className="nf-sec">
        <div className="wrap nf-copy">
          <LostWords className="pg-h nf-h" />
        </div>
        {/* Johnny, ball in mouth, looking for his human: one seamless loop on the page's own green */}
        <div className="nf-film">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={`${IMG}/lost-poster.webp`}
            aria-label="Johnny the dachshund stands alone with a ball in his mouth, looking around for his human"
          >
            <source src={`${IMG}/video/lost.mp4`} type="video/mp4" />
          </video>
        </div>
        <div className="wrap nf-copy">
          <p className="nf-lead">
            So is Johnny. He brought the ball, but there&apos;s nobody here to throw it.
          </p>
          <Link href="/" className="pill pill-lg nf-btn">
            Take me home
            <svg className="arr" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
              <path
                d="M2 12 12 2M5 2h7v7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
