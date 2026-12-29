import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Security & Responsible Disclosure Policy",
  description: `Security architecture and RFC 9116 responsible vulnerability disclosure guidelines for ${SITE_CONFIG.name}.`,
  alternates: { canonical: `${SITE_CONFIG.url}/security-policy` },
  openGraph: {
    title: `Security Policy | ${SITE_CONFIG.name}`,
    description: `Security architecture and RFC 9116 responsible vulnerability disclosure guidelines for ${SITE_CONFIG.name}.`,
    url: `${SITE_CONFIG.url}/security-policy`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

export default function SecurityPolicyPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Security Policy"
          titlePrefix="Security &"
          titleItalic="Disclosure"
          description={`How ${SITE_CONFIG.name} protects client inquiries, web infrastructure, and handles responsible security reports.`}
        />

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[820px] space-y-6 px-6 text-sm leading-relaxed text-[#52555A] sm:text-base md:px-10">
            <div>
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#111111]">
                1. Security Architecture
              </h2>
              <p className="mt-3">
                {SITE_CONFIG.name} enforces HTTPS transport security (HSTS
                preload), strict Content-Security-Policy (CSP) directives,
                clickjacking protection (<code>X-Frame-Options: DENY</code> and{" "}
                <code>frame-ancestors &apos;none&apos;</code>), MIME-sniffing
                prevention, cross-origin opener isolation, and Global Privacy
                Control (<code>/.well-known/gpc.json</code>).
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#111111]">
                2. Form &amp; API Protection
              </h2>
              <p className="mt-3">
                All submission endpoints enforce same-origin verification,
                strict JSON content-type checks, payload size limits, per-IP
                sliding-window rate limiting, honeypot anti-bot fields, and
                control-character / HTML sanitization.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#111111]">
                3. Responsible Vulnerability Disclosure (RFC 9116)
              </h2>
              <p className="mt-3">
                If you identify a potential security vulnerability on{" "}
                <code>{SITE_CONFIG.domain}</code>, please email{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#1B5E38] underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                with reproduction details. Our machine-readable disclosure file
                is published at{" "}
                <Link
                  href="/.well-known/security.txt"
                  className="font-semibold text-[#1B5E38] underline underline-offset-4"
                >
                  /.well-known/security.txt
                </Link>
                . We acknowledge valid reports within 48 hours.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
