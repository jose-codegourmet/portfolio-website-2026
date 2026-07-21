import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import { CapabilitiesPreviewSection } from "@/sections/home/capabilities-preview/CapabilitiesPreviewSection";
import { ClosingCtaSection } from "@/sections/home/closing-cta/ClosingCtaSection";
import { ExperienceProofSection } from "@/sections/home/experience-proof/ExperienceProofSection";
import { HeroSection } from "@/sections/home/hero/HeroSection";
import { MarqueeSection } from "@/sections/home/marquee/MarqueeSection";
import { PointOfViewSection } from "@/sections/home/point-of-view/PointOfViewSection";
import { SelectedWorkSection } from "@/sections/home/selected-work/SelectedWorkSection";

export const metadata: Metadata = {
  title: PAGE_SEO.home.title,
  description: PAGE_SEO.home.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <PointOfViewSection />
      <CapabilitiesPreviewSection />
      <SelectedWorkSection />
      <ExperienceProofSection />
      <ClosingCtaSection />
    </>
  );
}
