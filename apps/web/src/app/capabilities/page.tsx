import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import {
  CapabilitiesHeroSection,
  CapabilitiesListSection,
} from "@/sections/capabilities/hero/CapabilitiesHeroSection";
import { ClosingCtaSection } from "@/sections/home/closing-cta/ClosingCtaSection";

export const metadata: Metadata = {
  title: PAGE_SEO.capabilities.title,
  description: PAGE_SEO.capabilities.description,
};

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHeroSection />
      <CapabilitiesListSection />
      <ClosingCtaSection />
    </>
  );
}
