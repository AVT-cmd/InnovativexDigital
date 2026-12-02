import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { BrandIntroSection } from "@/components/BrandIntroSection";
import { TeamTalentSection } from "@/components/TeamTalentSection";
import { ProcessSection } from "@/components/ProcessSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Innovate X Digital—a Hyderabad-based digital marketing, content production, branding, and creator management agency built around measurable business growth.",
  alternates: { canonical: "/about" },
};

const AUDIENCES = [
  {
    code: "01",
    title: "For Brands & Businesses",
    copy: "We build full-funnel digital presence—combining SEO, paid acquisition, high-speed web design, and short-form content systems that convert attention into pipeline.",
    href: "/services",
    cta: "Explore Services",
  },
  {
    code: "02",
    title: "For Content Creators",
    copy: "Through our free-to-apply Creator Program, we help creators from 500 to 500,000+ followers structure monetization, land brand deals, and turn their audience into a durable business.",
    href: "/creator-program",
    cta: "Join Creator Program",
  },
  {
    code: "03",
    title: "For Creative Talent",
    copy: "We scout, mentor, and pair writers, video editors, cinematographers, and strategists with brands that value high craft—building real careers instead of one-off gigs.",
    href: "/careers",
    cta: "View Open Roles",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          eyebrow="About Innovate X Digital"
          titlePrefix="Great creative only matters when it"
          titleItalic="moves the business"
          description="Headquartered in Hyderabad and working remotely with ambitious teams globally, Innovate X Digital bridges creative storytelling, creator ecosystems, and performance technology."
        />

        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1380px] px-6 md:px-10">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#1E8A49]">
                  Who We Serve
                </span>
              </div>
              <h2 className="max-w-[780px] font-[family-name:var(--font-serif)] text-4xl font-normal leading-[1.05] text-[#111315] sm:text-5xl">
                One studio uniting <em className="italic text-[#1E8A49]">brands</em>,
                creators, and creative talent<span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {AUDIENCES.map((item, idx) => (
                <Reveal key={item.code} delay={0.07 * idx}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#111315]/[0.09] bg-[#F7F9F8] p-8 sm:p-10">
                    <div>
                      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1E8A49]">
                        {item.code}
                      </span>
                      <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#111315]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-[#52555A] sm:text-[15px]">
                        {item.copy}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1E8A49] transition-colors hover:text-[#111315]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <BrandIntroSection />
        <TeamTalentSection />
        <IndustriesSection />
        <ProcessSection />
      </main>
      <Footer />
    </>
  );
}
