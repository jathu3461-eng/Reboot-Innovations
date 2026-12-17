import { HomeHero } from "@/components/sections/HomeHero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { HomeIntroAndServices } from "@/components/sections/HomeIntroAndServices";
import { HomeTechUniverse } from "@/components/sections/HomeTechUniverse";
import { HomeProjectsSpotlight } from "@/components/sections/HomeProjectsSpotlight";
import { HomeWhyAndCTA } from "@/components/sections/HomeWhyAndCTA";
import { FaqSection } from "@/components/sections/FaqSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TechMarquee />
      <HomeIntroAndServices />
      <HomeTechUniverse />
      <HomeProjectsSpotlight />
      <HomeWhyAndCTA />
      <FaqSection />
    </>
  );
}
