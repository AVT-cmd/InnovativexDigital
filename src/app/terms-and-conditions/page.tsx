import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of the ${SITE_CONFIG.name} website and inquiry services.`,
  alternates: { canonical: `${SITE_CONFIG.url}/terms-and-conditions` },
  openGraph: {
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: `Terms and Conditions governing use of the ${SITE_CONFIG.name} website and inquiry services.`,
    url: `${SITE_CONFIG.url}/terms-and-conditions`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

export default function TermsPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Terms & Conditions"
          titlePrefix="Terms &"
          titleItalic="Conditions"
          description={`Terms governing access to ${SITE_CONFIG.url} and digital services provided by ${SITE_CONFIG.name}.`}
        />

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[820px] space-y-6 px-6 text-sm leading-relaxed text-[#52555A] sm:text-base md:px-10">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                1. Use of Website
              </h2>
              <p className="mt-3">
                All branding, visual design, copy, and digital assets on this
                website are owned by {SITE_CONFIG.name} unless otherwise noted.
                You may not scrape, reproduce, or abuse our forms or API
                endpoints.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                2. Project Engagements &amp; Creator Program
              </h2>
              <p className="mt-3">
                Submitting a contact inquiry or Creator Program application does
                not constitute a binding contract. Formal scopes, deliverables,
                and timelines are established via separate written agreements.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                3. Contact Information
              </h2>
              <p className="mt-3">
                Questions regarding these terms can be directed to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-[#1E8A49] underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                or our office at {SITE_CONFIG.address.full}.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
