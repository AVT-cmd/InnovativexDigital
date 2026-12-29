import type { Metadata } from "next";
import {
  BarChart3,
  Briefcase,
  Camera,
  Check,
  Compass,
  GraduationCap,
  Mic,
  PenTool,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { CreatorApplicationForm } from "@/components/CreatorProgramClient";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Creator Program — Monetisation & Brand Deals for Creators",
  description:
    "Join the Innovative X Digital Creator Program — free to apply for Indian and global creators (500 to 500,000 followers) seeking custom monetization strategies, brand deals, and operator mentorship.",
  alternates: { canonical: `${SITE_CONFIG.url}/creator-program` },
  openGraph: {
    title: `Creator Program | ${SITE_CONFIG.name}`,
    description:
      "Turn your audience into a business — free to apply for creators from 500 to 500K followers.",
    url: `${SITE_CONFIG.url}/creator-program`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

export default function CreatorProgramPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Creator Program"
          titlePrefix="Turn Your Audience"
          titleBreak
          titleItalic="Into a Sustainable Business"
          description="A separate partner initiative for independent creators across India — combining monetisation planning, brand partnership outreach, and practical studio mentorship."
          ctaLabel="Apply — It's Free →"
          ctaHref="#apply"
          showWave={false}
        />

        {/* THE PROGRAMME (Dark Charcoal Section Matching Narrativex #program-explainer) */}
        <section id="program-explainer" className="bg-[#111111] py-12 text-white sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#D4922A]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>The Programme</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-white">
                  What is the Innovative X Digital{" "}
                  <em className="italic text-[#D4922A]">Creator Program?</em>
                </h2>

                <p className="mx-auto mt-3.5 max-w-[560px] text-[1.02rem] leading-[1.78] text-white/65">
                  Free to apply. Built for Indian creators. 500 to 500,000
                  followers — all welcome.
                </p>
              </div>
            </Reveal>

            <div className="my-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {[
                {
                  num: "01",
                  title: "Niche & Monetisation Strategy",
                  copy: "Custom strategy — not a template. Built around your content, audience, and income goals.",
                },
                {
                  num: "02",
                  title: "Brand Deals",
                  copy: "Facilitated partnerships through Innovative X Digital's partner network. We pitch, you create.",
                },
                {
                  num: "03",
                  title: "Operator Mentorship",
                  copy: "Guidance from people who've built brands and run performance & content campaigns — not just content coaches.",
                },
                {
                  num: "04",
                  title: "Private Creator Community",
                  copy: "Access to a vetted network of creators. Collaborate, learn, and grow together.",
                },
              ].map((card, idx) => (
                <Reveal key={card.num} delay={0.07 * idx}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-[#D4922A]/60">
                    <div className="mb-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#D4922A]">
                      {card.num}
                    </div>
                    <h4 className="mb-2 text-lg font-bold text-white">
                      {card.title}
                    </h4>
                    <p className="text-[0.88rem] leading-[1.7] text-white/60">
                      {card.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Eligibility Bar Pill */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/10 bg-white/[0.05] px-7 py-4 text-[0.85rem] text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#D4922A]" /> Video
              </span>
              <span className="text-white/25">&middot;</span>
              <span className="inline-flex items-center gap-1.5">
                <PenTool className="h-3.5 w-3.5 text-[#D4922A]" /> Writing
              </span>
              <span className="text-white/25">&middot;</span>
              <span className="inline-flex items-center gap-1.5">
                <Mic className="h-3.5 w-3.5 text-[#D4922A]" /> Podcasting
              </span>
              <span className="text-white/25">&middot;</span>
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-[#D4922A]" /> Photography
              </span>
              <span className="text-white/25">&middot;</span>
              <span>500 &rarr; 500K followers</span>
              <span className="text-white/25">&middot;</span>
              <span className="font-semibold text-[#D4922A]">
                Reviewed in 2–5 days
              </span>
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR */}
        <section id="who-its-for" className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Who It&apos;s For</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  Built for{" "}
                  <span className="gradient-text">Every Kind of Creator</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  If you create — whether that&apos;s video, writing,
                  photography, podcasts, or social media — there&apos;s a place
                  for you in this programme.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  icon: Mic,
                  bg: "bg-[#eaf4ee]",
                  color: "text-[#1B5E38]",
                  title: "The Storyteller",
                  role: "Video Creator · Podcaster",
                  copy: "You create compelling content but haven't found a consistent way to monetise it. We build the business model around your voice and your audience.",
                },
                {
                  icon: PenTool,
                  bg: "bg-[#fdf3e3]",
                  color: "text-[#D4922A]",
                  title: "The Writer",
                  role: "Blogger · Copywriter · Newsletter",
                  copy: "Words are your craft. We help you package your writing into products, services, and retainer relationships that brands actually pay for.",
                },
                {
                  icon: Smartphone,
                  bg: "bg-[#dbeafe]",
                  color: "text-[#2563EB]",
                  title: "The Builder",
                  role: "Social Media Creator",
                  copy: "You understand platforms better than anyone. We translate that expertise into a full creative career — with income streams beyond posting.",
                },
              ].map((persona, idx) => {
                const Icon = persona.icon;
                return (
                  <Reveal key={persona.title} delay={0.07 * idx}>
                    <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div
                        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${persona.bg} ${persona.color}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#111111]">
                        {persona.title}
                      </h3>
                      <span className="mt-1 block font-[family-name:var(--font-mono)] text-xs font-medium text-[#1B5E38]">
                        {persona.role}
                      </span>
                      <p className="mt-3.5 text-[0.9rem] leading-[1.7] text-[#6b7280]">
                        {persona.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="bg-[#f7f8f6] py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>How It Works</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  A Clear Path from{" "}
                  <em className="italic text-[#1B5E38]">
                    Creator to Business Owner
                  </em>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  The programme is built around four phases. Each one builds on
                  the last.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  num: "01",
                  title: "Business Foundation",
                  copy: "We start by defining your niche with precision, identifying your ideal audience, and building your creator business structure.",
                },
                {
                  num: "02",
                  title: "Monetisation Strategy",
                  copy: "Brand deals, digital products, communities, courses — we map the revenue streams that make sense for your content and audience.",
                },
                {
                  num: "03",
                  title: "Brand Partnerships",
                  copy: "We connect you with brands looking for authentic collaborations, handling outreach, deal structure, and negotiation.",
                },
                {
                  num: "04",
                  title: "Growth & Community",
                  copy: "Join a network of driven creators at various stages of growth. Collaborate, learn, and scale with ongoing support.",
                },
              ].map((step, idx) => (
                <Reveal key={step.num} delay={0.07 * idx}>
                  <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-7 transition-all hover:border-[#1B5E38] hover:shadow-md">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B5E38] font-[family-name:var(--font-mono)] text-xs font-bold text-white">
                      {step.num}
                    </div>
                    <h3 className="mb-2.5 text-lg font-bold text-[#111111]">
                      {step.title}
                    </h3>
                    <p className="text-[0.87rem] leading-[1.7] text-[#6b7280]">
                      {step.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT YOU GET */}
        <section id="what-you-get" className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>What You Get</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  Everything You Need to{" "}
                  <span className="gradient-text">Grow</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  Not theory. Not a course. Actual support, real connections, and
                  a system that works for your specific type of content.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Compass,
                  title: "Personalised Strategy",
                  copy: "A custom roadmap built around your content, audience, and income goals — not a generic template.",
                },
                {
                  icon: Briefcase,
                  title: "Brand Deal Access",
                  copy: "Direct introductions to brands aligned with your niche. We facilitate, you create.",
                },
                {
                  icon: TrendingUp,
                  title: "Monetisation Playbook",
                  copy: "Know exactly which revenue streams to activate, in what order, and how to price them.",
                },
                {
                  icon: Users,
                  title: "Creator Community",
                  copy: "A private network of creators, with regular check-ins, collaborations, and shared learnings.",
                },
                {
                  icon: GraduationCap,
                  title: "Ongoing Mentorship",
                  copy: "Access to experienced guidance as you grow — not just a one-time consultation.",
                },
                {
                  icon: BarChart3,
                  title: "Analytics & Review",
                  copy: "Regular content performance reviews with actionable recommendations to keep improving.",
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={0.05 * idx}>
                    <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-8 transition-all hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#1B5E38]">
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

        {/* APPLICATION SPLIT SECTION */}
        <section id="apply" className="bg-[#f4faf6] py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <Reveal>
                <div className="pt-2">
                  <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                    <span>Apply Now</span>
                  </div>

                  <h2 className="mb-4 font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                    Ready to Build Your{" "}
                    <span className="gradient-text">Creator Business?</span>
                  </h2>

                  <p className="mb-7 text-[1rem] leading-[1.78] text-[#6b7280]">
                    The application is free and takes 3 minutes. We review every
                    submission and respond within 2–5 working days.
                  </p>

                  <ul className="space-y-3">
                    {[
                      "Free to apply — no cost to join the programme",
                      "Open to creators at any stage — from 500 to 500K followers",
                      "All content types welcome — video, writing, audio, photography",
                      "India-based creators prioritised, global applications reviewed",
                      "We respond to every application within 2–5 working days",
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[0.92rem] text-[#111111]"
                      >
                        <span className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#1B5E38] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-[20px] border border-[#e5e7eb] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:p-10">
                  <h3 className="mb-2 text-[1.2rem] font-bold text-[#111111]">
                    Creator Application
                  </h3>
                  <p className="mb-6 text-[0.88rem] text-[#6b7280]">
                    Tell us about you and your content.
                  </p>
                  <CreatorApplicationForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
