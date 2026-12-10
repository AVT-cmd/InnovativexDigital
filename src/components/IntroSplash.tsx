"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const INTRO_DURATION_MS = 7200;
const EASE_DISTRICT = [0.16, 1, 0.3, 1] as const;

const KINETIC_PILLARS = [
  { label: "STRATEGY", accent: "#4ade80" },
  { label: "CREATIVITY", accent: "#D4922A" },
  { label: "TECHNOLOGY", accent: "#4ade80" },
  { label: "PERFORMANCE", accent: "#D4922A" },
] as const;

/**
 * District-Inspired Opening App Splash Animation
 * Combines sweeping dark-stage spotlight cones, spring-snap kinetic pillar typography,
 * a central geometric emblem lockup, and a crisp cinema aperture wipe into the hero video.
 */
export function IntroSplash() {
  const [showIntro, setShowIntro] = useState(true);
  const [beat, setBeat] = useState<0 | 1 | 2>(0);
  const [activePillar, setActivePillar] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hasCustomVideo, setHasCustomVideo] = useState(false);

  useEffect(() => {
    if (!showIntro) return;

    // Respect reduced motion preferences immediately
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShowIntro(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / INTRO_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed < 1700) {
        setBeat(0);
      } else if (elapsed < 5100) {
        setBeat(1);
        const rel = elapsed - 1700;
        const idx = Math.min(3, Math.floor(rel / 850));
        setActivePillar(idx);
      } else {
        setBeat(2);
      }

      if (elapsed < INTRO_DURATION_MS) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setShowIntro(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowIntro(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [showIntro]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Innovate X Digital Opening Animation"
          initial={{ opacity: 1, clipPath: "circle(150% at 50% 50%)" }}
          exit={{
            opacity: 0,
            scale: 1.06,
            clipPath: "circle(0% at 50% 50%)",
          }}
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#060B08] text-white select-none"
        >
          {/* Optional Full-Bleed Custom MP4 Override (public/videos/intro.mp4) */}
          <video
            autoPlay
            muted
            playsInline
            onCanPlay={() => setHasCustomVideo(true)}
            onEnded={() => setShowIntro(false)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              hasCustomVideo ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/intro.mp4" type="video/mp4" />
          </video>

          {!hasCustomVideo && (
            <>
              {/* District-Style Stage Spotlight Cones & Urban Ambient Glow */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, rotate: -18 }}
                animate={{ opacity: 0.9, rotate: [-14, 10, -6] }}
                transition={{ duration: 7.0, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-1/3 left-1/2 h-[140vh] w-[62vw] -translate-x-1/2 blur-3xl"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 0%, transparent 140deg, rgba(27,94,56,0.52) 172deg, rgba(212,146,42,0.22) 188deg, transparent 220deg)",
                }}
              />

              {/* Subtle Architectural Matrix Grid Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "64px 64px",
                  maskImage:
                    "radial-gradient(circle at center, black 25%, transparent 78%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at center, black 25%, transparent 78%)",
                }}
              />

              {/* Expanding Radial Pulse Rings Behind Focal Emblem */}
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.65, 1.35], opacity: [0.55, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#4ade80]/30 sm:h-[360px] sm:w-[360px]"
              />
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: [0.5, 1.55], opacity: [0.35, 0] }}
                transition={{
                  duration: 3.4,
                  delay: 1.1,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#D4922A]/25 sm:h-[360px] sm:w-[360px]"
              />

              {/* Top & Bottom Cinema Telemetry Rails */}
              <div className="pointer-events-none absolute inset-x-6 top-6 z-20 flex items-center justify-between sm:inset-x-10 sm:top-8">
                <div className="flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-[11px]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80]" />
                  <span>INNOVATE X DIGITAL</span>
                </div>
              </div>

              {/* Skip Intro Pill */}
              <button
                type="button"
                onClick={() => setShowIntro(false)}
                className="absolute right-6 top-5 z-30 rounded-full border border-white/20 bg-white/[0.07] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md transition-all hover:border-[#D4922A] hover:bg-[#D4922A] hover:text-white sm:right-10 sm:top-7 sm:text-[11px]"
              >
                Skip Intro &rarr;
              </button>

              {/* CENTRAL DISTRICT-STYLE STAGE CHOREOGRAPHY */}
              <div className="relative z-10 flex w-full max-w-[780px] flex-col items-center px-6 text-center">
                {/* Beat 0: Logo Mark Emblem Snap + Orbit */}
                {beat === 0 && (
                  <motion.div
                    key="beat-0"
                    initial={{ scale: 0.55, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE_DISTRICT }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-white/15 bg-white/[0.06] shadow-[0_0_60px_rgba(27,94,56,0.55)] backdrop-blur-md sm:h-32 sm:w-32">
                      {/* Animated Corner Brackets */}
                      <span className="absolute -left-2 -top-2 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-[#4ade80]" />
                      <span className="absolute -right-2 -top-2 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-[#D4922A]" />
                      <span className="absolute -bottom-2 -left-2 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-[#D4922A]" />
                      <span className="absolute -bottom-2 -right-2 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-[#4ade80]" />

                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/logo-mark.png"
                        alt="Innovate X Digital"
                        width={68}
                        height={68}
                        className="h-16 w-16 object-contain drop-shadow-[0_10px_28px_rgba(74,222,128,0.45)] sm:h-[72px] sm:w-[72px]"
                      />
                    </div>
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.42, duration: 0.7 }}
                      className="mt-6 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.26em] text-[#4ade80]"
                    >
                      Every Brand Has A Story
                    </motion.p>
                  </motion.div>
                )}

                {/* Beat 1: District-Style Kinetic Word Flip & Pillar Stack */}
                {beat === 1 && (
                  <motion.div
                    key="beat-1"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.65, ease: EASE_DISTRICT }}
                    className="flex flex-col items-center"
                  >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                      <span>We Build Brands</span>
                    </div>

                    {/* High-Impact Stacked Kinetic Category Flip */}
                    <div className="relative flex h-[92px] items-center justify-center overflow-hidden sm:h-[116px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={KINETIC_PILLARS[activePillar].label}
                          initial={{ y: "85%", opacity: 0, scale: 0.92 }}
                          animate={{ y: "0%", opacity: 1, scale: 1 }}
                          exit={{ y: "-85%", opacity: 0, scale: 1.06 }}
                          transition={{
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="font-[family-name:var(--font-serif)] text-[clamp(2.8rem,8.5vw,5.4rem)] font-bold italic leading-none tracking-[-0.02em]"
                          style={{
                            color: KINETIC_PILLARS[activePillar].accent,
                            textShadow: "0 14px 40px rgba(0,0,0,0.5)",
                          }}
                        >
                          {KINETIC_PILLARS[activePillar].label}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Pillar Progress Indicator Chips (Matching District App Stepper) */}
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                      {KINETIC_PILLARS.map((item, idx) => {
                        const isActive = idx === activePillar;
                        return (
                          <span
                            key={item.label}
                            className={`rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                              isActive
                                ? "bg-white text-[#060B08] shadow-[0_0_20px_rgba(255,255,255,0.35)]"
                                : "border border-white/10 bg-white/[0.04] text-white/40"
                            }`}
                          >
                            {item.label}
                          </span>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Beat 2: Full Brand Lockup & Headline Smash Reveal */}
                {beat === 2 && (
                  <motion.div
                    key="beat-2"
                    initial={{ scale: 0.88, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: EASE_DISTRICT }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative mb-6">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-6 rounded-full bg-[#1B5E38]/40 blur-2xl"
                      />
                      <Image
                        src="/images/logo-dark.png"
                        alt="Innovate X Digital"
                        width={290}
                        height={54}
                        priority
                        className="relative h-11 w-auto object-contain sm:h-14"
                      />
                    </div>

                    <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4.8vw,3.4rem)] font-semibold leading-[1.12] text-white">
                      We Build Brands{" "}
                      <em className="italic text-[#D4922A]">That Move.</em>
                    </h2>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-white/65">
                      <span className="rounded-full border border-[#4ade80]/30 bg-[#1B5E38]/40 px-3.5 py-1 text-[#4ade80]">
                        +180 Happy Clients
                      </span>
                      <span className="rounded-full border border-[#D4922A]/35 bg-[#D4922A]/15 px-3.5 py-1 text-[#D4922A]">
                        +11 Years Experience
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Sleek Linear Neon Progress Bar */}
              <div className="pointer-events-none absolute inset-x-6 bottom-7 z-20 mx-auto max-w-[360px] sm:bottom-9">
                <div className="mb-2 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-white/45">
                  <span>Hyderabad &middot; Worldwide</span>
                  <span className="text-[#4ade80]">
                    {String(Math.round(progress)).padStart(2, "0")}%
                  </span>
                </div>
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#4ade80] to-[#D4922A] transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
