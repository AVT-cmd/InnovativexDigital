import type { Metadata } from "next";
import { ContactInteractive } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Innovate X Digital in Kothaguda, Hyderabad for content creation, brand management, SEO, Google Ads, web development, creator program, or careers.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Contact Us"
          titlePrefix="Let's Build Something"
          titleItalic="Together"
          description="Whether you're a brand looking to grow, a creator ready to monetise, or a talented person looking for a door — we'd love to hear from you."
        />
        <ContactInteractive />
      </main>
      <Footer />
    </>
  );
}
