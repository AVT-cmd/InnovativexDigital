import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Camera,
  Compass,
  Globe,
  Layers,
  Megaphone,
  MessageCircle,
  Mic,
  Palette,
  PenTool,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  UserCheck,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { PricingSection } from "@/components/PricingSection";
import { Reveal } from "@/components/Reveal";
import { StrategyCallButton } from "@/components/StrategyCallContext";
import {
  SERVICE_PILLARS,
  type ServiceIconKey,
} from "@/lib/services-data";
import { PROCESS_STEPS, SERVICES, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Four Integrated Digital Growth Pillars",
  description:
    "Explore Innovative X Digital's four core service pillars in Hyderabad: Digital Growth (SEO & Paid Ads), Personal Branding, Creative Studio, and Technology & AI Solutions.",
  alternates: { canonical: `${SITE_CONFIG.url}/services` },
  openGraph: {
    title: `Our Services | ${SITE_CONFIG.name}`,
    description:
      "Four specialized pillars — Digital Growth, Personal Branding, Creative Studio, and Tech + AI Solutions — unified under one Hyderabad studio.",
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

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  megaphone: Megaphone,
  search: Search,
  share2: Share2,
  video: Video,
  barchart: BarChart3,
  compass: Compass,
  usercheck: UserCheck,
  pentool: PenTool,
  mic: Mic,
  shield: ShieldCheck,
  palette: Palette,
  briefcase: Briefcase,
  layers: Layers,
  zap: Zap,
  camera: Camera,
  globe: Globe,
  shoppingbag: ShoppingBag,
  smartphone: Smartphone,
  message: MessageCircle,
  bot: Bot,
};

const PROCESS_ICONS = [
  Search,
  Compass,
  Palette,
  Rocket,
  BarChart3,
  TrendingUp,
] as const;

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
          titlePrefix="Four Specialized Pillars,"
          titleBreak
          titleItalic="One Integrated Studio"
          description="Digital Growth, Personal Branding, Creative Studio, and Technology & AI Solutions — structured cleanly so strategy, visuals, and engineering work as a single system."
        />

        {/* STICKY SERVICES ANCHOR NAV (Strictly 4 Core Pillars + Packages + Process) */}
        <nav
          aria-label="Service pillar navigation"
          className="sticky top-[72px] z-30 border-b border-[#e5e7eb] bg-white/[0.97] backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-[1180px] items-center gap-2 overflow-x-auto px-5 py-3.5 sm:justify-center sm:gap-4 sm:px-7">
            {SERVICE_PILLARS.map((pillar) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#4b5563] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
              >
                {pillar.number} &middot; {pillar.navLabel}
              </a>
            ))}
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-[#e5e7eb] sm:inline-block"
            />
            <a
              href="#packages"
              className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38] transition-colors hover:bg-[#eaf4ee]"
            >
              Packages
            </a>
            <a
              href="#how-we-work"
              className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#4b5563] transition-colors hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
            >
              Process
            </a>
          </div>
        </nav>

        {/* FOUR CORE SERVICE PILLARS — UNIFIED, NON-DUPLICATED ARCHITECTURE */}
        {SERVICE_PILLARS.map((pillar) => {
          const isGold = pillar.accent === "gold";
          const isMutedSurface = pillar.surface === "muted";

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`scroll-mt-32 py-12 sm:py-14 ${
                isMutedSurface ? "bg-[#f7f8f6]" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-[1180px] px-7">
                {/* Pillar Hero Row */}
                <div className="mb-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
                  <Reveal>
                    <div>
                      <div
                        className={`mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${
                          isGold
                            ? "bg-[#fdf3e3] text-[#b87a22]"
                            : "bg-[#eaf4ee] text-[#1B5E38]"
                        }`}
                      >
                        <span
                          className={`h-[5px] w-[5px] rounded-full ${
                            isGold ? "bg-[#b87a22]" : "bg-[#D4922A]"
                          }`}
                        />
                        <span>{pillar.eyebrow}</span>
                      </div>

                      <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.2rem,3.8vw,3.2rem)] font-semibold leading-[1.12] text-[#111111]">
                        {pillar.title}
                      </h2>

                      <p className="mt-4 max-w-[560px] text-[0.98rem] leading-[1.82] text-[#6b7280]">
                        {pillar.description}
                      </p>

                      {/* Ideal For Chips */}
                      <div className="mt-6">
                        <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
                          Best Suited For
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {pillar.idealFor.map((audience) => (
                            <span
                              key={audience}
                              className="rounded-full border border-[#e5e7eb] bg-white px-3 py-1 text-[0.76rem] font-medium text-[#111111]"
                            >
                              {audience}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Dual Pillar CTAs */}
                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <StrategyCallButton
                          topic={pillar.bookingTopic}
                          className={`inline-flex items-center gap-2 rounded-[9px] border-2 px-6 py-3 text-[0.88rem] font-semibold text-white transition-all hover:-translate-y-0.5 ${
                            isGold
                              ? "border-[#D4922A] bg-[#D4922A] shadow-[0_4px_14px_rgba(212,146,42,0.24)] hover:border-[#b87a22] hover:bg-[#b87a22]"
                              : "border-[#1B5E38] bg-[#1B5E38] shadow-[0_4px_14px_rgba(27,94,56,0.22)] hover:border-[#133f28] hover:bg-[#133f28]"
                          }`}
                        >
                          <span>{pillar.primaryCtaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </StrategyCallButton>
                        <Link
                          href={`/contact?tab=brand&enquiry=${encodeURIComponent(
                            pillar.enquiryValue
                          )}`}
                          className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#e5e7eb] bg-white px-5 py-3 text-[0.88rem] font-semibold text-[#111111] transition-colors hover:border-[#1B5E38] hover:text-[#1B5E38]"
                        >
                          Request a Custom Quote
                        </Link>
                      </div>
                    </div>
                  </Reveal>

                  {/* Cohesive Branded Pillar Visual */}
                  <Reveal delay={0.08}>
                    <figure className="overflow-hidden rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-[#0a2013] shadow-[0_14px_40px_rgba(13,51,32,0.12)]">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 44vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between border-t border-white/10 bg-[#0d3320] px-5 py-3 font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.1em] text-white/75">
                        <span>{pillar.imageCaption}</span>
                        <span className="text-[#D4922A]">{pillar.number}</span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </div>

                {/* Uniform Service Cards Grid (Zero Duplicate Checklists) */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {pillar.services.map((card, idx) => {
                    const Icon = ICON_MAP[card.iconKey];
                    const enquireHref = `/contact?tab=brand&enquiry=${encodeURIComponent(
                      pillar.enquiryValue
                    )}&package=${encodeURIComponent(
                      `${pillar.navLabel} — ${card.enquiryLabel}`
                    )}`;

                    return (
                      <Reveal key={card.id} delay={0.04 * idx}>
                        <article
                          className={`group flex h-full flex-col rounded-[20px] border-[1.5px] border-[#e5e7eb] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] ${
                            isMutedSurface ? "bg-white" : "bg-[#f7f8f6]/70 hover:bg-white"
                          } ${
                            isGold
                              ? "hover:border-[#D4922A]"
                              : "hover:border-[#1B5E38]"
                          }`}
                        >
                          <div className="mb-4 flex items-center justify-between">
                            <div
                              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                                isGold
                                  ? "bg-[#fdf3e3] text-[#b87a22]"
                                  : "bg-[#eaf4ee] text-[#1B5E38]"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#9ca3af]">
                              {pillar.number}.{idx + 1}
                            </span>
                          </div>

                          <h3 className="text-[1.06rem] font-bold leading-snug text-[#111111]">
                            {card.title}
                          </h3>

                          <p className="mt-2.5 text-[0.87rem] leading-[1.7] text-[#6b7280]">
                            {card.description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {card.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.66rem] font-medium ${
                                  isGold
                                    ? "bg-[#fdf3e3] text-[#9b6519]"
                                    : "bg-[#eaf4ee] text-[#1B5E38]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto pt-6">
                            <div className="border-t border-[#e5e7eb] pt-4">
                              <Link
                                href={enquireHref}
                                className={`inline-flex items-center gap-1.5 text-[0.82rem] font-semibold transition-colors ${
                                  isGold
                                    ? "text-[#b87a22] hover:text-[#111111]"
                                    : "text-[#1B5E38] hover:text-[#111111]"
                                }`}
                              >
                                <span>Enquire about this service</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        {/* SEPARATE INITIATIVE BANNER: CREATOR & TALENT ECOSYSTEM (NOT A 5TH PILLAR) */}
        <section id="creator-ecosystem" className="bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-[26px] border-[1.5px] border-[#dbeafe] bg-[#f8fbff] p-8 sm:p-11">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
                  <div>
                    <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#dbeafe] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1e40af]">
                      <Sparkles className="h-3 w-3" />
                      <span>Separate Initiative &middot; Creator &amp; Talent Ecosystem</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-serif)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight text-[#111111]">
                      Looking for the Creator Program or Studio Careers?
                    </h2>
                    <p className="mt-3 max-w-[600px] text-[0.94rem] leading-[1.78] text-[#4b5563]">
                      Outside our four client service pillars, we run a
                      dedicated partner initiative supporting independent
                      creators (500 to 500K followers) with brand deal outreach
                      and monetisation guidance — plus open roles for writers,
                      editors, designers, and marketers.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <Link
                      href="/creator-program"
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-[#1e40af] bg-[#1e40af] px-6 py-3 text-[0.86rem] font-semibold text-white transition hover:bg-[#1e3a8a]"
                    >
                      <span>Explore Creator Program</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/careers"
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-[#bfdbfe] bg-white px-6 py-3 text-[0.86rem] font-semibold text-[#1e40af] transition hover:border-[#1e40af] hover:bg-[#eff6ff]"
                    >
                      <span>View Open Roles &amp; Careers</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PRICING & PACKAGES */}
        <PricingSection compact />

        {/* OUR 6-STEP PROCESS */}
        <section id="how-we-work" className="scroll-mt-32 bg-[#133f28] py-12 text-white sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-8 max-w-[660px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-white/85">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Structured Delivery Cadence</span>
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
                  <Reveal key={step.number} delay={0.05 * idx}>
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

        {/* CTA BOX */}
        <section id="services-cta" className="bg-[#f4faf6] py-12 sm:py-14">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="relative overflow-hidden rounded-[32px] bg-[#1B5E38] px-7 py-10 text-center sm:px-14 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,146,42,0.2) 0%, transparent 70%)",
                }}
              />
              <h2 className="relative z-[1] mb-3.5 font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold text-white">
                Not Sure Which Pillar Fits First?
              </h2>
              <p className="relative z-[1] mx-auto mb-9 max-w-[540px] text-white/80">
                Book a focused discovery call with our Hyderabad team and we
                will recommend the right starting mix for your budget and
                timeline.
              </p>
              <div className="relative z-[1] flex flex-wrap justify-center gap-3.5">
                <StrategyCallButton
                  topic="Service Pillar Selection"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
                >
                  Book a Free Strategy Call &rarr;
                </StrategyCallButton>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-white/85 transition-all hover:border-white/50 hover:bg-white/10 hover:text-white"
                >
                  Inspect Live Case Studies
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
