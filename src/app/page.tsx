import { HeroSection } from "@/components/HeroSection";
import { BrandIntroSection } from "@/components/BrandIntroSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { TeamTalentSection } from "@/components/TeamTalentSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InstagramStorySection } from "@/components/InstagramStorySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <BrandIntroSection />
        <IndustriesSection />
        <TeamTalentSection />
        <BrandLogosSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <InstagramStorySection />
      </main>

      <Footer />
    </>
  );
}
