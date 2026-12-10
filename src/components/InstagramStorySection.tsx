import Image from "next/image";
import { Instagram, Layers, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/lib/site-data";

interface InstaWorkCard {
  src: string;
  title: string;
  handle: string;
  href: string;
  type: "reel" | "carousel";
}

const COL_UP_CARDS: InstaWorkCard[] = [
  {
    src: "/images/insta/work-vishalta.jpg",
    title: "Vishalta Superfood",
    handle: "@vishalta_superfood",
    href: "https://www.instagram.com/vishalta_superfood/",
    type: "reel",
  },
  {
    src: "/images/insta/work-krisara.jpg",
    title: "Krisara Skin Clinic",
    handle: "@dr.rashmikareddy",
    href: "https://www.instagram.com/dr.rashmikareddy/",
    type: "carousel",
  },
  {
    src: "/images/insta/work-coffee-katha.jpg",
    title: "Coffee.Katha",
    handle: "@coffee.katha",
    href: "https://www.instagram.com/coffee.katha/",
    type: "reel",
  },
  {
    src: "/images/insta/work-dynamic.jpg",
    title: "Dynamic Detailing Studioo",
    handle: "@dynamicdetailingstudioo",
    href: "https://www.instagram.com/dynamicdetailingstudioo/",
    type: "reel",
  },
  {
    src: "/images/insta/work-lush-castle.jpg",
    title: "Lush Castle",
    handle: "@lush.castle",
    href: "https://www.instagram.com/lush.castle/",
    type: "carousel",
  },
  {
    src: "/images/insta/work-milletty.jpg",
    title: "Milletty",
    handle: "@milletty_official",
    href: "https://www.instagram.com/milletty_official/",
    type: "reel",
  },
];

const COL_DOWN_CARDS: InstaWorkCard[] = [
  {
    src: "/images/insta/work-nawabs.jpg",
    title: "Nawabs Rock Band",
    handle: "@vrnawabs",
    href: "https://www.instagram.com/vrnawabs/",
    type: "reel",
  },
  {
    src: "/images/insta/work-maahaamc.jpg",
    title: "Maahaamc",
    handle: "@maahaamc",
    href: "https://www.instagram.com/maahaamc/",
    type: "carousel",
  },
  {
    src: "/images/insta/work-bhukkad.jpg",
    title: "Bhukkad Dhaba",
    handle: "@bhukkaddhaba.eu",
    href: "https://www.instagram.com/bhukkaddhaba.eu/",
    type: "reel",
  },
  {
    src: "/images/insta/work-kms.jpg",
    title: "KMS Convention & Resort",
    handle: "@kms_convention",
    href: "https://www.instagram.com/kms_convention/",
    type: "carousel",
  },
  {
    src: "/images/insta/work-telangana.jpg",
    title: "Telangana Ruchulu",
    handle: "@sri_telangana_ruchulu",
    href: "https://www.instagram.com/sri_telangana_ruchulu/",
    type: "reel",
  },
  {
    src: "/images/insta/work-carvaan.jpg",
    title: "Band Carvaantimes",
    handle: "@andcarvaantimes",
    href: "https://www.instagram.com/andcarvaantimes/",
    type: "reel",
  },
];

export function InstagramStorySection() {
  return (
    <section id="social-home" className="bg-[#f4faf6] py-20">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Copy Column */}
          <div>
            <Reveal>
              <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Stay Connected &middot; Recent Instagram Works</span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                Follow Our <span className="gradient-text">Story</span>
              </h2>

              <p className="mb-7 mt-3.5 max-w-[460px] text-[1.02rem] leading-[1.78] text-[#6b7280]">
                Behind the campaigns, client brand launches, personal brand
                transformations, and viral reels — explore recent brand stories
                crafted by{" "}
                <strong className="text-[#111111]">
                  {SITE_CONFIG.instagramHandle}
                </strong>{" "}
                on Instagram.
              </p>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-7 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#133f28]"
              >
                <Instagram className="h-4 w-4" />
                <span>Follow {SITE_CONFIG.instagramHandle} &rarr;</span>
              </a>
            </Reveal>
          </div>

          {/* Right Dual Counter-Scrolling Vertical Columns Matching Narrativex */}
          <div className="flex h-[580px] gap-3.5 overflow-hidden">
            {/* Column 1 Scrolling Up */}
            <div className="flex-1 overflow-hidden">
              <div className="animate-col-up flex flex-col gap-3.5 pb-3.5 hover:[animation-play-state:paused]">
                {[...COL_UP_CARDS, ...COL_UP_CARDS].map((card, idx) => (
                  <a
                    key={`up-${card.handle}-${idx}`}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border-[1.5px] border-[#e5e7eb] shadow-sm transition-transform duration-300 hover:border-[#1B5E38]"
                  >
                    <Image
                      src={card.src}
                      alt={`${card.title} — ${card.handle} by Innovate X Digital`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-[#111111] shadow-sm">
                      {card.type === "reel" ? (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-[#111111]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <div className="truncate text-xs font-bold text-white sm:text-[0.82rem]">
                        {card.title}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 truncate font-[family-name:var(--font-mono)] text-[0.66rem] text-[#4ade80]">
                        <Instagram className="h-2.5 w-2.5 shrink-0" />
                        <span className="truncate">{card.handle}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2 Scrolling Down */}
            <div className="flex-1 overflow-hidden">
              <div className="animate-col-down flex flex-col gap-3.5 pb-3.5 hover:[animation-play-state:paused]">
                {[...COL_DOWN_CARDS, ...COL_DOWN_CARDS].map((card, idx) => (
                  <a
                    key={`down-${card.handle}-${idx}`}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border-[1.5px] border-[#e5e7eb] shadow-sm transition-transform duration-300 hover:border-[#1B5E38]"
                  >
                    <Image
                      src={card.src}
                      alt={`${card.title} — ${card.handle} by Innovate X Digital`}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-[#111111] shadow-sm">
                      {card.type === "reel" ? (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-[#111111]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <div className="truncate text-xs font-bold text-white sm:text-[0.82rem]">
                        {card.title}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 truncate font-[family-name:var(--font-mono)] text-[0.66rem] text-[#4ade80]">
                        <Instagram className="h-2.5 w-2.5 shrink-0" />
                        <span className="truncate">{card.handle}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
