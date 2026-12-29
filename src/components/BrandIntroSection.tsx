"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useStrategyCall } from "@/components/StrategyCallContext";

const PANELS = [
  {
    id: "01",
    tab: "Who Are We",
    eyebrow: "A Brand Should Be Heard",
    headingPrefix: "Every Brand Has a Story.",
    headingLine2: "We Make Sure ",
    headingItalic: "The World Hears It.",
    body: "Innovate X Digital is a full-service digital marketing and personal branding agency in Hyderabad helping startups, SMEs, enterprises, entrepreneurs, creators, doctors, CEOs, and professionals establish a powerful digital presence with 11+ years of experience and 180+ happy clients.",
    tags: [
      "Digital Growth",
      "Personal Branding",
      "Creative Studio",
      "Tech + AI",
    ],
    ctaText: "Learn More About Us →",
    ctaHref: "/about",
    ctaStyle: "primary" as const,
  },
  {
    id: "02",
    tab: "Our Mission",
    eyebrow: "Turning Ambition Into Momentum",
    headingPrefix: "Memorable Brands &",
    headingLine2: "",
    headingItalic: "Measurable Business Growth.",
    body: "Our mission is to build memorable brands, generate measurable business growth, empower entrepreneurs with powerful personal brands, leverage AI and digital innovation for scalable success, and deliver transparent, ROI-focused marketing solutions.",
    tags: [
      "ROI-Focused",
      "Executive Authority",
      "AI & Digital Innovation",
    ],
    ctaText: "Explore Our Services →",
    ctaHref: "/services",
    ctaStyle: "primary" as const,
  },
  {
    id: "03",
    tab: "Why Choose Us",
    eyebrow: "Not Another Agency. A Growth Partner.",
    headingPrefix: "Where Strategy Meets",
    headingLine2: "",
    headingItalic: "Creativity & Performance.",
    body: "We combine data-driven marketing, AI-powered strategies, creative storytelling, personal branding expertise, transparent reporting, and a dedicated growth team to deliver end-to-end digital solutions built for long-term scale.",
    tags: [
      "Data-Driven Marketing",
      "Transparent Reporting",
      "Dedicated Growth Team",
    ],
    ctaText: "Book a Free Strategy Call →",
    ctaHref: "/contact",
    ctaStyle: "gold" as const,
  },
] as const;

const DURATION_MS = 5000;

export function BrandIntroSection() {
  const { openBooking } = useStrategyCall();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PANELS.length);
    }, DURATION_MS);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const panel = PANELS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="grid min-h-[580px] grid-cols-1 overflow-hidden rounded-[28px] border-[1.5px] border-[#e5e7eb] shadow-[0_24px_80px_rgba(27,94,56,0.10),0_2px_8px_rgba(0,0,0,0.04)] lg:grid-cols-[340px_1fr]">
          {/* LEFT DARK FOREST PANEL */}
          <div className="relative flex flex-col overflow-hidden bg-[#0d3320] px-7 py-10 sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 hidden h-[260px] w-[260px] rounded-full bg-white/[0.03] lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-14 -left-14 hidden h-[200px] w-[200px] rounded-full bg-white/[0.025] lg:block"
            />

            <div className="mb-6 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.18em] text-white/35 lg:mb-12">
              Innovate X Digital &middot; Hyderabad
            </div>

            <div className="grid grid-cols-3 gap-2 lg:flex lg:flex-1 lg:flex-col lg:gap-1">
              {PANELS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => {
                      if (isActive) setPaused(true);
                    }}
                    onMouseLeave={() => {
                      if (isActive) setPaused(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative flex w-full items-center gap-3 rounded-[14px] px-3.5 py-3.5 text-left transition-colors duration-300 lg:gap-4 lg:px-5 lg:py-[18px] ${
                        isActive
                          ? "bg-white/[0.09]"
                          : "hover:bg-white/[0.05]"
                      }`}
                    >
                      <span
                        className={`hidden min-w-[18px] font-[family-name:var(--font-mono)] text-[0.6rem] tracking-[0.1em] transition-colors lg:inline ${
                          isActive ? "text-[#4ade80]" : "text-white/25"
                        }`}
                      >
                        {item.id}
                      </span>

                      <span
                        className={`flex-1 font-[family-name:var(--font-serif)] text-lg font-semibold leading-none tracking-[-0.02em] transition-colors lg:text-[1.55rem] ${
                          isActive ? "text-white" : "text-white/30"
                        }`}
                      >
                        {item.tab}
                      </span>

                      <span
                        className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition-all lg:inline-flex ${
                          isActive
                            ? "border-[#4ade80] bg-[#4ade80] text-[#0d3320]"
                            : "border-white/12 text-white/20"
                        }`}
                      >
                        &rarr;
                      </span>
                    </button>

                    <div
                      className={`mx-5 mb-2.5 ml-[54px] hidden h-[2px] overflow-hidden rounded-sm bg-white/[0.08] transition-opacity lg:block ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          key={`${item.id}-${activeIndex}-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: paused ? 0.5 : 1 }}
                          transition={{
                            duration: DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="h-full w-full origin-left bg-[#4ade80]"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 hidden pt-8 font-[family-name:var(--font-mono)] text-[0.62rem] tracking-[0.08em] text-white/25 lg:block">
              Strategy &times; Creativity &times; Technology &times; Performance
            </div>
          </div>

          {/* RIGHT WHITE ANIMATED PANEL */}
          <div className="relative flex min-h-[470px] flex-col justify-center overflow-hidden bg-white p-8 sm:p-14 lg:px-16 lg:py-[60px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={panel.id}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <div className="mb-4 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.15em] text-[#1B5E38]">
                  <span className="inline-block h-[2px] w-7 rounded-sm bg-[#1B5E38]" />
                  <span>{panel.eyebrow}</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-[#111111]">
                  {panel.headingPrefix}
                  <br />
                  {panel.headingLine2}
                  <em className="italic text-[#1B5E38]">
                    {panel.headingItalic}
                  </em>
                </h2>

                <div className="my-6 h-px w-10 bg-[#e5e7eb]" />

                <p className="mb-7 max-w-[500px] text-[0.96rem] leading-[1.85] text-[#6b7280]">
                  {panel.body}
                </p>

                <div className="mb-9 flex flex-wrap gap-2">
                  {panel.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1B5E38]/12 bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.74rem] font-semibold tracking-[0.04em] text-[#1B5E38] transition-colors hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {panel.id === "03" ? (
                  <button
                    type="button"
                    onClick={() => openBooking("Growth Partnership Strategy")}
                    className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b87a22]"
                  >
                    {panel.ctaText}
                  </button>
                ) : (
                  <Link
                    href={panel.ctaHref}
                    className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#133f28]"
                  >
                    {panel.ctaText}
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 right-8 select-none font-[family-name:var(--font-serif)] text-[6rem] font-bold leading-none tracking-[-0.05em] text-[#1B5E38]/[0.05] lg:text-[9rem]"
            >
              {panel.id}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
