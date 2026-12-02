import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Innovate X Digital in Hyderabad for brand collaborations, SEO, performance marketing, content production, web design, or careers.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          eyebrow="Contact Innovate X Digital"
          titlePrefix="Let's build something"
          titleItalic="impossible to ignore"
          description="Reach out for brand collaborations, performance marketing, content production, web design, or creative careers. We typically respond within 1–2 working days."
        />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
