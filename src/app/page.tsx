import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { BrandIntroSection } from "@/components/BrandIntroSection";
import { WhoWeHelpSection } from "@/components/WhoWeHelpSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { TeamTalentSection } from "@/components/TeamTalentSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PricingSection } from "@/components/PricingSection";
import { InstagramAuditSection } from "@/components/InstagramAuditSection";
import { InstagramStorySection } from "@/components/InstagramStorySection";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Digital Marketing & Personal Branding Agency in Hyderabad`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Digital Marketing & Personal Branding Agency in Hyderabad`,
    description: SITE_CONFIG.description,
    images: ["/images/og-cover.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <BrandIntroSection />
        <WhoWeHelpSection />
        <IndustriesSection />
        <TeamTalentSection />
        <BrandLogosSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <PricingSection />
        <InstagramAuditSection />
        <InstagramStorySection />
      </main>

      <Footer />
    </>
  );
}
