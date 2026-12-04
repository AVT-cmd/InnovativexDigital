import Link from "next/link";
import { ArrowRight, Building2, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const AUDIENCE_PILLARS = [
  {
    icon: Building2,
    iconBg: "bg-[#E0EDFF]",
    iconColor: "text-[#2563EB]",
    title: "For Brands & Businesses",
    description:
      "End-to-end SEO, performance marketing, short-form reels, and flagship websites designed to drive real commercial pipeline.",
    href: "/services",
    cta: "Explore Brand Services",
  },
  {
    icon: Sparkles,
    iconBg: "bg-[#EAF7EF]",
    iconColor: "text-[#1D6F42]",
    title: "For Creators & Influencers",
    description:
      "Positioning, content systems, and structured brand-deal monetization through our free-to-apply Creator Program.",
    href: "/creator-program",
    cta: "Join Creator Program",
  },
  {
    icon: Users,
    iconBg: "bg-[#FEF3C7]",
    iconColor: "text-[#D97706]",
    title: "For Creative Talent",
    description:
      "Mentorship and real studio careers for video editors, writers, designers, strategists, and camera professionals.",
    href: "/careers",
    cta: "View Open Roles",
  },
] as const;

export function BrandIntroSection() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D6F42]">
                Who We Build For
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Closing The Gap Between{" "}
              <span className="text-[#1D6F42]">Creativity &amp; Growth</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              Innovate X Digital unites creative storytelling, search authority,
              and modern web engineering under one roof — built for brands,
              creators, and emerging talent.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {AUDIENCE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={0.06 * idx}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-2xl">
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5EAE7] bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#1D6F42] hover:shadow-[0_18px_40px_rgba(29,111,66,0.1)]">
                    <div>
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${pillar.iconBg} ${pillar.iconColor}`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-[#111315]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4">
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D6F42] transition-colors hover:text-[#155733]"
                      >
                        <span>{pillar.cta}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
