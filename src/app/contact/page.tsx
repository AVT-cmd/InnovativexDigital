import type { Metadata } from "next";
import { ContactInteractive } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Innovate X Digital in Kothaguda, Hyderabad (+91 8074 951 015, innovativexdigital@gmail.com) for Digital Growth, SEO, Personal Branding, Creative Studio, Websites, AI Chatbots, or Creator Program.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${SITE_CONFIG.name} — Hyderabad Digital Marketing & Personal Branding Agency`,
    description:
      "Book a free strategy call or visit our Kothaguda, Hyderabad studio. We respond within 1–2 working days.",
    url: `${SITE_CONFIG.url}/contact`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

const CONTACT_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: `${SITE_CONFIG.url}/contact`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What industries and clients do you work with?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We serve 15+ verticals including Real Estate, Healthcare & Doctors, Education, Restaurants & Cafes, Hospitality, Fashion & Lifestyle, E-Commerce, Construction, Finance, Startups, Manufacturing, Technology, Personal Brands, Influencers, and Corporate Businesses — with 180+ happy clients.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer Personal Branding for founders, doctors, and executives?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Personal Branding is one of our core pillars covering Personal Brand Strategy, LinkedIn Growth, Instagram Branding, Thought Leadership Content, PR & Media Positioning, Podcast Positioning, Public Speaking Brand, Executive Content Creation, and Reputation Management.",
          },
        },
        {
          "@type": "Question",
          name: "What Technology & AI solutions do you build?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We design and engineer custom Websites, E-Commerce storefronts, Landing Pages, Mobile Apps, CRM Integrations, WhatsApp API Automations, AI Chatbots, and real-time Marketing Dashboards.",
          },
        },
        {
          "@type": "Question",
          name: "How quickly do you respond to enquiries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `We respond to all enquiries within 1–2 working days. For urgent project discussions, call or WhatsApp us directly at ${SITE_CONFIG.phone}.`,
          },
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CONTACT_FAQ_JSON_LD),
        }}
      />
      <main id="main-content">
        <PageHeader
          breadcrumb="Contact Us"
          titlePrefix="Let's Build Something"
          titleItalic="Extraordinary"
          description="Whether you're launching a new business, scaling an established brand, or building a powerful personal identity — Innovate X Digital is your trusted growth partner."
        />
        <ContactInteractive />
      </main>
      <Footer />
    </>
  );
}
