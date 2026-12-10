import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Calendar,
  Camera,
  Check,
  Clapperboard,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Layers,
  MessageSquare,
  Palette,
  Rocket,
  Search,
  Share2,
  Sprout,
  Target,
  TrendingUp,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Innovate X Digital services: Content Creation, Brand Management, Talent Management, SEO, Google & YouTube Ads, and Website Design & Development.",
  alternates: { canonical: "/services" },
};

const PROCESS_CARDS = [
  {
    num: "01",
    title: "Discovery",
    copy: "We start by understanding your brand, goals, audience, and the gap you're trying to close. No templates, no assumptions.",
    icon: Search,
  },
  {
    num: "02",
    title: "Strategy",
    copy: "We build a clear content, search, or acquisition roadmap — what to say, where to show up, and how to measure commercial impact.",
    icon: Compass,
  },
  {
    num: "03",
    title: "Execution",
    copy: "Our team gets to work — creating, producing, publishing, developing, and managing campaigns with precision and consistency.",
    icon: Zap,
  },
  {
    num: "04",
    title: "Review & Refine",
    copy: "We track what's working, share transparent reports, and continuously refine the engine — because good growth keeps compounding.",
    icon: BarChart3,
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <main id="main-content">
        <PageHeader
          breadcrumb="Our Services"
          titlePrefix="What We"
          titleItalic="Do"
          description="Unified creative, search, performance, and talent pillars — helping brands, creators, and teams grow through purposeful content and digital engineering."
        />

        {/* STICKY SERVICES ANCHOR NAV */}
        <div className="sticky top-[72px] z-30 border-b border-[#e5e7eb] bg-white/[0.97] backdrop-blur-md">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-2 px-7 py-3.5 sm:gap-6">
            <a
              href="#content-creation"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              01 &middot; Content Creation
            </a>
            <a
              href="#brand-management"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              02 &middot; Brand Management
            </a>
            <a
              href="#talent-management"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              03 &middot; Talent Management
            </a>
            <a
              href="#digital-growth"
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6b7280] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              04 &middot; SEO, Ads &amp; Web
            </a>
          </div>
        </div>

        {/* 01: CONTENT CREATION */}
        <section id="content-creation" className="bg-white py-24">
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
                        Service 01
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Content Creation
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    We create content that earns attention — not just fills a
                    calendar. From concept to final cut, every piece of content we
                    produce is strategy-first, audience-aware, and built to
                    perform.
                  </p>
                  <p className="mb-7 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Whether you need short-form video for Instagram, long-form
                    content for YouTube, sharp copy for your brand, or a
                    complete content system — we build it to last.
                  </p>

                  <ul className="mb-8 space-y-3">
                    {[
                      "Short-form video (Reels, Shorts, Stories) — scripted, shot, edited",
                      "Long-form video — YouTube strategy, scripting & full production",
                      "Photography — brand, product, and lifestyle shoots",
                      "Copywriting — social captions, blog posts, scripts, web copy",
                      "Content calendars — monthly planning tailored to your goals",
                      "Graphic design — thumbnails, carousels, branded visuals",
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
                      "Instagram",
                      "YouTube",
                      "LinkedIn",
                      "Reels",
                      "Copywriting",
                      "Photography",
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
                        What You Get
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Video,
                          title: "Video Production",
                          sub: "End-to-end video — concept, shoot, edit, delivery",
                        },
                        {
                          icon: Camera,
                          title: "Brand Photography",
                          sub: "Lifestyle, product, and portrait sessions",
                        },
                        {
                          icon: FileText,
                          title: "Written Content",
                          sub: "Blogs, scripts, captions, newsletters",
                        },
                        {
                          icon: Calendar,
                          title: "Content Calendar",
                          sub: "Monthly strategy mapped to your platform & goals",
                        },
                        {
                          icon: Palette,
                          title: "Visual Design",
                          sub: "Branded templates, carousels, thumbnails",
                        },
                        {
                          icon: BarChart3,
                          title: "Monthly Report",
                          sub: "Performance review & strategic recommendations",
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
                    Enquire About Content Creation &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 02: BRAND MANAGEMENT */}
        <section id="brand-management" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal delay={0.1}>
                <div className="order-2 lg:order-1">
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#b87a22] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        What You Get
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: MessageSquare,
                          title: "Brand Voice Guide",
                          sub: "Tone, messaging, and personality framework",
                        },
                        {
                          icon: Share2,
                          title: "Social Management",
                          sub: "Posting, monitoring, and community replies",
                        },
                        {
                          icon: TrendingUp,
                          title: "Growth Strategy",
                          sub: "Organic follower and engagement growth plan",
                        },
                        {
                          icon: Handshake,
                          title: "Creator Collabs",
                          sub: "Managed influencer partnerships and collaborations",
                        },
                        {
                          icon: Rocket,
                          title: "Campaign Execution",
                          sub: "Launch campaigns from concept to results",
                        },
                        {
                          icon: Layers,
                          title: "Brand Guidelines",
                          sub: "Visual and tonal consistency documentation",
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
                    Enquire About Brand Management &rarr;
                  </Link>
                </div>
              </Reveal>

              <Reveal>
                <div className="order-1 lg:order-2">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#fdf3e3] text-[#D4922A]">
                      <Target className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#b87a22]">
                        Service 02
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Brand Management
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    A brand is more than a logo. It&apos;s the feeling people get
                    when they interact with you — the story they tell others. We
                    help you own that story across every touchpoint.
                  </p>
                  <p className="mb-7 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    From building your brand identity from scratch to managing
                    your social presence at scale, we handle strategy and
                    execution so you can focus on running your business.
                  </p>

                  <ul className="mb-8 space-y-3">
                    {[
                      "Brand identity — voice, tone, messaging framework",
                      "Social media management — daily publishing & community",
                      "Audience growth strategy — organic reach & engagement",
                      "Influencer & creator partnerships — curated collaborations",
                      "Campaign management — launches, awareness, conversion",
                      "Brand guidelines — consistent presentation across channels",
                    ].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[0.92rem] text-[#111111]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4922A]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Brand Identity",
                      "Social Media",
                      "Community",
                      "Campaigns",
                      "Partnerships",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full bg-[#fdf3e3] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.71rem] font-semibold tracking-[0.03em] text-[#b87a22]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03: TALENT MANAGEMENT */}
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
                        Service 03
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        Talent Management
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    The creative industry is full of talented people without the
                    right support system. We change that. Innovate X Digital
                    helps individual creators, writers, editors, and media
                    professionals build careers — not just gigs.
                  </p>
                  <p className="mb-7 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    We match talent with opportunities, equip them with business
                    skills, and connect them with brands that value great creative
                    work.
                  </p>

                  <ul className="mb-8 space-y-3">
                    {[
                      "Career strategy — defining your niche, positioning & value",
                      "Brand deal facilitation — connecting talent with brands",
                      "Portfolio development — building work that opens doors",
                      "Pricing & negotiation — knowing your worth and charging it",
                      "Community access — a vetted network of creative peers",
                      "Ongoing mentorship — guidance from studio operators",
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

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Creators",
                      "Writers",
                      "Video Editors",
                      "Photographers",
                      "Podcasters",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full bg-[#dbeafe] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.71rem] font-semibold tracking-[0.03em] text-[#1e40af]"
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
                    <div className="bg-[#1e40af] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        What You Get
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Compass,
                          title: "Career Roadmap",
                          sub: "Custom plan for your creative career path",
                        },
                        {
                          icon: Briefcase,
                          title: "Brand Deal Access",
                          sub: "Introductions to brands aligned with your work",
                        },
                        {
                          icon: Layers,
                          title: "Portfolio Review",
                          sub: "Expert feedback and improvement strategy",
                        },
                        {
                          icon: TrendingUp,
                          title: "Pricing Strategy",
                          sub: "Know your rates, negotiate with confidence",
                        },
                        {
                          icon: Users,
                          title: "Creator Network",
                          sub: "Access to our growing community of creatives",
                        },
                        {
                          icon: GraduationCap,
                          title: "Mentorship",
                          sub: "One-on-one guidance as you grow",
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
                    See the Creator Program &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 04: SEO, PERFORMANCE ADS & WEB ENGINEERING (Innovate X Core) */}
        <section id="digital-growth" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal delay={0.1}>
                <div className="order-2 lg:order-1">
                  <div className="overflow-hidden rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
                    <div className="bg-[#133f28] px-7 py-5 text-white">
                      <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        What You Get
                      </h4>
                    </div>
                    <div className="divide-y divide-[#e5e7eb] px-7 py-2">
                      {[
                        {
                          icon: Search,
                          title: "Technical & Local SEO",
                          sub: "Search architecture, schema, and Google Business optimization",
                        },
                        {
                          icon: TrendingUp,
                          title: "Google & YouTube Ads",
                          sub: "Intent-targeted paid acquisition & clean conversion tracking",
                        },
                        {
                          icon: Globe,
                          title: "Website Design & Next.js Dev",
                          sub: "High-speed mobile-first flagships built to convert",
                        },
                        {
                          icon: BarChart3,
                          title: "Lead Generation Funnels",
                          sub: "Landing pages & qualification flows engineered for ROI",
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
                    Enquire About SEO, Ads &amp; Web &rarr;
                  </Link>
                </div>
              </Reveal>

              <Reveal>
                <div className="order-1 lg:order-2">
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#1B5E38]">
                      <Globe className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                        Service 04
                      </div>
                      <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-tight text-[#111111]">
                        SEO, Ads &amp; Web Engineering
                      </h2>
                    </div>
                  </div>

                  <p className="mb-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    Great stories deserve a fast digital destination and
                    predictable discovery. We pair technical search architecture,
                    Google &amp; YouTube performance campaigns, and modern
                    Next.js web engineering to turn attention into booked pipeline.
                  </p>
                  <ul className="mb-8 space-y-3">
                    {[
                      "Search Engine Optimization & Local SEO in Hyderabad & beyond",
                      "Disciplined Google Search, YouTube & Paid Social campaigns",
                      "Custom UI/UX & Next.js website engineering for Core Web Vitals",
                      "Landing funnels & lead qualification with clean analytics",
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
                      "SEO",
                      "Google Ads",
                      "Next.js Web Dev",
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
            </div>
          </div>
        </section>

        {/* HOW WE WORK (Dark Forest Green Matching Narrativex #how-we-work) */}
        <section id="how-we-work" className="bg-[#133f28] py-24 text-white">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-white/85">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Our Process</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-white">
                  How We <em className="italic text-white/90">Work</em>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-white/65">
                  We don&apos;t do cookie-cutter. Every engagement starts with
                  understanding — and ends with measurable results.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.num} delay={0.07 * idx}>
                    <div className="relative h-full rounded-[20px] border border-white/10 bg-white/[0.04] p-7">
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-4 font-[family-name:var(--font-serif)] text-[3.5rem] font-bold leading-none text-white/[0.07]"
                      >
                        {card.num}
                      </span>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B5E38]/70 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mb-2.5 text-base font-bold text-white">
                        {card.title}
                      </h3>
                      <p className="text-[0.86rem] leading-[1.7] text-white/60">
                        {card.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA BOX (#services-cta) */}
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
                Ready to Get Started?
              </h2>
              <p className="relative z-[1] mx-auto mb-9 max-w-[480px] text-white/75">
                Whether you need content, SEO, Google Ads, brand strategy, or a
                high-converting website — we&apos;d love to hear about your
                project.
              </p>
              <div className="relative z-[1] flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
                >
                  Start a Project &rarr;
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-white/85 transition-all hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  Learn About Us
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
