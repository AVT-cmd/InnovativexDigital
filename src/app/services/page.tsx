import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BarChart3,
  Bot,
  Briefcase,
  Camera,
  Check,
  Clapperboard,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  Mic,
  Palette,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Sprout,
  TrendingUp,
  UserCheck,
  Video,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { PricingSection } from "@/components/PricingSection";
import { Reveal } from "@/components/Reveal";
import { PROCESS_STEPS, SERVICES, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Digital Marketing, Personal Branding & AI Tech Services",
  description:
    "Explore Innovate X Digital services in Hyderabad: Digital Growth (SEO & Performance Ads), Personal Branding for Founders & Doctors, Creative Studio, and Tech + AI Solutions.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Our Services | ${SITE_CONFIG.name}`,
    description:
      "Digital Growth, Personal Branding, Creative Studio, and Tech + AI Solutions built for measurable ROI.",
    url: `${SITE_CONFIG.url}/services`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

const SERVICES_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Our Services",
          item: `${SITE_CONFIG.url}/services`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: `${SITE_CONFIG.name} Service Pillars`,
      itemListElement: SERVICES.map((svc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Service",
          name: svc.title,
          description: svc.description,
          provider: { "@id": `${SITE_CONFIG.url}/#organization` },
          areaServed: "India",
        },
      })),
    },
  ],
};

const PROCESS_ICONS = [Search, Compass, Palette, Rocket, BarChart3, TrendingUp] as const;

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSON_LD) }}
      />
      <main id="main-content">
        <PageHeader
          breadcrumb="Our Services"
          titlePrefix="What We"
          titleItalic="Do"
          description="Four integrated growth pillars — Digital Growth, Personal Branding, Creative Studio, and Tech + AI Solutions — engineered to turn expertise into authority and measurable revenue."
        />

        {/* STICKY SERVICES ANCHOR NAV */}
        <div className="sticky top-[72px] z-30 border-b border-[#e5e7eb] bg-white/[0.97] backdrop-blur-md">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-2 px-7 py-3.5 sm:gap-5">
            <a
              href="#digital-growth"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              01 &middot; Digital Growth
            </a>
            <a
              href="#personal-branding"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              02 &middot; Personal Branding
            </a>
            <a
              href="#creative-studio"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              03 &middot; Creative Studio
            </a>
            <a
              href="#tech-ai"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              04 &middot; Tech + AI
            </a>
            <a
              href="#talent-management"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              05 &middot; Talent &amp; Creators
            </a>
            <a
              href="#packages"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38] transition-colors hover:bg-[#eaf4ee]"
            >
              Packages &rarr;
            </a>
          </div>
        </div>

        {/* 01: DIGITAL GROWTH (Slide 4 Pillar 01) */}
        <section id="digital-growth" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#1B5E38]">
                      <TrendingUp className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                        Pillar 01
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Digital Growth
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Full-funnel acquisition and organic visibility systems built
                    around data-driven execution, conversion tracking, and
                    measurable return on investment.
                  </p>
                  <p className="mb-7 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    From ranking at the top of Google and dominating local search
                    in Hyderabad to scaling high-intent paid social and Google Ads
                    campaigns, we turn digital attention into qualified pipeline.
                  </p>

                  <ul className="mb-8 space-y-3">
                    {[
                      "Performance Marketing — Google Ads, Meta Ads & YouTube PPC",
                      "SEO + Local SEO — technical architecture, rankings & Google Business",
                      "Social Media Marketing — daily publishing, community & paid reach",
                      "Content + Video Marketing — high-retention Reels, Shorts & stories",
                      "Lead Generation — dedicated conversion funnels & audience targeting",
                      "Transparent Monthly Reporting — clear ROI, CPL, and traffic metrics",
                    ].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[0.92rem] text-[#111111]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E38]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Performance Marketing",
                      "SEO + Local SEO",
                      "Social Media",
                      "Content + Video",
                      "Lead Generation",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full bg-[#eaf4ee] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.71rem] font-semibold tracking-[0.03em] text-[#1B5E38]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#1B5E38] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        Digital Growth Deliverables
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Megaphone,
                          title: "Performance Marketing",
                          sub: "ROI-driven Google Search, Display, YouTube & Meta ad campaigns",
                        },
                        {
                          icon: Search,
                          title: "SEO & Local SEO",
                          sub: "On-page, technical search, schema & local map pack dominance",
                        },
                        {
                          icon: Share2,
                          title: "Social Media Growth",
                          sub: "Platform-native calendars, community growth & social storytelling",
                        },
                        {
                          icon: Video,
                          title: "Content & Video Marketing",
                          sub: "Scroll-stopping Reels, YouTube videos & educational carousels",
                        },
                        {
                          icon: BarChart3,
                          title: "Quality Lead Generation",
                          sub: "Qualified inbound inquiries engineered for higher conversion rates",
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <div
                            key={row.title}
                            className="flex items-start gap-3.5 py-4"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf4ee] text-[#1B5E38]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h5 className="text-[0.9rem] font-bold text-[#111111]">
                                {row.title}
                              </h5>
                              <p className="text-[0.82rem] text-[#6b7280]">
                                {row.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 flex w-full items-center justify-center rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all hover:bg-[#133f28]"
                  >
                    Enquire About Digital Growth &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 02: PERSONAL BRANDING (Slide 5 — All 9 Official Offerings) */}
        <section id="personal-branding" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal delay={0.1}>
                <div className="order-2 lg:order-1">
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#b87a22] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        9-Point Personal Branding Suite
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Compass,
                          title: "01–03 · Strategy, LinkedIn & Instagram",
                          sub: "Personal Brand Strategy, LinkedIn Growth & Instagram Branding",
                        },
                        {
                          icon: Award,
                          title: "04–05 · Thought Leadership & PR",
                          sub: "Thought Leadership Content & PR / Media Positioning",
                        },
                        {
                          icon: Mic,
                          title: "06–07 · Podcasts & Public Speaking",
                          sub: "Podcast Positioning & Public Speaking Brand Development",
                        },
                        {
                          icon: UserCheck,
                          title: "08 · Executive Content Creation",
                          sub: "Done-for-you founder, doctor & CEO scripts, posts, and videos",
                        },
                        {
                          icon: ShieldCheck,
                          title: "09 · Reputation Management",
                          sub: "Search sentiment, digital credibility & authority protection",
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <div
                            key={row.title}
                            className="flex items-start gap-3.5 py-4"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fdf3e3] text-[#D4922A]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h5 className="text-[0.9rem] font-bold text-[#111111]">
                                {row.title}
                              </h5>
                              <p className="text-[0.82rem] text-[#6b7280]">
                                {row.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 flex w-full items-center justify-center rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:bg-[#b87a22]"
                  >
                    Build Your Personal Brand &rarr;
                  </Link>
                </div>
              </Reveal>

              <Reveal>
                <div className="order-1 lg:order-2">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#fdf3e3] text-[#D4922A]">
                      <UserCheck className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#b87a22]">
                        Pillar 02 &middot; Turn Expertise Into Authority
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Personal Branding
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    People trust people faster than logos. We help{" "}
                    <strong className="text-[#111111]">
                      founders, CEOs, doctors, consultants, creators, coaches,
                      politicians, and professionals
                    </strong>{" "}
                    become recognized industry authorities.
                  </p>
                  <p className="mb-7 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    From defining your narrative and scaling LinkedIn &amp;
                    Instagram presence to PR media positioning, podcast
                    appearances, and online reputation management — we handle
                    every detail.
                  </p>

                  <div className="mb-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      "01 Personal Brand Strategy",
                      "02 LinkedIn Growth",
                      "03 Instagram Branding",
                      "04 Thought Leadership Content",
                      "05 PR & Media Positioning",
                      "06 Podcast Positioning",
                      "07 Public Speaking Brand",
                      "08 Executive Content Creation",
                      "09 Reputation Management",
                    ].map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 text-[0.86rem] font-semibold text-[#111111]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#D4922A]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03: CREATIVE STUDIO / CREATIVE SERVICES (Slide 6 — All 9 Official Offerings) */}
        <section id="creative-studio" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#1B5E38]">
                      <Clapperboard className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                        Pillar 03 &middot; Make The Brand Look As Good As It Thinks
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Creative Studio
                      </h2>
                    </div>
                  </div>

                  <p className="mb-6 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Visual identity systems, commercial shoots, motion graphics,
                    and high-converting ad creatives crafted to command instant
                    credibility across every digital and physical touchpoint.
                  </p>

                  <div className="mb-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      "01 Brand Identity Design",
                      "02 Logo Design",
                      "03 Corporate Branding",
                      "04 UI/UX Design",
                      "05 Graphic Design",
                      "06 Motion Graphics",
                      "07 Product Photography",
                      "08 Commercial Video Production",
                      "09 Ad Creatives",
                    ].map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f7f8f6] px-3.5 py-2.5 text-[0.86rem] font-semibold text-[#111111]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#1B5E38]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#1B5E38] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        Creative Studio Capabilities
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Palette,
                          title: "Brand Identity, Logo & Corporate Branding",
                          sub: "Complete visual systems, typography, guidelines & collateral",
                        },
                        {
                          icon: Layers,
                          title: "UI/UX & Graphic Design",
                          sub: "Conversion-first interfaces, social carousels & campaign assets",
                        },
                        {
                          icon: Zap,
                          title: "Motion Graphics & Ad Creatives",
                          sub: "Kinetic typography, animated explainers & high-CTR ad visuals",
                        },
                        {
                          icon: Camera,
                          title: "Product Photography",
                          sub: "Studio & lifestyle shoots for food, fashion, D2C & hospitality",
                        },
                        {
                          icon: Video,
                          title: "Commercial Video Production",
                          sub: "Concept, scripting, cinematography, color & sound design",
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <div
                            key={row.title}
                            className="flex items-start gap-3.5 py-4"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf4ee] text-[#1B5E38]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h5 className="text-[0.9rem] font-bold text-[#111111]">
                                {row.title}
                              </h5>
                              <p className="text-[0.82rem] text-[#6b7280]">
                                {row.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 flex w-full items-center justify-center rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all hover:bg-[#133f28]"
                  >
                    Enquire About Creative Services &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 04: TECH + AI / TECHNOLOGY SOLUTIONS (Slide 7 — All 9 Official Offerings) */}
        <section id="tech-ai" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal delay={0.1}>
                <div className="order-2 lg:order-1">
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#133f28] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        Technology &amp; AI Stack
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Globe,
                          title: "Websites, E-Commerce & Landing Pages",
                          sub: "Blazing-fast corporate flagships, D2C storefronts & lead pages",
                        },
                        {
                          icon: Smartphone,
                          title: "Mobile App Development",
                          sub: "Intuitive iOS & Android applications built for customer retention",
                        },
                        {
                          icon: MessageCircle,
                          title: "CRM Integration & WhatsApp API Solutions",
                          sub: "Automated lead capture, instant WhatsApp follow-ups & pipelines",
                        },
                        {
                          icon: Bot,
                          title: "AI Chatbots & Automation Solutions",
                          sub: "24/7 intelligent customer qualification & workflow automation",
                        },
                        {
                          icon: LayoutDashboard,
                          title: "Marketing Dashboards",
                          sub: "Real-time attribution, ad spend, and conversion intelligence",
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <div
                            key={row.title}
                            className="flex items-start gap-3.5 py-4"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf4ee] text-[#1B5E38]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h5 className="text-[0.9rem] font-bold text-[#111111]">
                                {row.title}
                              </h5>
                              <p className="text-[0.82rem] text-[#6b7280]">
                                {row.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 flex w-full items-center justify-center rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all hover:bg-[#133f28]"
                  >
                    Enquire About Tech + AI Solutions &rarr;
                  </Link>
                </div>
              </Reveal>

              <Reveal>
                <div className="order-1 lg:order-2">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#1B5E38]">
                      <Cpu className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                        Pillar 04 &middot; Build The System Behind The Brand
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Technology &amp; AI Solutions
                      </h2>
                    </div>
                  </div>

                  <p className="mb-6 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Modern marketing wins on speed and automation. We engineer
                    custom websites, e-commerce storefronts, mobile apps, CRM
                    pipelines, WhatsApp API flows, and AI chatbots so no lead is
                    ever lost.
                  </p>

                  <div className="mb-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      "01 Website Development",
                      "02 E-Commerce Websites",
                      "03 Landing Pages",
                      "04 Mobile App Development",
                      "05 CRM Integration",
                      "06 WhatsApp API Solutions",
                      "07 AI Chatbots",
                      "08 Marketing Dashboards",
                      "09 Automation Solutions",
                    ].map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 text-[0.86rem] font-semibold text-[#111111]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#1B5E38]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 05: TALENT & CREATOR MANAGEMENT */}
        <section id="talent-management" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#1e40af]">
                      <Sprout className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1e40af]">
                        Pillar 05 &middot; Creator Ecosystem
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Talent &amp; Creator Management
                      </h2>
                    </div>
                  </div>

                  <p className="mb-6 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Alongside our enterprise and personal branding work, we
                    partner with influencers, musicians, writers, editors, and
                    digital creators to structure brand partnerships, audience
                    monetisation, and sustainable creative careers.
                  </p>

                  <ul className="mb-8 space-y-3">
                    {[
                      "Creator positioning, media kits & niche growth roadmaps",
                      "Brand deal facilitation & curated sponsor partnerships",
                      "Artist, band & influencer websites and social ecosystems",
                      "Mentorship and studio network for writers, editors & filmmakers",
                    ].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[0.92rem] text-[#111111]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1e40af]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#1e40af] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        For Creators &amp; Creative Talent
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Compass,
                          title: "Creator Growth Roadmap",
                          sub: "Audience strategy, content pillars & platform monetisation",
                        },
                        {
                          icon: Briefcase,
                          title: "Brand Partnerships",
                          sub: "Connecting vetted creators directly with growing brands",
                        },
                        {
                          icon: GraduationCap,
                          title: "Mentorship & Studio Roster",
                          sub: "Guidance and live client projects for emerging creatives",
                        },
                      ].map((row) => {
                        const Icon = row.icon;
                        return (
                          <div
                            key={row.title}
                            className="flex items-start gap-3.5 py-4"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#dbeafe] text-[#1e40af]">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <h5 className="text-[0.9rem] font-bold text-[#111111]">
                                {row.title}
                              </h5>
                              <p className="text-[0.82rem] text-[#6b7280]">
                                {row.sub}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <Link
                    href="/creator-program"
                    className="mt-4 flex w-full items-center justify-center rounded-[9px] border-2 border-[#1B5E38] bg-transparent px-6 py-3.5 text-[0.9rem] font-semibold text-[#1B5E38] transition-all hover:bg-[#1B5E38] hover:text-white"
                  >
                    Explore the Creator Program &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PRICING & PACKAGES */}
        <PricingSection compact />

        {/* OUR 6-STEP PROCESS (Slide 12: UNDERSTAND → STRATEGIZE → CREATE → LAUNCH → OPTIMIZE → SCALE) */}
        <section id="how-we-work" className="bg-[#133f28] py-24 text-white">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[660px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-white/85">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>A Simple System &middot; Built for Growth</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-white">
                  Our 6-Step <em className="italic text-[#D4922A]">Process</em>
                </h2>

                <p className="mt-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#4ade80]">
                  Understand &rarr; Strategize &rarr; Create &rarr; Launch &rarr;
                  Optimize &rarr; Scale
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                return (
                  <Reveal key={step.number} delay={0.06 * idx}>
                    <div className="relative h-full rounded-[20px] border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-[#4ade80]/40 hover:bg-white/[0.07]">
                      <span
                        aria-hidden="true"
                        className="absolute right-5 top-4 font-[family-name:var(--font-serif)] text-[3.5rem] font-bold leading-none text-white/[0.08]"
                      >
                        {step.number}
                      </span>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B5E38] text-[#4ade80]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="mb-1 font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.12em] text-[#D4922A]">
                        Step {step.number} &middot; {step.focus}
                      </div>
                      <h3 className="mb-2.5 text-lg font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="text-[0.88rem] leading-[1.7] text-white/65">
                        {step.summary}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA BOX (#services-cta — Slide 14) */}
        <section id="services-cta" className="bg-[#f4faf6] py-20">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="relative overflow-hidden rounded-[32px] bg-[#1B5E38] px-7 py-14 text-center sm:px-14 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,146,42,0.2) 0%, transparent 70%)",
                }}
              />
              <h2 className="relative z-[1] mb-3.5 font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold text-white">
                Let&apos;s Build Something Extraordinary.
              </h2>
              <p className="relative z-[1] mx-auto mb-9 max-w-[540px] text-white/80">
                Whether you&apos;re launching a new business, scaling an
                established brand, or building a powerful personal identity —
                Innovate X Digital is your trusted growth partner.
              </p>
              <div className="relative z-[1] flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
                >
                  Start a Project &rarr;
                </Link>
                <Link
                  href="/#our-clients"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-white/85 transition-all hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  View Our 21+ Featured Clients
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
