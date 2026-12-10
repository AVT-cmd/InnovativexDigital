import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Check,
  ExternalLink,
  Globe,
  Instagram,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  CLIENTS,
  CORE_VALUES,
  MISSION_POINTS,
  RESULTS_WE_FOCUS_ON,
  SITE_CONFIG,
  WHY_CHOOSE_US,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us — Digital Marketing & Personal Branding Agency",
  description:
    "Learn about Innovate X Digital — a full-service digital marketing and personal branding agency in Kothaguda, Hyderabad with 11+ years experience and 180+ happy clients.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${SITE_CONFIG.name} — +180 Happy Clients & +11 Years Experience`,
    description:
      "Strategy × Creativity × Technology × Performance — explore our mission, core values, and 21+ featured client brands.",
    url: `${SITE_CONFIG.url}/about`,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
};

const ABOUT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Us",
          item: `${SITE_CONFIG.url}/about`,
        },
      ],
    },
    {
      "@type": "AboutPage",
      name: `About ${SITE_CONFIG.name}`,
      url: `${SITE_CONFIG.url}/about`,
      description: SITE_CONFIG.description,
      mainEntity: { "@id": `${SITE_CONFIG.url}/#organization` },
    },
  ],
};

const VALUE_ICONS = [
  { icon: Lightbulb, bg: "bg-[#eaf4ee]", color: "text-[#1B5E38]" },
  { icon: Sparkles, bg: "bg-[#fdf3e3]", color: "text-[#D4922A]" },
  { icon: ShieldCheck, bg: "bg-[#dbeafe]", color: "text-[#2563EB]" },
  { icon: Award, bg: "bg-[#fce7f3]", color: "text-[#DB2777]" },
  { icon: TrendingUp, bg: "bg-[#f0fdf4]", color: "text-[#1B5E38]" },
] as const;

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_JSON_LD) }}
      />
      <main id="main-content">
        <PageHeader
          breadcrumb="About Us"
          titlePrefix="We Build Brands"
          titleBreak
          titleItalic="That Move"
          description="Strategy × Creativity × Technology × Performance — helping startups, SMEs, enterprises, entrepreneurs, creators, doctors, and CEOs establish a powerful digital presence."
        />

        {/* WHO WE ARE & MISSION */}
        <section id="about-agency" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                    <span>Who We Are</span>
                  </div>

                  <p className="font-[family-name:var(--font-serif)] text-[clamp(1.65rem,2.7vw,2.25rem)] font-semibold leading-[1.3] text-[#111111]">
                    &ldquo;We believe every brand has a{" "}
                    <strong className="text-[#1B5E38]">story</strong>. We make
                    sure the{" "}
                    <strong className="text-[#1B5E38]">world hears it.</strong>
                    &rdquo;
                  </p>

                  <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.82] text-[#6b7280]">
                    <p>
                      Innovate X Digital is a full-service digital marketing and
                      personal branding agency helping startups, SMEs,
                      enterprises, entrepreneurs, creators, doctors, CEOs, and
                      professionals establish a powerful digital presence.
                    </p>
                    <p>
                      Our approach combines strategic thinking, compelling
                      storytelling, creative excellence, and performance
                      marketing to create measurable business growth.
                    </p>
                  </div>

                  {/* Our Mission Box */}
                  <div className="mt-8 rounded-[20px] border border-[#e5e7eb] bg-[#f7f8f6] p-7">
                    <div className="mb-3 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      Our Mission &middot; Turning Ambition Into Momentum
                    </div>
                    <ul className="space-y-2.5">
                      {MISSION_POINTS.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.92rem] font-medium text-[#111111]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E38]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        +180
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Happy Clients
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        +11
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Years Experience
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-sm">
                      <strong className="block font-[family-name:var(--font-serif)] text-3xl font-bold text-[#1B5E38]">
                        15
                      </strong>
                      <span className="mt-1 block text-xs font-medium text-[#6b7280]">
                        Industries Served
                      </span>
                    </div>
                  </div>

                  {/* Results We Focus On (Slide 10) */}
                  <div className="mt-6 rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-7 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                        Results We Focus On
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[0.68rem] text-[#D4922A]">
                        Creative Output &middot; Business Outcomes
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {RESULTS_WE_FOCUS_ON.map((res) => (
                        <div
                          key={res.code}
                          className="flex items-center gap-2.5 rounded-xl bg-[#f4faf6] px-3.5 py-2.5 text-[0.84rem] font-semibold text-[#111111]"
                        >
                          <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B5E38]">
                            {res.code}
                          </span>
                          <span>{res.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FIVE CORE VALUES (Slide 9) */}
        <section id="values" className="bg-[#f7f8f6] py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[640px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Built to Adapt &middot; Ready to Scale</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  Our Core <span className="gradient-text">Values</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  The operating principles behind every brand identity, personal
                  brand, campaign, and digital product we ship.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((item, idx) => {
                const style = VALUE_ICONS[idx % VALUE_ICONS.length];
                const Icon = style.icon;
                return (
                  <Reveal key={item.code} delay={0.05 * idx}>
                    <div className="h-full rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                      <div className="mb-5 flex items-center justify-between">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.bg} ${style.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B5E38]">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-[#6b7280]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US (Slide 13) */}
        <section id="why-choose-us" className="bg-[#0d3320] py-24 text-white">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[660px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-white/85">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Not Another Agency &middot; A Growth Partner</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-white">
                  Why Brands Choose{" "}
                  <em className="italic text-[#D4922A]">Innovate X Digital</em>
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((reason, idx) => (
                <Reveal key={reason.code} delay={0.04 * idx}>
                  <div className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-[#4ade80]/50 hover:bg-white/[0.09]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B5E38] font-[family-name:var(--font-mono)] text-xs font-bold text-[#4ade80]">
                      {reason.code}
                    </span>
                    <span className="text-[0.92rem] font-semibold text-white">
                      {reason.title}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ALL 21 CLIENTS SHOWCASE (Slide 11 + Portfolio PDF) */}
        <section id="our-clients-about" className="bg-white py-24">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="mx-auto mb-14 max-w-[660px] text-center">
                <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                  <span>Endless Brands &middot; Endless Stories</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                  Our Client <span className="gradient-text">Portfolio</span>
                </h2>

                <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                  21 featured brands from our 180+ client partnerships across
                  Hyderabad, India, and international markets.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
              {CLIENTS.map((client) => (
                <div
                  key={client.id}
                  className="flex flex-col items-center rounded-2xl border border-[#e5e7eb] bg-[#f7f8f6] p-4 text-center transition-all hover:-translate-y-1 hover:border-[#1B5E38] hover:bg-white hover:shadow-md"
                >
                  <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-full border-2 border-[#1B5E38]/25 bg-white shadow-sm">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="line-clamp-1 text-xs font-bold text-[#111111]">
                    {client.name}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-[10px] text-[#6b7280]">
                    {client.industry}
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-1.5">
                    {client.website && (
                      <a
                        href={client.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${client.name} website`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#eaf4ee] text-[#1B5E38] transition-colors hover:bg-[#1B5E38] hover:text-white"
                      >
                        <Globe className="h-3 w-3" />
                      </a>
                    )}
                    {client.instagramUrl && (
                      <a
                        href={client.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${client.name} Instagram`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#fdf3e3] text-[#b87a22] transition-colors hover:bg-[#D4922A] hover:text-white"
                      >
                        <Instagram className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-3.5">
              <Link
                href="/#our-clients"
                className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-transparent px-6 py-3 text-[0.9rem] font-semibold text-[#1B5E38] transition-all hover:bg-[#1B5E38] hover:text-white"
              >
                <span>View Detailed Client Cards</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b87a22]"
              >
                <span>Let&apos;s Build Something Extraordinary &rarr;</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
