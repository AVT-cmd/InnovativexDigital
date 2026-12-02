import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ServicesSection } from "@/components/ServicesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Innovate X Digital services: Content Creation, Brand Management, SEO & Performance Marketing, Website Design & Development, and Talent & Creator Management.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          eyebrow="Our Services"
          titlePrefix="End-to-end content, brand &"
          titleItalic="growth systems"
          description="No cookie-cutter retainers. Every engagement combines strategy, creative production, and digital marketing around your business goals."
        />
        <ServicesSection />
        <IndustriesSection />
        <ProcessSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
