import type { Metadata } from "next";
import {
  Briefcase,
  Globe,
  GraduationCap,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { CareersInteractive } from "@/components/CareersClient";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Careers — Digital Marketing, Content & Creative Roles",
  description:
    "Explore remote, hybrid, and Hyderabad creative and digital marketing roles at Innovative X Digital: Copywriters, Video Editors, Cinematographers, Brand Strategists, and Performance Marketers.",
  alternates: { canonical: `${SITE_CONFIG.url}/careers` },
  openGraph: {
    title: `Careers at ${SITE_CONFIG.name}`,
    description:
      "Join our Hyderabad & remote team across content, video production, brand strategy, and performance marketing.",
    url: `${SITE_CONFIG.url}/careers`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

const WHY_CARDS = [
  {
    icon: Rocket,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
    title: "Real Work, Real Impact",
    copy: "You won't be on the bench. From day one, you'll work on live brand campaigns, SEO/performance pipelines, and creative work that actually matters.",
  },
  {
    icon: GraduationCap,
    bg: "bg-[#fdf3e3]",
    color: "text-[#D4922A]",
    title: "Learn as You Go",
    copy: "No micromanagement, no rigid bureaucracy. We believe the sharpest growth happens when you're shipping real campaigns with real stakes.",
  },
  {
    icon: Globe,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
    title: "Remote Friendly",
    copy: "Most of our roles are remote or hybrid. We care about your output and craft — not where you sit when you produce it.",
  },
  {
    icon: Users,
    bg: "bg-[#f0fdf4]",
    color: "text-[#1B5E38]",
    title: "A Tight-Knit Team",
    copy: "We're a focused, collaborative studio. Your ideas get heard quickly and you directly shape how our clients grow.",
  },
  {
    icon: Briefcase,
    bg: "bg-[#fef3c7]",
    color: "text-[#D97706]",
    title: "Career Growth",
    copy: "The people who step up early grow into creative leads, strategists, and owners across client verticals.",
  },
  {
    icon: Sparkles,
    bg: "bg-[#fce7f3]",
    color: "text-[#DB2777]",
    title: "Creative Freedom",
    copy: "We hire people we trust — and then let them do their best work. High standards without needless approval loops.",
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Careers"
          titlePrefix="Build Your Craft"
          titleBreak
          titleItalic="on Live Client Work"
          description="Remote, hybrid, and Hyderabad opportunities for copywriters, editors, designers, developers, and performance marketers who care about sharp execution."
        />

        {/* WHY JOIN */}
        <section id="why-join" className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Why Innovative X Digital</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  A Place That{" "}
                  <span className="gradient-text">Invests in You</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  We&apos;re not just hiring people to fill roles. We&apos;re
                  building a team of people who want to grow — and giving them
                  the studio environment to do it.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={0.05 * idx}>
                    <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-8 transition-all hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div
                        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${card.bg} ${card.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-[#111111]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-[0.88rem] leading-[1.7] text-[#6b7280]">
                        {card.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <CareersInteractive />

        {/* CULTURE QUOTE (#culture) */}
        <section id="culture" className="bg-[#1B5E38] py-12 text-white sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-white/85">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Our Culture</span>
              </div>
            </div>

            <div className="mx-auto max-w-[680px] text-center font-[family-name:var(--font-serif)] text-[clamp(1.3rem,2.5vw,1.9rem)] italic leading-[1.55] text-white/90">
              &ldquo;We don&apos;t hire people to fit a role — we build roles
              around{" "}
              <strong className="not-italic text-[#D4922A]">
                exceptional people.
              </strong>{" "}
              If you&apos;re driven, creative, and genuinely care about quality,
              there&apos;s a place for you here.&rdquo;
            </div>

            <div className="mt-10 text-center">
              <a
                href="#apply-careers"
                className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/30 bg-white px-7 py-3 text-[0.9rem] font-semibold text-[#1B5E38] transition-all hover:-translate-y-0.5 hover:bg-[#eaf4ee]"
              >
                Apply Now &rarr;
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
