import type { Metadata } from "next";
import { InquireForm } from "@/components/pages/InquireForm";
import { PageHero, PageMain } from "@/components/pages/PageShell";

export const metadata: Metadata = { title: "Inquire" };

export default function InquirePage() {
  return (
    <PageMain>
      <PageHero
        title="Inquire"
        lead="Hiring for a senior role, starting a product from scratch, or fixing an existing system? Tell me about it."
      />
      <section className="pg-sec">
        <div className="wrap iq">
          <InquireForm />
          <aside className="iq-side">
            <p className="iq-fast">
              <i className="dot" aria-hidden="true" />
              Average response time under 24 hours
            </p>
            <blockquote className="iq-q">
              Clear thinking, solid engineering, and software people can actually use. Not just
              demos that look finished.
            </blockquote>
            <ul className="iq-list">
              <li>Technical audits on relevant projects</li>
              <li>Growth-focused product strategy</li>
              <li>End-to-end execution</li>
            </ul>
            <p className="iq-where">Based in Cebu, Philippines. Available worldwide.</p>
          </aside>
        </div>
      </section>
    </PageMain>
  );
}
