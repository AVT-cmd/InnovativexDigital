import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FEATURED_WORKS = [
  {
    client: "Vishalta Superfood",
    role: "Food & D2C E-Commerce",
    logo: "/images/clients/vishalta.jpg",
    summary:
      "Built digital brand presence and online storefront showcase connecting health-conscious consumers with Vishalta's millet superfood lineup.",
    deliverable: "milletmagic.co · @vishalta_superfood",
    href: "https://milletmagic.co",
  },
  {
    client: "Krisara Skin Clinic",
    role: "Dermatologist · Healthcare",
    logo: "/images/clients/krisara.jpg",
    summary:
      "Crafted medically credible digital presence, clinic web flagship, and doctor personal branding on Instagram for Dr. Rashmika Reddy.",
    deliverable: "krisaragastro.com · @dr.rashmikareddy",
    href: "https://krisaragastro.com",
  },
  {
    client: "Maahaamc",
    role: "Rapper, Music Director & Lyricist",
    logo: "/images/clients/maahaamc.jpg",
    summary:
      "Designed artist personal brand identity, official web flagship, and Instagram audience positioning for releases and live bookings.",
    deliverable: "maahaamc.com · @maahaamc",
    href: "https://maahaamc.com",
  },
  {
    client: "Lush Castle",
    role: "Luxury Event Venue",
    logo: "/images/clients/lush-castle.jpg",
    summary:
      "Elevated venue digital storytelling, web presence, and visual social showcase to drive celebration, stay, and event inquiries.",
    deliverable: "lush.castle.com · @lush.castle",
    href: "https://www.instagram.com/lush.castle/",
  },
  {
    client: "Shine Home Care",
    role: "Home Care Services",
    logo: "/images/clients/shine-home-care.jpg",
    summary:
      "Engineered a clean, trustworthy service website and search-ready digital footprint tailored for local home care bookings.",
    deliverable: "shinehomecare.co.in",
    href: "https://shinehomecare.co.in",
  },
  {
    client: "KMS Convention",
    role: "Convention & Resort",
    logo: "/images/clients/kms-convention.jpg",
    summary:
      "Positioned KMS Convention & Resort across Instagram with cohesive hospitality branding, event highlights, and inquiry-focused creatives.",
    deliverable: "@kms_convention",
    href: "https://www.instagram.com/kms_convention/",
  },
] as const;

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
              A closer look at websites, personal brands, and social ecosystems
              crafted by Innovate X Digital across industries.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Marquee Featured Work Cards Matching Narrativex */}
      <div className="relative mt-14 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-20 before:bg-gradient-to-r before:from-[#f7f8f6] before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-20 after:bg-gradient-to-l after:from-[#f7f8f6] after:to-transparent sm:before:w-28 sm:after:w-28">
        <div className="animate-testimonials flex w-max gap-[22px] hover:[animation-play-state:paused]">
          {[...FEATURED_WORKS, ...FEATURED_WORKS].map((item, idx) => (
            <a
              key={`${item.client}-${idx}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-[360px] max-w-[360px] shrink-0 flex-col rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-7 py-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_12px_32px_rgba(27,94,56,0.10)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-[#eaf4ee] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#1B5E38]">
                  Verified Work
                </span>
                <ExternalLink className="h-4 w-4 text-[#6b7280] transition-colors group-hover:text-[#1B5E38]" />
              </div>

              <p className="mb-6 flex-grow text-[0.92rem] leading-[1.78] text-[#444444]">
                {item.summary}
              </p>

              <div className="mt-auto flex items-center gap-3.5 border-t border-[#e5e7eb] pt-4">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#1B5E38]/20 bg-white">
                  <Image
                    src={item.logo}
                    alt={item.client}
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
                  <div className="truncate font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#1B5E38]">
                    {item.deliverable}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
