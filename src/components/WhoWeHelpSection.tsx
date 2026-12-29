"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clapperboard,
  Landmark,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StrategyCallButton } from "@/components/StrategyCallContext";
import { AUDIENCE_SEGMENTS, type AudienceSegment } from "@/lib/pricing-data";

type FilterId = "all" | AudienceSegment["id"];

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Audiences" },
  { id: "businesses", label: "Businesses" },
  { id: "politicians", label: "Politicians & Leaders" },
  { id: "creators", label: "Content Creators" },
  { id: "job-seekers", label: "Job Seekers" },
];

const AUDIENCE_STYLES: Record<
  AudienceSegment["id"],
  {
    icon: typeof Building2;
    bg: string;
    color: string;
    accentBar: string;
    borderHover: string;
    checkColor: string;
  }
> = {
  businesses: {
    icon: Building2,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
    accentBar: "from-[#1B5E38] to-[#4ade80]",
    borderHover: "hover:border-[#1B5E38]",
    checkColor: "text-[#1B5E38]",
  },
  politicians: {
    icon: Landmark,
    bg: "bg-[#fdf3e3]",
    color: "text-[#b87a22]",
    accentBar: "from-[#D4922A] to-[#f5c26b]",
    borderHover: "hover:border-[#D4922A]",
    checkColor: "text-[#b87a22]",
  },
  creators: {
    icon: Clapperboard,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
    accentBar: "from-[#2563EB] to-[#60a5fa]",
    borderHover: "hover:border-[#2563EB]",
    checkColor: "text-[#2563EB]",
  },
  "job-seekers": {
    icon: Briefcase,
    bg: "bg-[#f3e8ff]",
    color: "text-[#7C3AED]",
    accentBar: "from-[#7C3AED] to-[#a78bfa]",
    borderHover: "hover:border-[#7C3AED]",
    checkColor: "text-[#7C3AED]",
  },
};

export function WhoWeHelpSection() {
  const [selected, setSelected] = useState<FilterId>("all");

  const visibleSegments =
    selected === "all"
      ? AUDIENCE_SEGMENTS
      : AUDIENCE_SEGMENTS.filter((seg) => seg.id === selected);

  return (
    <section id="who-we-help" className="bg-[#f7f8f6] py-12 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-7 max-w-[680px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Tailored Growth Tracks</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Who We <span className="gradient-text">Help</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Different goals demand different playbooks. Choose the track built
              around your stage — from customer acquisition and public trust to
              creator partnerships and studio careers.
            </p>
          </div>
        </Reveal>

        {/* Interactive Role Selector Pill Bar */}
        <div
          role="tablist"
          aria-label="Filter audiences"
          className="mb-7 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = selected === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelected(tab.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-[0.82rem] ${
                  isActive
                    ? "text-white"
                    : "border border-[#e5e7eb] bg-white text-[#374151] hover:border-[#1B5E38]/60 hover:text-[#1B5E38]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="whoWeHelpActivePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1B5E38] shadow-[0_6px_18px_rgba(27,94,56,0.24)]"
                  />
                )}
                <span className="relative z-[1]">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean 2x2 Editorial Grid or Centered Spotlight Card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={
              selected === "all"
                ? "grid grid-cols-1 gap-6 md:grid-cols-2"
                : "mx-auto max-w-[640px]"
            }
          >
            {visibleSegments.map((segment) => {
              const style = AUDIENCE_STYLES[segment.id];
              const Icon = style.icon;
              return (
                <article
                  key={segment.id}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(0,0,0,0.08)] sm:p-7 ${style.borderHover}`}
                >
                  {/* Animated Top Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.22] bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100 ${style.accentBar}`}
                  />

                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.06, rotate: -3 }}
                      transition={{ type: "spring", stiffness: 360, damping: 20 }}
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.bg} ${style.color}`}
                    >
                      <Icon className="h-6 w-6" />
                    </motion.div>

                    <div className="min-w-0">
                      <div className="font-[family-name:var(--font-mono)] text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-[#6b7280]">
                        {segment.subtitle}
                      </div>
                      <h3 className="mt-1 font-[family-name:var(--font-serif)] text-[1.7rem] font-semibold leading-tight text-[#111111]">
                        {segment.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-[0.91rem] leading-[1.74] text-[#6b7280]">
                    {segment.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-[#e5e7eb] pt-5 sm:grid-cols-2">
                    {segment.services.map((svc) => (
                      <li
                        key={svc}
                        className="relative pl-4 text-[0.82rem] font-medium leading-snug text-[#111111]"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 font-bold ${style.checkColor}`}
                        >
                          &rarr;
                        </span>
                        {svc}
                      </li>
                    ))}
                  </ul>

                  {/* Uniform Side-by-Side Single-Line CTAs */}
                  <div className="mt-auto grid grid-cols-1 gap-2.5 pt-5 sm:grid-cols-2">
                    <Link
                      href={segment.primaryCta.href}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border-2 border-[#1B5E38] bg-[#1B5E38] px-4 text-center text-[0.83rem] font-semibold text-white transition-all hover:bg-[#133f28]"
                    >
                      <span>{segment.primaryCta.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>

                    {segment.secondaryCta.kind === "booking" ? (
                      <StrategyCallButton
                        topic={segment.secondaryCta.topic}
                        className="inline-flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6] px-4 text-center text-[0.83rem] font-semibold text-[#111111] transition-all hover:border-[#D4922A] hover:bg-[#fdf3e3] hover:text-[#b87a22]"
                      >
                        <span>{segment.secondaryCta.label}</span>
                      </StrategyCallButton>
                    ) : (
                      <Link
                        href={segment.secondaryCta.href}
                        className="inline-flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6] px-4 text-center text-[0.83rem] font-semibold text-[#111111] transition-all hover:border-[#1B5E38] hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
                      >
                        <span>{segment.secondaryCta.label}</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
