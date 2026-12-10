import Image from "next/image";
import Link from "next/link";
import { Layers, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const COL_UP_CARDS = [
  {
    src: "/images/reel-content.jpg",
    title: "Short-Form Reels Studio",
    type: "reel" as const,
  },
  {
    src: "/images/reel-strategy.jpg",
    title: "Search & Brand Strategy",
    type: "carousel" as const,
  },
  {
    src: "/images/reel-performance.jpg",
    title: "Conversion Web Engineering",
    type: "reel" as const,
  },
] as const;

const COL_DOWN_CARDS = [
  {
    src: "/images/reel-performance.jpg",
    title: "Google & YouTube Growth",
    type: "carousel" as const,
  },
  {
    src: "/images/reel-content.jpg",
    title: "Creator Production Set",
    type: "reel" as const,
  },
  {
    src: "/images/reel-strategy.jpg",
    title: "Audience Analytics",
    type: "carousel" as const,
  },
] as const;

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
                <span>Stay Connected</span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                Follow Our <span className="gradient-text">Story</span>
              </h2>

              <p className="mb-7 mt-3.5 max-w-[460px] text-[1.02rem] leading-[1.78] text-[#6b7280]">
                Behind the work, the wins, and the words — it all lives on our
                Instagram. Join the community building the future of creative
                media and digital growth.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#133f28]"
              >
                Follow @innovatexdigital &rarr;
              </Link>
            </Reveal>
          </div>

          {/* Right Dual Counter-Scrolling Vertical Columns Matching Narrativex */}
          <div className="flex h-[560px] gap-3 overflow-hidden">
            {/* Column 1 Scrolling Up */}
            <div className="flex-1 overflow-hidden">
              <div className="animate-col-up flex flex-col gap-3">
                {[...COL_UP_CARDS, ...COL_UP_CARDS].map((card, idx) => (
                  <div
                    key={`up-${idx}`}
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-[1.5px] border-[#e5e7eb]"
                  >
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-[#111111] shadow-sm">
                      {card.type === "reel" ? (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-[#111111]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {card.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2 Scrolling Down */}
            <div className="flex-1 overflow-hidden">
              <div className="animate-col-down flex flex-col gap-3">
                {[...COL_DOWN_CARDS, ...COL_DOWN_CARDS].map((card, idx) => (
                  <div
                    key={`down-${idx}`}
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-[1.5px] border-[#e5e7eb]"
                  >
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-[#111111] shadow-sm">
                      {card.type === "reel" ? (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-[#111111]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {card.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
