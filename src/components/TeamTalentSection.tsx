"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Palette,
  PenTool,
  TrendingUp,
} from "lucide-react";

const TALENT_DATA = [
  {
    id: "designer",
    grad: "from-[#133f28] to-[#1B5E38]",
    role: "Graphic & Brand Designer",
    name: "Creative Track · 01",
    desc: "Visual identity, social carousels, and high-converting ad creative crafted for ambitious digital brands.",
    win: "Brand Systems · Posters · Visual Craft",
    icon: Palette,
  },
  {
    id: "strategist",
    grad: "from-[#1B5E38] to-[#2d9e5f]",
    role: "SEO & Content Strategist",
    name: "Growth Track · 02",
    desc: "Search-first editorial planning, patient and buyer education content, and multi-industry storytelling.",
    win: "Search Authority · Healthcare · B2B",
    icon: PenTool,
  },
  {
    id: "editor",
    grad: "from-[#0369a1] to-[#0ea5e9]",
    role: "Short-Form Video Editor",
    name: "Studio Track · 03",
    desc: "High-retention Instagram Reels, YouTube Shorts, kinetic motion cuts, and sound design built for watch time.",
    win: "Reels · YouTube Shorts · Motion",
    icon: Film,
  },
  {
    id: "performance",
    grad: "from-[#b45309] to-[#D4922A]",
    role: "Performance & Growth Lead",
    name: "Acquisition Track · 04",
    desc: "Google Ads, YouTube campaigns, and disciplined conversion landing systems built for commercial pipeline.",
    win: "Google Ads · Funnel CRO · Analytics",
    icon: TrendingUp,
  },
  {
    id: "cinema",
    grad: "from-[#065f46] to-[#10b981]",
    role: "Cinematographer",
    name: "Production Track · 05",
    desc: "Commercial shoots, product visual direction, lighting, and dynamic on-set storytelling across Hyderabad.",
    win: "Brand Films · Studio Production",
    icon: Camera,
  },
] as const;

const DURATION_MS = 5000;

export function TeamTalentSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const N = TALENT_DATA.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % N);
    }, DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, N]);

  const prevIdx = (current - 1 + N) % N;
  const nextIdx = (current + 1) % N;

  const visibleCards = [
    { data: TALENT_DATA[prevIdx], isActive: false },
    { data: TALENT_DATA[current], isActive: true },
    { data: TALENT_DATA[nextIdx], isActive: false },
  ];

  return (
    <section
      id="talent-home"
      className="overflow-hidden bg-[#f7f8f6] py-24"
    >
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
            <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
            <span>Talent We&apos;ve Helped Launch</span>
          </div>

          <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
            Real People, Real <span className="gradient-text">Growth</span>
          </h2>

          <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
            Creators, writers, editors, and camera professionals who took the
            leap — and built something real.
          </p>
        </div>

        {/* 3-Card Stage Carousel Matching Narrativex Talent Track */}
        <div className="relative">
          <div className="overflow-hidden py-5 pb-7">
            <div className="flex items-start justify-center gap-6">
              {visibleCards.map(({ data, isActive }) => {
                const Icon = data.icon;
                return (
                  <div
                    key={`${data.id}-${isActive ? "center" : "side"}`}
                    onMouseEnter={() => {
                      if (isActive) setPaused(true);
                    }}
                    onMouseLeave={() => {
                      if (isActive) setPaused(false);
                    }}
                    className={`w-full shrink-0 overflow-hidden rounded-[20px] bg-white transition-all duration-300 md:w-[31%] ${
                      isActive
                        ? "scale-100 border-[1.5px] border-[#1B5E38] opacity-100 shadow-[0_20px_60px_rgba(27,94,56,0.13)]"
                        : "hidden scale-[0.93] border-[1.5px] border-[#e5e7eb] opacity-55 shadow-none md:block"
                    }`}
                  >
                    <div
                      className={`relative flex h-[280px] items-center justify-center bg-gradient-to-br ${data.grad}`}
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-sm">
                        <Icon className="h-9 w-9" />
                      </div>
                      <span className="absolute bottom-3.5 left-3.5 rounded-full bg-black/35 px-3 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold tracking-[0.04em] text-white backdrop-blur-sm">
                        {data.role}
                      </span>

                      {isActive && (
                        <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-white/25">
                          <div
                            key={`${current}-${paused}`}
                            style={{
                              animation: paused
                                ? "none"
                                : `marquee ${DURATION_MS}ms linear forwards`,
                            }}
                            className="h-full w-full bg-[#4ade80]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h4 className="mb-1 text-[1.05rem] font-bold text-[#111111]">
                        {data.name}
                      </h4>
                      <p className="mb-3.5 text-[0.85rem] leading-[1.65] text-[#6b7280]">
                        {data.desc}
                      </p>
                      <div className="flex items-center gap-2 rounded-lg bg-[#f4faf6] px-3 py-2">
                        <span className="text-[0.76rem] font-semibold text-[#1B5E38]">
                          {data.win}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Prev / Next Circular Buttons */}
          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev - 1 + N) % N)}
            aria-label="Previous talent track"
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#e5e7eb] bg-white text-[#1B5E38] shadow-sm transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white md:-left-4"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev + 1) % N)}
            aria-label="Next talent track"
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#e5e7eb] bg-white text-[#1B5E38] shadow-sm transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white md:-right-4"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div className="mt-5 flex justify-center gap-2">
            {TALENT_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.role}`}
                onClick={() => setCurrent(idx)}
                className={`h-[7px] rounded-full transition-all duration-300 ${
                  idx === current
                    ? "w-[22px] bg-[#1B5E38]"
                    : "w-[7px] bg-[#e5e7eb]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-11 text-center">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-transparent px-7 py-3 text-[0.9rem] font-semibold text-[#1B5E38] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B5E38] hover:text-white"
          >
            Join the Team &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
