"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const INTRO_STORAGE_KEY = "ixd_intro_seen_v1";
const INTRO_DURATION_MS = 3200;
const EASE_DISTRICT = [0.16, 1, 0.3, 1] as const;

const KINETIC_PILLARS = [
  { label: "GROWTH", accent: "#4ade80" },
  { label: "AUTHORITY", accent: "#D4922A" },
  { label: "CRAFT", accent: "#4ade80" },
  { label: "SYSTEMS", accent: "#D4922A" },
] as const;

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Once-per-visitor Opening Splash Animation.
 * - Initial state is `false` so SSR HTML, LCP, crawlers, and subpages are never blocked.
 * - Runs only on `/` for first-time desktop visitors with motion & fast networks enabled.
 * - Stores completion in localStorage so reloads and return visits open immediately.
 */
export function IntroSplash() {
  const pathname = usePathname();
  const [showIntro, setShowIntro] = useState(false);
  const [beat, setBeat] = useState<0 | 1 | 2>(0);
  const [activePillar, setActivePillar] = useState(0);
  const [progress, setProgress] = useState(0);
  const checkedRef = useRef(false);

  const dismissIntro = () => {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage quota/privacy mode errors
    }
    setShowIntro(false);
  };

  useEffect(() => {
    if (checkedRef.current) return;
    checkedRef.current = true;

    if (pathname !== "/") return;

    try {
      if (window.localStorage.getItem(INTRO_STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // If storage is unavailable, avoid trapping the visitor on repeat loads
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileViewport = window.innerWidth < 768;
    const nav = navigator as Navigator & { connection?: NetworkInfoLike };
    const conn = nav.connection;
    const isSlowConnection =
      Boolean(conn?.saveData) ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g";

    if (reducedMotion || isMobileViewport || isSlowConnection) {
      try {
        window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {}
      return;
    }

    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {}
    setShowIntro(true);
  }, [pathname]);

  useEffect(() => {
    if (!showIntro) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / INTRO_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed < 900) {
        setBeat(0);
      } else if (elapsed < 2200) {
        setBeat(1);
        const rel = elapsed - 900;
        const idx = Math.min(
          KINETIC_PILLARS.length - 1,
          Math.floor(rel / (1300 / KINETIC_PILLARS.length))
        );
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
      if (e.key === "Escape") dismissIntro();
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
          aria-label="Innovative X Digital Opening Animation"
          onClick={dismissIntro}
          initial={{ opacity: 1, clipPath: "circle(150% at 50% 50%)" }}
          exit={{
            opacity: 0,
            scale: 1.04,
            clipPath: "circle(0% at 50% 50%)",
          }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex h-[100dvh] w-screen cursor-pointer select-none items-center justify-center overflow-hidden bg-[#060B08] text-white"
        >
          {/* Ambient Spotlight Cone */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, rotate: -14 }}
            animate={{ opacity: 0.85, rotate: [-12, 8, -4] }}
            transition={{ duration: 3.1, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-1/3 left-1/2 h-[140vh] w-[62vw] -translate-x-1/2 blur-3xl"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 0%, transparent 140deg, rgba(27,94,56,0.52) 172deg, rgba(212,146,42,0.22) 188deg, transparent 220deg)",
            }}
          />

          {/* Subtle Architectural Grid */}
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

          {/* Top Left Identity */}
          <div className="pointer-events-none absolute left-6 top-6 z-20 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65 sm:left-10 sm:top-8 sm:text-[11px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4ade80]" />
            <span>INNOVATIVE X DIGITAL</span>
          </div>

          {/* High-Visibility Skip Intro Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismissIntro();
            }}
            className="absolute right-6 top-5 z-30 rounded-full border border-white/30 bg-white/15 px-5 py-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all hover:border-[#D4922A] hover:bg-[#D4922A] sm:right-10 sm:top-7"
          >
            Skip Intro &rarr;
          </button>

          {/* Central Stage Choreography */}
          <div className="pointer-events-none relative z-10 flex w-full max-w-[780px] flex-col items-center px-6 text-center">
            {beat === 0 && (
              <motion.div
                key="beat-0"
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_DISTRICT }}
                className="flex flex-col items-center"
              >
                <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-white/15 bg-white/[0.06] shadow-[0_0_60px_rgba(27,94,56,0.55)] backdrop-blur-md">
                  <span className="absolute -left-2 -top-2 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-[#4ade80]" />
                  <span className="absolute -right-2 -top-2 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-[#D4922A]" />
                  <span className="absolute -bottom-2 -left-2 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-[#D4922A]" />
                  <span className="absolute -bottom-2 -right-2 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-[#4ade80]" />
                  <Image
                    src="/images/logo-mark.png"
                    alt="Innovative X Digital"
                    width={68}
                    height={68}
                    className="h-16 w-16 object-contain drop-shadow-[0_10px_28px_rgba(74,222,128,0.45)]"
                  />
                </div>
                <p className="mt-5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.22em] text-[#4ade80]">
                  Hyderabad Studio
                </p>
              </motion.div>
            )}

            {beat === 1 && (
              <motion.div
                key="beat-1"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35, ease: EASE_DISTRICT }}
                className="flex flex-col items-center"
              >
                <div className="relative flex h-[96px] items-center justify-center overflow-hidden sm:h-[112px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={KINETIC_PILLARS[activePillar].label}
                      initial={{ y: "85%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-85%", opacity: 0 }}
                      transition={{
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-[family-name:var(--font-serif)] text-[clamp(3rem,8vw,5.2rem)] font-bold italic leading-none tracking-[-0.02em]"
                      style={{
                        color: KINETIC_PILLARS[activePillar].accent,
                        textShadow: "0 14px 40px rgba(0,0,0,0.5)",
                      }}
                    >
                      {KINETIC_PILLARS[activePillar].label}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {KINETIC_PILLARS.map((item, idx) => (
                    <span
                      key={item.label}
                      className={`rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-150 ${
                        idx === activePillar
                          ? "bg-white text-[#060B08]"
                          : "border border-white/10 bg-white/[0.04] text-white/45"
                      }`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {beat === 2 && (
              <motion.div
                key="beat-2"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE_DISTRICT }}
                className="flex flex-col items-center"
              >
                <Image
                  src="/images/logo-dark.png"
                  alt="Innovative X Digital"
                  width={290}
                  height={54}
                  className="mb-5 h-11 w-auto object-contain sm:h-14"
                />
                <div className="flex flex-wrap items-center justify-center gap-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-white/75">
                  <span className="rounded-full border border-[#4ade80]/30 bg-[#1B5E38]/40 px-3.5 py-1 text-[#4ade80]">
                    180+ Clients
                  </span>
                  <span className="rounded-full border border-[#D4922A]/35 bg-[#D4922A]/15 px-3.5 py-1 text-[#D4922A]">
                    11+ Years
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom Progress Bar */}
          <div className="pointer-events-none absolute inset-x-6 bottom-7 z-20 mx-auto max-w-[360px] sm:bottom-9">
            <div className="mb-2 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-white/50">
              <span>Click anywhere or press Esc to skip</span>
              <span className="tabular-nums text-[#4ade80]">
                {String(Math.round(progress)).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4ade80] to-[#D4922A]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
