import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import { ClosingCtaSection } from "@/sections/home/closing-cta/ClosingCtaSection";
import { LabsGridSection } from "@/sections/labs/grid/LabsGridSection";
import { LabsHeroSection } from "@/sections/labs/hero/LabsHeroSection";

export const metadata: Metadata = {
  title: PAGE_SEO.labs.title,
  description: PAGE_SEO.labs.description,
};

export default function LabsPage() {
  return (
    <>
      <LabsHeroSection />
      <LabsGridSection />
      <ClosingCtaSection />
    </>
  );
}
