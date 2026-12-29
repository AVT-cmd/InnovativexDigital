import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe, Instagram } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface FeaturedWorkCard {
  client: string;
  role: string;
  logo: string;
  summary: string;
  website?: { url: string; label: string };
  instagram?: { url: string; handle: string };
  caseStudySlug?: string;
}

const FEATURED_WORKS: FeaturedWorkCard[] = [
  {
    client: "Vishalta Superfood",
    role: "Food & D2C E-Commerce",
    logo: "/images/clients/vishalta.jpg",
    summary:
      "Built digital brand presence and WooCommerce D2C storefront connecting health-conscious consumers with Vishalta's millet superfood lineup.",
    website: { url: "https://milletmagic.co", label: "milletmagic.co" },
    instagram: {
      url: "https://www.instagram.com/vishalta_superfood/",
      handle: "@vishalta_superfood",
    },
    caseStudySlug: "vishalta-millet-magic",
  },
  {
    client: "Krisara Skin Clinic",
    role: "Dermatologist · Healthcare",
    logo: "/images/clients/krisara.jpg",
    summary:
      "Crafted a medically credible Next.js clinic website, local SEO positioning, and doctor personal branding for Dr. Rashmika Reddy (MD – DVL).",
    website: { url: "https://www.krisara.in", label: "krisara.in" },
    instagram: {
      url: "https://www.instagram.com/dr.rashmikareddy/",
      handle: "@dr.rashmikareddy",
    },
    caseStudySlug: "krisara-skin-clinic",
  },
  {
    client: "Maahaamc",
    role: "Rapper, Music Director & Lyricist",
    logo: "/images/clients/maahaamc.jpg",
    summary:
      "Designed artist personal brand identity, official web flagship, and Instagram audience positioning for releases and live bookings.",
    website: { url: "https://maahaamc.com", label: "maahaamc.com" },
    instagram: {
      url: "https://www.instagram.com/maahaamc/",
      handle: "@maahaamc",
    },
  },
  {
    client: "Lush Castle",
    role: "Luxury Event Venue",
    logo: "/images/clients/lush-castle.jpg",
    summary:
      "Elevated venue digital storytelling and launched the official 11-acre farmhouse website and visual showcase for stay and event inquiries.",
    website: { url: "https://lush-castle.com", label: "lush-castle.com" },
    instagram: {
      url: "https://www.instagram.com/lush.castle/",
      handle: "@lush.castle",
    },
    caseStudySlug: "lush-castle-venue",
  },
  {
    client: "Shine Home Care",
    role: "Home Care Services",
    logo: "/images/clients/shine-home-care.jpg",
    summary:
      "Engineered a clean, trustworthy service website and search-ready digital footprint tailored for local home care bookings in Hyderabad.",
    website: {
      url: "https://shinehomecare.co.in",
      label: "shinehomecare.co.in",
    },
  },
  {
    client: "KMS Convention",
    role: "Convention & Resort",
    logo: "/images/clients/kms-convention.jpg",
    summary:
      "Positioned KMS Convention & Resort across Instagram with cohesive hospitality branding, event highlights, and inquiry-focused creatives.",
    instagram: {
      url: "https://www.instagram.com/kms_convention/",
      handle: "@kms_convention",
    },
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#f7f8f6] py-24"
    >
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto max-w-[660px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Featured Client Works</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Creative Output.{" "}
              <span className="gradient-text">Business Outcomes.</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Verified websites, personal brands, and social ecosystems crafted
              by Innovative X Digital across industries — with direct links to
              each live destination.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Marquee Featured Work Cards with Explicit Platform Labels */}
      <div className="relative mt-14 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-20 before:bg-gradient-to-r before:from-[#f7f8f6] before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-20 after:bg-gradient-to-l after:from-[#f7f8f6] after:to-transparent sm:before:w-28 sm:after:w-28">
        <div className="animate-testimonials flex w-max gap-[22px] hover:[animation-play-state:paused]">
          {[...FEATURED_WORKS, ...FEATURED_WORKS].map((item, idx) => (
            <div
              key={`${item.client}-${idx}`}
              className="flex min-w-[360px] max-w-[360px] shrink-0 flex-col rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-7 py-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_12px_32px_rgba(27,94,56,0.10)]"
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#eaf4ee] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#1B5E38]">
                  Verified Work
                </span>
                {item.caseStudySlug && (
                  <Link
                    href={`/case-studies/${item.caseStudySlug}`}
                    className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold text-[#1B5E38] transition-colors hover:text-[#D4922A]"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>

              <p className="mb-6 flex-grow text-[0.92rem] leading-[1.78] text-[#444444]">
                {item.summary}
              </p>

              <div className="mt-auto border-t border-[#e5e7eb] pt-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#1B5E38]/20 bg-white">
                    <Image
                      src={item.logo}
                      alt={`${item.client} logo`}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[0.92rem] font-bold text-[#111111]">
                      {item.client}
                    </div>
                    <div className="truncate text-[0.75rem] text-[#6b7280]">
                      {item.role}
                    </div>
                  </div>
                </div>

                {/* Explicitly Labeled External Platform Links */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.website && (
                    <a
                      href={item.website.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.client} Website: ${item.website.label}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B5E38]/20 bg-[#eaf4ee] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#1B5E38] transition-colors hover:bg-[#1B5E38] hover:text-white"
                    >
                      <Globe className="h-3 w-3 shrink-0" />
                      <span>Website: {item.website.label}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-75" />
                    </a>
                  )}
                  {item.instagram && (
                    <a
                      href={item.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.client} Instagram: ${item.instagram.handle}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4922A]/30 bg-[#fdf3e3] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#b87a22] transition-colors hover:bg-[#D4922A] hover:text-white"
                    >
                      <Instagram className="h-3 w-3 shrink-0" />
                      <span>Instagram: {item.instagram.handle}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-75" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
