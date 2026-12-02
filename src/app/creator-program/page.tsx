import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CreatorProgramSection } from "@/components/CreatorProgramSection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Creator Program",
  description:
    "Join the Innovate X Digital Creator Program—free to apply for Indian and global creators (500 to 500,000+ followers) seeking niche strategy, monetization, brand deals, and operator mentorship.",
  alternates: { canonical: "/creator-program" },
};

const FAQS = [
  {
    q: "Who is the Creator Program built for?",
    a: "Creators across Instagram, YouTube, and LinkedIn—from emerging micro-creators (500+ followers) to established voices (500,000+ followers)—who want to build a structured business around their audience.",
  },
  {
    q: "Is there any upfront fee to apply?",
    a: "No. The Creator Program is completely free to apply. We review applications based on consistency, niche clarity, and growth intent.",
  },
  {
    q: "What support do accepted creators receive?",
    a: "Accepted creators get custom niche and monetization roadmaps, facilitated brand partnership opportunities, operator mentorship, production workflows, and access to our private creator community.",
  },
  {
    q: "How quickly will I hear back after applying?",
    a: "Our talent and creator team reviews every application and responds within 2 working days.",
  },
] as const;

export default function CreatorProgramPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          eyebrow="Creator Program · 500 to 500K+ Followers"
          titlePrefix="From content creator to"
          titleItalic="audience business"
          description="A free-to-apply initiative equipping creators with custom monetization frameworks, brand deals, operator mentorship, and a private creator community."
        />

        <CreatorProgramSection />

        <section className="border-t border-[#111315]/[0.07] bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[960px] px-6 md:px-10">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#1E8A49]">
                  Frequently Asked Questions
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#111315] sm:text-5xl">
                Everything you need to{" "}
                <em className="italic text-[#1E8A49]">know</em>
                <span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>

            <div className="mt-12 divide-y divide-[#111315]/[0.09] border-y border-[#111315]/[0.09]">
              {FAQS.map((item, idx) => (
                <Reveal key={item.q} delay={0.05 * idx}>
                  <div className="py-7">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111315] sm:text-xl">
                      {item.q}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#52555A] sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
