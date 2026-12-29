import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { CASE_STUDIES, SITE_CONFIG } from "@/lib/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.clientName} Case Study`,
    description: `${study.shortSummary} Services: ${study.servicesProvided.join(", ")}.`,
    alternates: { canonical: `${SITE_CONFIG.url}/case-studies/${study.slug}` },
    openGraph: {
      type: "article",
      title: `${study.projectName} | ${SITE_CONFIG.name}`,
      description: study.shortSummary,
      url: `${SITE_CONFIG.url}/case-studies/${study.slug}`,
      images: [
        {
          url: study.heroImage,
          alt: study.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.projectName} | ${SITE_CONFIG.name}`,
      description: study.shortSummary,
      images: [study.heroImage],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const otherStudies = CASE_STUDIES.filter((item) => item.slug !== study.slug);
  const isPortraitCutout = study.slug === "krisara-skin-clinic";
  const isVishalta = study.slug === "vishalta-millet-magic";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: `${SITE_CONFIG.url}/case-studies`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.clientName,
            item: `${SITE_CONFIG.url}/case-studies/${study.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: study.projectName,
        headline: study.projectName,
        description: study.overview,
        url: `${SITE_CONFIG.url}/case-studies/${study.slug}`,
        image: `${SITE_CONFIG.url}${study.heroImage}`,
        creator: { "@id": `${SITE_CONFIG.url}/#organization` },
        about: {
          "@type": "Organization",
          name: study.clientName,
          ...(study.links.website ? { url: study.links.website.url } : {}),
          ...(study.links.instagram
            ? { sameAs: [study.links.instagram.url] }
            : {}),
        },
        keywords: [
          ...study.servicesProvided,
          ...study.technologiesUsed,
          study.industry,
        ].join(", "),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content">
        {/* Dark Forest Case Study Hero Header */}
        <section
          className="relative overflow-hidden pb-[76px] pt-[132px]"
          style={{
            background:
              "linear-gradient(145deg, #0d3320 0%, #1B5E38 62%, #226b43 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 82% 18%, rgba(212,146,42,0.16) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(255,255,255,0.06) 0%, transparent 42%)",
            }}
          />

          <div className="relative z-[1] mx-auto max-w-[1180px] px-7">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 font-[family-name:var(--font-mono)] text-[0.75rem] tracking-[0.04em] text-white/55"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span className="text-white/30">/</span>
              <Link
                href="/case-studies"
                className="transition-colors hover:text-white"
              >
                Case Studies
              </Link>
              <span className="text-white/30">/</span>
              <span className="text-white/90">{study.clientName}</span>
            </nav>

            {/* Client Emblem & Metadata Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-sm">
                <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/40 bg-white">
                  <Image
                    src={study.logo}
                    alt={`${study.clientName} logo`}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-white">
                  Case Study {study.number}
                </span>
              </div>

              <span className="rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#4ade80]">
                {study.industry}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] text-white/80">
                <MapPin className="h-3 w-3 text-[#D4922A]" />
                {study.location}
              </span>
            </div>

            <h1 className="max-w-[920px] font-[family-name:var(--font-serif)] text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[1.12] text-white">
              {study.projectName}
            </h1>

            <p className="mt-5 max-w-[680px] text-[1.04rem] leading-[1.78] text-white/80">
              {study.shortSummary}
            </p>

            {/* Explicitly Labeled Live External Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {study.links.website && (
                <a
                  href={study.links.website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-3 text-[0.88rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
                >
                  <Globe className="h-4 w-4" />
                  <span>Website: {study.links.website.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {study.links.instagram && (
                <a
                  href={study.links.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-white/10 px-6 py-3 text-[0.88rem] font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram: {study.links.instagram.handle}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px inset-x-0 overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 56"
              fill="none"
              preserveAspectRatio="none"
              className="h-12 w-full md:h-14"
            >
              <path
                d="M0,40 C360,80 1080,0 1440,40 L1440,56 L0,56 Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* Project Visual Showcase */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1180px] px-7">
            <Reveal>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
                {/* Primary Browser-Framed Visual */}
                <figure className="overflow-hidden rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6] shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-white px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
                    </div>
                    {study.links.website && (
                      <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#1B5E38]">
                        <Globe className="h-3 w-3" />
                        {study.links.website.label}
                      </span>
                    )}
                  </div>
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${
                      isPortraitCutout
                        ? "bg-[#f9f1ef]"
                        : isVishalta
                          ? "bg-[#050507]"
                          : "bg-[#eaf4ee]"
                    }`}
                  >
                    <Image
                      src={study.heroImage}
                      alt={study.heroImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className={
                        isPortraitCutout
                          ? "object-contain object-bottom p-3"
                          : isVishalta
                            ? "object-contain p-6"
                            : "object-cover"
                      }
                    />
                  </div>
                  <figcaption className="border-t border-[#e5e7eb] bg-white px-5 py-3 text-xs text-[#6b7280]">
                    {study.heroImageAlt}
                  </figcaption>
                </figure>

                {/* Secondary Project Asset */}
                <figure className="flex flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6] shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-white px-4 py-2.5">
                    <span className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#1B5E38]">
                      Project Highlight
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[0.66rem] text-[#6b7280]">
                      Verified Asset
                    </span>
                  </div>
                  <div
                    className={`relative flex-1 min-h-[260px] w-full overflow-hidden ${
                      isVishalta ? "bg-[#fff8ec]" : "bg-[#eaf4ee]"
                    }`}
                  >
                    <Image
                      src={study.detailImage}
                      alt={study.detailImageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={
                        isVishalta ? "object-contain p-2" : "object-cover"
                      }
                    />
                  </div>
                  <figcaption className="border-t border-[#e5e7eb] bg-white px-5 py-3 text-xs text-[#6b7280]">
                    {study.detailImageAlt}
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Editorial Deep Dive & Sticky Sidebar */}
        <section className="bg-white pb-24 pt-4">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.45fr_0.9fr]">
              {/* Left Narrative Column */}
              <div className="space-y-12">
                <Reveal>
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                      <span>Project Overview</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#111111]">
                      About the Engagement
                    </h2>
                    <p className="mt-4 text-[1rem] leading-[1.85] text-[#4b5563]">
                      {study.overview}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.05}>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-[20px] border border-[#e5e7eb] bg-[#f7f8f6] p-7">
                      <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#b87a22]">
                        01 &middot; The Challenge
                      </div>
                      <h3 className="text-lg font-bold text-[#111111]">
                        What Needed Solving
                      </h3>
                      <p className="mt-3 text-[0.92rem] leading-[1.75] text-[#4b5563]">
                        {study.challenge}
                      </p>
                    </div>

                    <div className="rounded-[20px] border border-[#1B5E38]/20 bg-[#f4faf6] p-7">
                      <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#1B5E38]">
                        02 &middot; Our Approach
                      </div>
                      <h3 className="text-lg font-bold text-[#111111]">
                        How We Delivered
                      </h3>
                      <p className="mt-3 text-[0.92rem] leading-[1.75] text-[#4b5563]">
                        {study.solution}
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                      <span>Actual Achievements</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#111111]">
                      Verified Deliverables &amp; Milestones
                    </h2>
                    <ul className="mt-6 space-y-3.5">
                      {study.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-3.5 rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B5E38] text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[0.94rem] leading-[1.7] text-[#111111]">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              {/* Right Sticky Sidebar */}
              <Reveal delay={0.08}>
                <aside className="sticky top-[96px] space-y-6 rounded-[24px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6] p-7">
                  <div>
                    <div className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      Client
                    </div>
                    <div className="mt-1 text-lg font-bold text-[#111111]">
                      {study.clientName}
                    </div>
                    <div className="mt-0.5 text-sm text-[#6b7280]">
                      {study.industry} &middot; {study.location}
                    </div>
                  </div>

                  <div className="border-t border-[#e5e7eb] pt-5">
                    <div className="mb-3 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      Services Provided
                    </div>
                    <ul className="space-y-2">
                      {study.servicesProvided.map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-2 text-[0.88rem] font-medium text-[#111111]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#1B5E38]" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#e5e7eb] pt-5">
                    <div className="mb-3 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      Technologies Used
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {study.technologiesUsed.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1 font-[family-name:var(--font-mono)] text-[0.72rem] font-medium text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#e5e7eb] pt-5">
                    <div className="mb-3 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                      Verified External Links
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {study.links.website && (
                        <a
                          href={study.links.website.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-[#1B5E38]/20 bg-[#eaf4ee] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38] transition-colors hover:bg-[#1B5E38] hover:text-white"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Globe className="h-3.5 w-3.5" />
                            Website: {study.links.website.label}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {study.links.instagram && (
                        <a
                          href={study.links.instagram.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-[#D4922A]/30 bg-[#fdf3e3] px-4 py-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#b87a22] transition-colors hover:bg-[#D4922A] hover:text-white"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Instagram className="h-3.5 w-3.5" />
                            Instagram: {study.links.instagram.handle}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#e5e7eb] pt-5">
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-[10px] border-2 border-[#D4922A] bg-[#D4922A] px-5 py-3 text-[0.88rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:bg-[#b87a22]"
                    >
                      <span>Start a Similar Project</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* More Case Studies */}
        <section className="bg-[#f4faf6] py-20">
          <div className="mx-auto max-w-[1180px] px-7">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#1B5E38]">
                  Continue Exploring
                </div>
                <h2 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#111111]">
                  More Verified <span className="gradient-text">Case Studies</span>
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38] transition-colors hover:text-[#D4922A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Case Studies</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherStudies.map((other) => (
                <Link
                  key={other.slug}
                  href={`/case-studies/${other.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_12px_32px_rgba(27,94,56,0.10)]"
                >
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#1B5E38]/20 bg-white">
                        <Image
                          src={other.logo}
                          alt={`${other.clientName} logo`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#1B5E38]">
                          {other.industry}
                        </div>
                        <div className="text-sm font-bold text-[#111111]">
                          {other.clientName}
                        </div>
                      </div>
                    </div>
                    <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#1B5E38]">
                      {other.projectName}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6b7280]">
                      {other.shortSummary}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E38]">
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
