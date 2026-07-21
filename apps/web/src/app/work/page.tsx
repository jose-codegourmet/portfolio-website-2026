import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import { ClosingCtaSection } from "@/sections/home/closing-cta/ClosingCtaSection";
import { WorkArchiveSection } from "@/sections/work/archive/WorkArchiveSection";
import { WorkHeroSection } from "@/sections/work/hero/WorkHeroSection";

export const metadata: Metadata = {
  title: PAGE_SEO.work.title,
  description: PAGE_SEO.work.description,
};

export default function WorkPage() {
  return (
    <>
      <WorkHeroSection />
      <WorkArchiveSection />
      <ClosingCtaSection />
    </>
  );
}
