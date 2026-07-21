import type { Metadata } from "next";
import { PAGE_SEO } from "@/constants/seo";
import {
  AboutCareerSection,
  AboutClosingSection,
  AboutHowIWorkSection,
  AboutIntroSection,
  AboutPhilosophySection,
  AboutSkillsSection,
} from "@/sections/about/intro/AboutIntroSection";

export const metadata: Metadata = {
  title: PAGE_SEO.about.title,
  description: PAGE_SEO.about.description,
};

export default function AboutPage() {
  return (
    <>
      <AboutIntroSection />
      <AboutPhilosophySection />
      <AboutCareerSection />
      <AboutHowIWorkSection />
      <AboutSkillsSection />
      <AboutClosingSection />
    </>
  );
}
