import { Navbar } from "@/components/Navbar";
import { StoryHero } from "@/components/StoryHero";
import { StoryGallery } from "@/components/StoryGallery";
import { FirstCultivationSection } from "@/components/FirstCultivationSection";
import { SouthernStatesSeedsSection } from "@/components/SouthernStatesSeedsSection";
import { CheruvalaRamanSection } from "@/components/CheruvalaRamanSection";
import { SpoonToGrainsScrollSection } from "@/components/SpoonToGrainsScrollSection";
import { EarningTrustStickySection } from "@/components/EarningTrustStickySection";
import { ExpansionToMoreAcresSection } from "@/components/ExpansionToMoreAcresSection";
import { Year2025IntroSection } from "@/components/Year2025IntroSection";
import { DebalDebSection } from "@/components/DebalDebSection";
import { NaturalFarmingPipelineSection } from "@/components/NaturalFarmingPipelineSection";
import { PestManagementSection } from "@/components/PestManagementSection";
import { SeedPreservationPotSection } from "@/components/SeedPreservationPotSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5EE]">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <div className="flex min-h-[calc(100vh-74px)] flex-col">
          <StoryHero />
        </div>
        <StoryGallery />
        <FirstCultivationSection />
        <SouthernStatesSeedsSection />
        <CheruvalaRamanSection />
        <SpoonToGrainsScrollSection />
        <EarningTrustStickySection />
        <ExpansionToMoreAcresSection />
        <Year2025IntroSection />
        <DebalDebSection />
        <NaturalFarmingPipelineSection />
        <PestManagementSection />
        <SeedPreservationPotSection />
      </main>
    </div>
  );
}
