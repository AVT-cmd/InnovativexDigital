import { HeroSection } from "@/components/HeroSection";
import { BrandIntroSection } from "@/components/BrandIntroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ProcessSection } from "@/components/ProcessSection";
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
        <FeaturedWorkSection />
        <BrandLogosSection />
        <TestimonialsSection />
        <ProcessSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </>
  );
}
