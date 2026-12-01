import { VoxelField } from "@/components/effects/VoxelField";
import { AboutSection } from "@/components/home/AboutSection";
import { Capabilities } from "@/components/home/Capabilities";
import { Hero } from "@/components/home/Hero";
import { LabsSection } from "@/components/home/LabsSection";
import { Marks } from "@/components/home/Marks";
import { SkillsSection } from "@/components/home/SkillsSection";
import { StatementSection } from "@/components/home/StatementSection";
import { StateSection } from "@/components/home/Statements";
import { Wave } from "@/components/home/Wave";
import { WorkSection } from "@/components/home/WorkSection";
import { HeroFade } from "@/components/motion/HeroFade";
import { HOME_VOXELS } from "@/data/voxels";

export default function Home() {
  return (
    <main id="top">
      <VoxelField layout={HOME_VOXELS} />
      <HeroFade />
      <Hero />
      <Wave />
      <StatementSection />
      <AboutSection />
      <StateSection />
      <Marks />
      <Capabilities />
      <SkillsSection />
      <WorkSection />
      <LabsSection />
    </main>
  );
}
