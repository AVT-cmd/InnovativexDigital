import { HeroSection } from "@/components/HeroSection";
import { BrandIntroSection } from "@/components/BrandIntroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { TeamTalentSection } from "@/components/TeamTalentSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InstagramStorySection } from "@/components/InstagramStorySection";
import { CreatorProgramSection } from "@/components/CreatorProgramSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <BrandIntroSection />
        <ServicesSection />
        <IndustriesSection />
        <TeamTalentSection />
        <BrandLogosSection />
        <TestimonialsSection />
        <InstagramStorySection />
        <CreatorProgramSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </>
  );
}
