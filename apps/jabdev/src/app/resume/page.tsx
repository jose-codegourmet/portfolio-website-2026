import type { Metadata } from "next";
import { PageHero, PageMain } from "@/components/pages/PageShell";
import { ResumeBuilder } from "@/components/resume/ResumeBuilder";
import { ResumeGate } from "@/components/resume/ResumeGate";
import { RESUME } from "@/data/resume";
import { isUnlocked } from "@/lib/resume-auth";
import "./resume.css";

export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false, follow: false },
};

export default async function ResumePage() {
  if (!(await isUnlocked())) {
    return (
      <PageMain>
        <PageHero
          title="Resume"
          lead="This one is private. Enter the password to open the builder."
        />
        <section className="pg-sec">
          <div className="wrap">
            <ResumeGate />
          </div>
        </section>
      </PageMain>
    );
  }
  return (
    <main id="page" className="page rs-page" tabIndex={-1}>
      <ResumeBuilder data={RESUME} />
    </main>
  );
}
