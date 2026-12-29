import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CASE_STUDIES, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Case Studies — Verified Client Projects",
  description:
    "Explore genuine client case studies from Innovative X Digital — including Vishalta Millet Magic, Krisara Skin Clinic, and Lush Castle — with verified live links, services provided, and technologies used.",
  alternates: { canonical: `${SITE_CONFIG.url}/case-studies` },
  openGraph: {
    title: `Case Studies | ${SITE_CONFIG.name}`,
    description:
      "Verified digital marketing, branding, e-commerce, and web development case studies built by Innovative X Digital.",
    url: `${SITE_CONFIG.url}/case-studies`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

const CASE_STUDIES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: `${SITE_CONFIG.url}/case-studies`,
        },
      ],
    },
    {
      "@type": "CollectionPage",
      name: `Case Studies | ${SITE_CONFIG.name}`,
      url: `${SITE_CONFIG.url}/case-studies`,
      description:
        "Verified client case studies showcasing e-commerce, healthcare web engineering, hospitality branding, and digital growth by Innovative X Digital.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: CASE_STUDIES.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${SITE_CONFIG.url}/case-studies/${study.slug}`,
          name: study.projectName,
        })),
      },
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CASE_STUDIES_JSON_LD),
        }}
      />
      <main id="main-content">
        <PageHeader
          breadcrumb="Case Studies"
          titlePrefix="Selected"
          titleItalic="Case Studies"
          description="Real client projects delivered by Innovative X Digital — showcasing verified live websites, services provided, technologies used, and tangible outcomes without fabricated claims."
        />

        <CaseStudiesSection showHeader={false} showFooterCta={false} />

        {/* CTA Banner */}
        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="relative overflow-hidden rounded-[32px] bg-[#1B5E38] px-7 py-10 text-center sm:px-14 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,146,42,0.22) 0%, transparent 70%)",
                }}
              />
              <h2 className="relative z-[1] mb-3.5 font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold text-white">
                Ready to Build Your Next Growth Story?
              </h2>
              <p className="relative z-[1] mx-auto mb-9 max-w-[520px] text-white/80">
                Tell us about your business goals, brand identity, or website
                project — and our Hyderabad team will map a clear plan.
              </p>
              <div className="relative z-[1] flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
                >
                  Start a Project &rarr;
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-white/85 transition-all hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
