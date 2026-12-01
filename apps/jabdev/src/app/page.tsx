import { VoxelField } from "@/components/effects/VoxelField";
import { AboutSection } from "@/components/home/AboutSection";
import { Capabilities } from "@/components/home/Capabilities";
import { Hero } from "@/components/home/Hero";
import { LabsSection } from "@/components/home/LabsSection";
import { Marks } from "@/components/home/Marks";
import { StateSection } from "@/components/home/Statements";
import { Wave } from "@/components/home/Wave";
import { WorkSection } from "@/components/home/WorkSection";

export default function Home() {
  return (
    <main id="top">
      <VoxelField />
      <Hero />
      <Wave />
      <Capabilities />
      <StateSection />
      <Marks />
      <WorkSection />
      <AboutSection />
      <LabsSection />
    </main>
  );
}
