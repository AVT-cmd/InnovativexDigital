import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we handle contact inquiries, creator applications, and newsletter subscriptions.`,
  alternates: { canonical: `${SITE_CONFIG.url}/privacy-policy` },
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we handle contact inquiries, creator applications, and newsletter subscriptions.`,
    url: `${SITE_CONFIG.url}/privacy-policy`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Privacy Policy"
          titlePrefix="Privacy"
          titleItalic="Policy"
          description={`How ${SITE_CONFIG.name} collects, uses, and protects information submitted through our website.`}
        />

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[820px] space-y-6 px-6 text-sm leading-relaxed text-[#52555A] sm:text-base md:px-10">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                We only collect information you voluntarily submit through our
                contact form, Creator Program application, or newsletter signup
                (such as your name, email address, brand or social handle, and
                project details).
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                2. How We Use Your Information
              </h2>
              <p className="mt-3">
                Submitted details are used solely to respond to your inquiry,
                evaluate Creator Program or career applications, or send agency
                updates you opted into. We never sell your personal information.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                3. Data Security &amp; Contact
              </h2>
              <p className="mt-3">
                We apply transport encryption, strict HTTP security headers,
                input sanitization, and rate limiting across our web endpoints.
                To request deletion of your data or report a security issue,
                contact us at{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-[#1E8A49] underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
