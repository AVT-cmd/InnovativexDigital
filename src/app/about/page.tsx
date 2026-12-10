import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Handshake,
  Search,
  Sparkles,
  Sprout,
  Stethoscope,
  Target,
  Utensils,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Innovate X Digital — a Hyderabad-based digital marketing, content, branding, and creator management agency built around measurable business growth.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Purposeful Storytelling",
    copy: "We don't create content for the sake of it. Every piece of work has a reason, a direction, and a commercial outcome it's building toward.",
    icon: Target,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
  },
  {
    title: "People First",
    copy: "Whether it's a brand, a creator, or emerging talent — we treat every relationship as long-term. We grow when you grow.",
    icon: Handshake,
    bg: "bg-[#fdf3e3]",
    color: "text-[#D4922A]",
  },
  {
    title: "Honest & Transparent",
    copy: "We tell you what you need to hear, not what you want to hear. That honesty is what builds lasting trust — and compounding results.",
    icon: Search,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
  },
  {
    title: "Bias Toward Action",
    copy: "We don't wait for perfect conditions. We ship, measure, refine, and ship again — because momentum beats perfection.",
    icon: Zap,
    bg: "bg-[#fef3c7]",
    color: "text-[#D97706]",
  },
  {
    title: "Built for the Long Run",
    copy: "Quick wins are nice. Sustainable search, brand, and conversion systems are what we actually build for every client.",
    icon: Sprout,
    bg: "bg-[#f0fdf4]",
    color: "text-[#1B5E38]",
  },
  {
    title: "Quality Without Compromise",
    copy: "We hold the bar high — on strategy, on creative craft, and on engineering speed. If it's not great, it doesn't go out.",
    icon: Sparkles,
    bg: "bg-[#fce7f3]",
    color: "text-[#DB2777]",
  },
] as const;

const JOURNEY_STEPS = [
  {
    step: "01",
    phase: "Phase 01 — The Gap",
    title: "Spotting What Brands Were Missing",
    copy: "Too many ambitious businesses had strong products yet lacked cohesive search visibility, story-led creative, and high-converting digital flagships.",
    side: "left" as const,
  },
  {
    step: "02",
    phase: "Phase 02 — Unified Stack",
    title: "Merging Creative & Performance",
    copy: "Innovate X Digital combined SEO, Google & YouTube Ads, brand design, and modern web development into one accountable growth studio in Hyderabad.",
    side: "right" as const,
  },
  {
    step: "03",
    phase: "Phase 03 — Ecosystem",
    title: "Creator & Talent Integration",
    copy: "Launching our Creator Program and Talent Roster to bridge real creative operators, storytellers, and video editors directly with growing brands.",
    side: "left" as const,
  },
  {
    step: "04",
    phase: "Present — Scaling Impact",
    title: "Compounding Digital Growth",
    copy: "Partnering with businesses across Healthcare, F&B, Women & Fashion, B2B, and Consumer Brands across India and remotely worldwide.",
    side: "right" as const,
    gold: true,
  },
] as const;

const TESTIMONIAL_SLOTS = [
  {
    quote:
      "Placeholder for verified hospitality review — replace with real client feedback on reels, brand storytelling, and weekend customer volume.",
    name: "Verified Hospitality Client",
    role: "Food & Beverage Partner",
    icon: Utensils,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
  },
  {
    quote:
      "Placeholder for verified healthcare practitioner review — replace with real client feedback on search authority and inbound patient appointments.",
    name: "Verified Medical Brand",
    role: "Healthcare & Clinic Partner",
    icon: Stethoscope,
    bg: "bg-[#fdf3e3]",
    color: "text-[#D4922A]",
  },
  {
    quote:
      "Placeholder for verified fashion & D2C brand review — replace with real client feedback on visual identity, campaign creative, and online orders.",
    name: "Verified Fashion Label",
    role: "Women's Fashion & D2C",
    icon: Sparkles,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
  },
  {
    quote:
      "Placeholder for verified enterprise & web client review — replace with real feedback on Next.js flagship performance and lead pipeline.",
    name: "Verified Enterprise Partner",
    role: "B2B & Digital Growth",
    icon: Building2,
    bg: "bg-[#f3e8ff]",
    color: "text-[#7C3AED]",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="About Us"
          titlePrefix="Where Ambition"
          titleBreak
          titleItalic="Meets Craft"
          description="We're not a typical content or marketing agency. We're a bridge — between talent and opportunity, between creativity and commerce, between ideas and measurable impact."
        />

        {/* ABOUT AGENCY */}
        <section id="about-agency" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                    <span>Who We Are</span>
                  </div>

                  <p className="font-[family-name:var(--font-serif)] text-[clamp(1.6rem,2.7vw,2.2rem)] font-semibold leading-[1.3] text-[#111111]">
                    &ldquo;We exist to close the gap between{" "}
                    <strong className="text-[#1B5E38]">great content</strong>{" "}
                    and{" "}
                    <strong className="text-[#1B5E38]">
                      real business growth.
                    </strong>
                    &rdquo;
                  </p>

                  <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    <p>
                      Innovate X Digital was built on a clear observation:
                      ambitious brands don&apos;t lack good products — they lack
                      the unified bridge connecting creative storytelling, search
                      authority, and modern digital infrastructure.
                    </p>
                    <p>
                      Too many businesses invest in ads without compelling
                      creative, or publish content with zero conversion path. Too
                      many creators earn attention without knowing how to build a
                      structured business.
                    </p>
                    <p>
                      Based in Kothaguda, Hyderabad, we unite strategy, design,
                      production, performance marketing, and web engineering to
                      solve that gap end-to-end.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        6+
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Core Capabilities
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        4
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Focus Verticals
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        100%
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Outcome Driven
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 rounded-[20px] border-l-4 border-[#1B5E38] bg-[#f4faf6] p-7">
                    <p className="text-[0.95rem] italic leading-[1.75] text-[#111111]">
                      &ldquo;Every brand has a story worth telling. Every
                      creator has a business worth building. Every talented
                      person deserves a door that opens.&rdquo;
                    </p>
                    <span className="mt-3 block font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold text-[#1B5E38]">
                      &mdash; The Innovate X Digital Operating Principle
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SIX VALUES */}
        <section id="values" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>What We Stand For</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  Six Values That{" "}
                  <span className="gradient-text">Drive Everything</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  These aren&apos;t words on a wall. They&apos;re how we actually
                  show up — for every brand, creator, and talent we work with.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.05 * idx}>
                    <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div
                        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-[#6b7280]">
                        {item.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* OUR JOURNEY TIMELINE */}
        <section id="our-journey" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-16 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Our Journey</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  From Idea to <span className="gradient-text">Impact</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  Every agency has a founding story. Ours is about seeing a
                  problem — and deciding to solve it systematically.
                </p>
              </div>
            </Reveal>

            <div className="relative space-y-8 md:space-y-10">
              <div
                aria-hidden="true"
                className="absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-[#e5e7eb] md:block"
              />

              {JOURNEY_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={0.06 * idx}>
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_56px_1fr]">
                    {item.side === "left" ? (
                      <>
                        <div className="rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-7 shadow-sm md:text-right">
                          <div className="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.1em] text-[#1B5E38]">
                            {item.phase}
                          </div>
                          <h3 className="mb-2 text-[1.05rem] font-bold text-[#111111]">
                            {item.title}
                          </h3>
                          <p className="text-[0.87rem] leading-[1.7] text-[#6b7280]">
                            {item.copy}
                          </p>
                        </div>
                        <div className="hidden justify-center md:flex">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#1B5E38] font-[family-name:var(--font-mono)] text-xs font-bold text-white shadow-[0_0_0_2px_#1B5E38]">
                            {item.step}
                          </div>
                        </div>
                        <div className="hidden md:block" />
                      </>
                    ) : (
                      <>
                        <div className="hidden md:block" />
                        <div className="hidden justify-center md:flex">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-full border-4 border-white font-[family-name:var(--font-mono)] text-xs font-bold text-white ${
                              "gold" in item && item.gold
                                ? "bg-[#D4922A] shadow-[0_0_0_2px_#D4922A]"
                                : "bg-[#1B5E38] shadow-[0_0_0_2px_#1B5E38]"
                            }`}
                          >
                            {item.step}
                          </div>
                        </div>
                        <div className="rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-7 shadow-sm">
                          <div className="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.1em] text-[#1B5E38]">
                            {item.phase}
                          </div>
                          <h3 className="mb-2 text-[1.05rem] font-bold text-[#111111]">
                            {item.title}
                          </h3>
                          <p className="text-[0.87rem] leading-[1.7] text-[#6b7280]">
                            {item.copy}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS GRID */}
        <section id="testimonials-about" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>What They Say</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  The Results Speak{" "}
                  <span className="gradient-text">For Themselves</span>
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TESTIMONIAL_SLOTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.name} delay={0.05 * idx}>
                    <div className="flex h-full flex-col rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-8 py-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div className="mb-3.5 text-[0.82rem] text-[#D4922A]">
                        &#9733;&#9733;&#9733;&#9733;&#9733;
                      </div>
                      <p className="mb-6 flex-grow text-[0.95rem] italic leading-[1.82] text-[#444444]">
                        {item.quote}
                      </p>
                      <div className="mt-auto flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${item.bg} ${item.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-[0.9rem] font-bold text-[#111111]">
                            {item.name}
                          </div>
                          <div className="text-[0.76rem] text-[#6b7280]">
                            {item.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#133f28]"
              >
                Work With Us &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
