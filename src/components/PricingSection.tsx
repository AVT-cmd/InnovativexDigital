"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Info, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useStrategyCall } from "@/components/StrategyCallContext";
import { PRICING_CATEGORIES, PRICING_META } from "@/lib/pricing-data";

export function PricingSection({ compact = false }: { compact?: boolean }) {
  const [activeCategoryId, setActiveCategoryId] = useState(
    PRICING_CATEGORIES[0].id
  );
  const { openBooking } = useStrategyCall();

  const activeCategory =
    PRICING_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    PRICING_CATEGORIES[0];

  return (
    <section
      id="packages"
      className={`${compact ? "bg-white pb-12 pt-4 sm:pb-14 sm:pt-6" : "bg-white py-12 sm:py-14"}`}
    >
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-7 max-w-[680px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>{PRICING_META.badgeLabel}</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Our <span className="gradient-text">Packages</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Indicative Basic, Standard, and Premium starting ranges across our
              four core pillars — scoped precisely after a discovery call.
            </p>
          </div>
        </Reveal>

        {/* Category Switcher Tabs with Sliding Spring Indicator */}
        <div
          role="tablist"
          aria-label="Service package categories"
          className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PRICING_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-[0.82rem] ${
                  isActive
                    ? "text-white"
                    : "border border-[#e5e7eb] bg-[#f7f8f6] text-[#374151] hover:border-[#1B5E38] hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pricingCategoryPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1B5E38] shadow-[0_6px_18px_rgba(27,94,56,0.22)]"
                  />
                )}
                <span className="relative z-[1]">{category.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mx-auto mb-7 max-w-[600px] text-center text-sm text-[#6b7280]">
          {activeCategory.description}
        </p>

        {/* Animated 3-Column Tier Grid */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-7 md:grid-cols-3"
          >
          {activeCategory.tiers.map((pkg) => {
            const isRecommended = Boolean(pkg.recommended);
            const quoteHref = `/contact?tab=brand&enquiry=${encodeURIComponent(
              activeCategory.enquiryValue
            )}&package=${encodeURIComponent(
              `${activeCategory.shortLabel} — ${pkg.tier}: ${pkg.name}`
            )}`;

            return (
              <div
                key={pkg.id}
                className={`relative flex h-full flex-col rounded-[24px] p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isRecommended
                    ? "border-2 border-[#1B5E38] bg-[#0d3320] text-white shadow-[0_22px_56px_rgba(13,51,32,0.22)]"
                    : "border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6]/70 text-[#111111] hover:border-[#1B5E38] hover:bg-white hover:shadow-[0_14px_38px_rgba(0,0,0,0.08)]"
                }`}
              >
                {isRecommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4922A] px-4 py-1 font-[family-name:var(--font-mono)] text-[0.66rem] font-bold uppercase tracking-[0.12em] text-white shadow-md">
                      <Sparkles className="h-3 w-3" />
                      <span>Recommended</span>
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.1em] ${
                      isRecommended
                        ? "bg-white/10 text-[#4ade80]"
                        : "bg-[#eaf4ee] text-[#1B5E38]"
                    }`}
                  >
                    {pkg.tier}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.06em] ${
                      isRecommended ? "text-white/55" : "text-[#6b7280]"
                    }`}
                  >
                    Placeholder
                  </span>
                </div>

                <h3
                  className={`mt-4 font-[family-name:var(--font-serif)] text-2xl font-semibold ${
                    isRecommended ? "text-white" : "text-[#111111]"
                  }`}
                >
                  {pkg.name}
                </h3>

                <p
                  className={`mt-2 text-[0.86rem] leading-[1.65] ${
                    isRecommended ? "text-white/75" : "text-[#6b7280]"
                  }`}
                >
                  {pkg.summary}
                </p>

                <div
                  className={`my-6 border-y py-5 ${
                    isRecommended ? "border-white/15" : "border-[#e5e7eb]"
                  }`}
                >
                  <div
                    className={`font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.1em] ${
                      isRecommended ? "text-white/60" : "text-[#6b7280]"
                    }`}
                  >
                    Indicative Starting Price
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span
                      className={`font-[family-name:var(--font-serif)] text-[2.4rem] font-bold leading-none ${
                        isRecommended ? "text-[#D4922A]" : "text-[#1B5E38]"
                      }`}
                    >
                      {pkg.startingPrice}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isRecommended ? "text-white/70" : "text-[#6b7280]"
                      }`}
                    >
                      {pkg.billingCycle}
                    </span>
                  </div>
                </div>

                <ul className="mb-8 space-y-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 text-[0.86rem] leading-[1.55] ${
                        isRecommended ? "text-white/90" : "text-[#374151]"
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isRecommended ? "text-[#4ade80]" : "text-[#1B5E38]"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto space-y-2.5">
                  <Link
                    href={quoteHref}
                    className={`inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border-2 px-5 text-[0.86rem] font-semibold transition-all ${
                      isRecommended
                        ? "border-[#D4922A] bg-[#D4922A] text-white shadow-[0_4px_14px_rgba(212,146,42,0.28)] hover:bg-[#b87a22]"
                        : "border-[#1B5E38] bg-[#1B5E38] text-white hover:bg-[#133f28]"
                    }`}
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking(
                        `${activeCategory.shortLabel} — ${pkg.tier}: ${pkg.name}`
                      )
                    }
                    className={`inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-[10px] border px-5 text-[0.82rem] font-semibold transition ${
                      isRecommended
                        ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                        : "border-[#d1d5db] bg-white text-[#111111] hover:border-[#1B5E38] hover:text-[#1B5E38]"
                    }`}
                  >
                    Discuss Your Requirements
                  </button>
                </div>
              </div>
            );
          })}
          </motion.div>
        </AnimatePresence>

        {/* Indicative Pricing Disclaimer */}
        <div className="mx-auto mt-7 flex max-w-[820px] items-start gap-3 rounded-2xl border border-[#D4922A]/35 bg-[#fdf3e3] px-5 py-4 text-[0.82rem] leading-relaxed text-[#7a5216]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#b87a22]" />
          <p>
            <strong>Note on Pricing:</strong> {PRICING_META.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
