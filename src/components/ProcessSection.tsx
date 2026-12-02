"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Compass,
  Pause,
  Play,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_INTERVAL_MS = 4500;

const STEP_META = [
  {
    icon: Search,
    deliverables: [
      "Technical SEO & Site Audit",
      "Competitor & Keyword Mapping",
      "Conversion Funnel Baseline",
    ],
  },
  {
    icon: Compass,
    deliverables: [
      "Brand Positioning & Messaging",
      "Channel & Budget Allocation",
      "90-Day Growth Roadmap",
    ],
  },
  {
    icon: Sparkles,
    deliverables: [
      "UI/UX & Website Engineering",
      "Short-Form Reels & Ad Creative",
      "Search-Ready Content Assets",
    ],
  },
  {
    icon: Rocket,
    deliverables: [
      "Analytics & Conversion Tracking",
      "Multi-Channel Campaign Rollout",
      "Cross-Device Speed & QA Checks",
    ],
  },
  {
    icon: TrendingUp,
    deliverables: [
      "Creative & Bid A/B Testing",
      "Monthly Performance Reporting",
      "Compounding Organic & Paid Scale",
    ],
  },
] as const;

function StepVisualGraphic({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    // 01 Discover: Animated Audit Scanner Bars
    const rows = [
      { label: "Technical SEO Health", width: "86%" },
      { label: "Audience Search Intent", width: "92%" },
      { label: "Conversion Readiness", width: "74%" },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#146C3A]">
          <span>Live Discovery Scan</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#2DB563]" />
            Auditing
          </span>
        </div>
        {rows.map((row, idx) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-[#52575C]">
              <span>{row.label}</span>
              <span className="font-mono text-[#146C3A]">{row.width}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F3EE]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: row.width }}
                transition={{ duration: 0.9, delay: 0.12 * idx, ease: EASE }}
                className="h-full rounded-full bg-gradient-to-r from-[#146C3A] to-[#2DB563]"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (stepIndex === 1) {
    // 02 Strategize: Animated Roadmap Nodes
    const nodes = ["Audience Clarity", "Channel Mix", "KPI Architecture"];
    return (
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#146C3A]">
          Blueprint Alignment
        </p>
        <div className="relative space-y-3 pl-5">
          <motion.span
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute bottom-3 left-1.5 top-3 w-[2px] origin-top bg-[#2DB563]/45"
          />
          {nodes.map((label, idx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.15 * idx, ease: EASE }}
              className="relative flex items-center justify-between rounded-xl border border-[#14171A]/[0.08] bg-[#FCFBF8] px-4 py-3"
            >
              <span className="absolute -left-[19px] h-3 w-3 rounded-full border-2 border-white bg-[#2DB563] shadow-sm" />
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#14171A]">
                {label}
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase text-[#146C3A]">
                Mapped
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (stepIndex === 2) {
    // 03 Create: Animated Layered Creative Cards
    const cards = [
      { title: "Brand Identity", tag: "Design" },
      { title: "High-Speed Web", tag: "Next.js" },
      { title: "Campaign Reels", tag: "Content" },
    ];
    return (
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#146C3A]">
          Production Sprint
        </p>
        <div className="grid grid-cols-3 gap-3">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.12 * idx, ease: EASE }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-2xl border border-[#2DB563]/30 bg-[#FCFBF8] p-4 shadow-sm"
            >
              <span className="inline-block w-fit rounded-full bg-[#EAF7EF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#146C3A]">
                {card.tag}
              </span>
              <p className="mt-6 font-[family-name:var(--font-display)] text-sm font-bold text-[#14171A]">
                {card.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (stepIndex === 3) {
    // 04 Launch: Animated Multi-Channel Signal Pulse
    const channels = ["Search & SEO", "Google & YouTube Ads", "Social & Reels", "Web Analytics"];
    return (
      <div className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#146C3A]">
          Multi-Channel Deployment
        </p>
        <div className="grid grid-cols-2 gap-3">
          {channels.map((ch, idx) => (
            <motion.div
              key={ch}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * idx, ease: EASE }}
              className="flex items-center gap-2.5 rounded-xl border border-[#14171A]/[0.08] bg-[#FCFBF8] px-3.5 py-3"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DB563] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2DB563]" />
              </span>
              <span className="text-xs font-semibold text-[#14171A]">{ch}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // 05 Optimize: Animated Compounding Growth Bars
  const bars = [28, 42, 50, 66, 78, 96];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#146C3A]">
        <span>Compounding Velocity</span>
        <span>Iterative Scale</span>
      </div>
      <div className="flex h-32 items-end gap-2.5 rounded-2xl border border-[#14171A]/[0.07] bg-[#FCFBF8] px-5 pb-4 pt-6">
        {bars.map((h, idx) => (
          <div key={idx} className="flex h-full flex-1 flex-col justify-end">
            <motion.div
              initial={{ height: "8%" }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.75, delay: 0.08 * idx, ease: EASE }}
              className="w-full rounded-t-lg bg-gradient-to-t from-[#146C3A] to-[#2DB563]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeStep = PROCESS_STEPS[activeIndex];
  const activeMeta = STEP_META[activeIndex];
  const ActiveIcon = activeMeta.icon;

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, STEP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered]);

  const progressPercent = (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section
      id="process"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden border-b border-[#14171A]/[0.08] bg-[#FCFBF8] py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Emerald Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[360px] w-[360px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 181, 99, 0.14) 0%, rgba(252, 251, 248, 0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Header Row + Play/Pause Auto-Cycle Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[760px]">
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#146C3A]">
                  Process &amp; Insights
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#14171A] sm:text-5xl lg:text-[3.75rem]">
                From first insight to{" "}
                <span className="italic text-[#146C3A]">
                  compounding impact
                </span>
                <span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#14171A]/14 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14171A] shadow-sm transition-colors hover:border-[#2DB563] hover:text-[#146C3A]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#2DB563]" />
                  <span>Auto-Walkthrough On</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#2DB563]" />
                  <span>Resume Walkthrough</span>
                </>
              )}
            </button>
          </Reveal>
        </div>

        {/* Interactive Animated 5-Step Progress Track */}
        <div className="relative mt-10 lg:mt-12">
          {/* Background Rail (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-6 hidden h-[2px] bg-[#14171A]/10 lg:block"
          />

          {/* Animated Filling Emerald Beam (Desktop) */}
          <motion.div
            aria-hidden="true"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.55, ease: EASE }}
            className="pointer-events-none absolute left-8 top-6 hidden h-[2px] max-w-[calc(100%-4rem)] bg-gradient-to-r from-[#146C3A] via-[#2DB563] to-[#3CD076] lg:block"
          />

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_META[idx].icon;
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] ${
                      isActive
                        ? "border-[#2DB563] bg-white shadow-[0_16px_40px_rgba(45,181,99,0.14)]"
                        : "border-[#14171A]/[0.08] bg-white/70 hover:border-[#2DB563]/45 hover:bg-white"
                    }`}
                  >
                    {/* Animated Node Icon */}
                    <div className="relative mb-4 flex items-center gap-3">
                      <span
                        className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? "border-[#2DB563] bg-[#146C3A] text-white scale-105"
                            : isCompleted
                              ? "border-[#2DB563] bg-[#EAF7EF] text-[#146C3A]"
                              : "border-[#14171A]/15 bg-[#FCFBF8] text-[#52575C] group-hover:border-[#2DB563]"
                        }`}
                      >
                        {isActive && (
                          <span className="absolute inset-0 animate-ping rounded-full bg-[#2DB563]/35" />
                        )}
                        <Icon className="relative z-10 h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#146C3A]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.015em] text-[#14171A]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#676767]">
                      {step.focus}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Live Animated Step Spotlight Card */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#14171A]/[0.09] bg-white p-7 shadow-[0_20px_60px_rgba(20,23,26,0.06)] sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              {/* Left: Detailed Narrative & Deliverables */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-[#EAF7EF] px-3.5 py-1">
                  <ActiveIcon className="h-3.5 w-3.5 text-[#146C3A]" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#146C3A]">
                    Stage {activeStep.number} · {activeStep.focus}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#14171A] sm:text-4xl">
                  {activeStep.number} &mdash; {activeStep.title}
                </h3>

                <p className="mt-3 max-w-[580px] text-sm leading-relaxed text-[#52575C] sm:text-base">
                  {activeStep.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {activeMeta.deliverables.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 * idx }}
                      className="flex items-start gap-2 rounded-xl border border-[#14171A]/[0.07] bg-[#FCFBF8] p-3 text-xs font-semibold text-[#14171A]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Right: Custom Animated Micro-Graphic for Active Stage */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#14171A]/[0.08] bg-[#F4F3EE]/60 p-6">
                  <StepVisualGraphic stepIndex={activeIndex} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
