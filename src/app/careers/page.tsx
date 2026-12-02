import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore remote, hybrid, and Hyderabad creative and digital marketing roles at Innovate X Digital: Brand Strategists, Video Editors, Copywriters, Scriptwriters, Cinematographers, and Performance Marketers.",
  alternates: { canonical: "/careers" },
};

const OPEN_ROLES = [
  {
    title: "Brand Strategist",
    department: "Strategy & Brand Management",
    mode: "Hybrid · Hyderabad",
    summary:
      "Lead brand positioning, messaging frameworks, audience research, and multi-channel growth roadmaps for D2C, F&B, fashion, and tech clients.",
  },
  {
    title: "Short-Form Video Editor",
    department: "Content Studio",
    mode: "Remote / Hybrid",
    summary:
      "Edit high-retention Reels, YouTube Shorts, and campaign cuts with sharp pacing, kinetic typography, and sound design.",
  },
  {
    title: "Content & Copywriter",
    department: "Editorial & Scripts",
    mode: "Remote / Hybrid",
    summary:
      "Craft conversion web copy, video scripts, social hooks, and long-form editorial assets that move the business.",
  },
  {
    title: "Cinematographer / Videographer",
    department: "Production",
    mode: "On-site · Hyderabad",
    summary:
      "Direct and shoot commercial brand films, product photography, and studio creator reels across Hyderabad.",
  },
  {
    title: "Performance Marketing Specialist",
    department: "Growth & Paid Media",
    mode: "Remote / Hybrid",
    summary:
      "Architect and optimize Google Ads, YouTube campaigns, and Meta paid acquisition funnels with disciplined attribution.",
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          eyebrow="Careers & Creative Talent"
          titlePrefix="Build a real career in"
          titleItalic="digital craft"
          description="We equip writers, editors, strategists, cinematographers, and marketers with long-term growth paths—remote, hybrid, and on-site in Hyderabad."
        />

        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1380px] px-6 md:px-10">
            <Reveal>
              <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1E8A49]">
                    Open Opportunities
                  </span>
                  <h2 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-normal text-[#111315] sm:text-5xl">
                    Roles we&apos;re always excited to{" "}
                    <em className="italic text-[#1E8A49]">meet</em>
                    <span className="text-[#2DB563]">.</span>
                  </h2>
                </div>
                <p className="max-w-[360px] text-sm text-[#52555A]">
                  Don&apos;t see your exact title? Select &ldquo;Talent &amp;
                  Careers&rdquo; in the form below and send your portfolio.
                </p>
              </div>
            </Reveal>

            <div className="divide-y divide-[#111315]/[0.1] border-y border-[#111315]/[0.1]">
              {OPEN_ROLES.map((role, idx) => (
                <Reveal key={role.title} delay={0.05 * idx}>
                  <div className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E8A49]">
                        {role.department}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#111315]">
                        {role.title}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#676767]">
                        <MapPin className="h-3.5 w-3.5 text-[#2DB563]" />
                        {role.mode}
                      </p>
                    </div>

                    <div className="lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[#52555A] sm:text-[15px]">
                        {role.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <Link
                        href="#contact"
                        className="group inline-flex items-center gap-2 rounded-full border border-[#2DB563]/45 bg-[#ECF9F1] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1E8A49] transition-all hover:bg-[#2DB563] hover:text-white"
                      >
                        <span>Apply</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
