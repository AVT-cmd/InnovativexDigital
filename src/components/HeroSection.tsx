"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useStrategyCall } from "@/components/StrategyCallContext";
import { HERO_MEDIA_CONFIG, HERO_STUDIO_SCENES } from "@/lib/hero-media";

const ROTATING_LINES = [
  "Built to Convert",
  "Shaped for Authority",
  "Engineered for Scale",
  "Designed to Last",
] as const;

const MARQUEE_TAGS = [
  "Digital Growth",
  "Personal Branding",
  "SEO & Local Search",
  "Creative Studio",
  "Performance Marketing",
  "Websites & E-Commerce",
  "AI Chatbots & WhatsApp API",
  "Commercial Production",
  "PR & Thought Leadership",
] as const;

const STATS_ITEMS = [
  { target: 180, suffix: "+", label: "Happy Clients" },
  { target: 11, suffix: "+", label: "Years Experience" },
  { target: 15, suffix: "", label: "Industries Served" },
  { target: 4, suffix: "", label: "Core Service Pillars" },
] as const;

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

function AnimatedStat({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [start, target]);

  return (
    <span className="block font-[family-name:var(--font-serif)] text-[clamp(2.2rem,3.5vw,3rem)] font-bold leading-none text-white">
      {val}
      <span className="text-[#D4922A]">{suffix}</span>
    </span>
  );
}

export function HeroSection() {
  const { openBooking } = useStrategyCall();
  const videoRef = useRef<HTMLVideoElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [statsVisible, setStatsVisible] = useState(false);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  const activeScene = HERO_STUDIO_SCENES[sceneIndex];

  useEffect(() => {
    const evaluateConnectionAndViewport = () => {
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

      setUseStaticFallback(
        reducedMotion || isMobileViewport || isSlowConnection
      );
    };

    evaluateConnectionAndViewport();
    window.addEventListener("resize", evaluateConnectionAndViewport);
    return () =>
      window.removeEventListener("resize", evaluateConnectionAndViewport);
  }, []);

  useEffect(() => {
    if (useStaticFallback) return;
    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_LINES.length);
    }, 2800);
    return () => window.clearInterval(wordTimer);
  }, [useStaticFallback]);

  useEffect(() => {
    if (!isPlaying || useStaticFallback || HERO_MEDIA_CONFIG.hasStudioVideo) {
      return;
    }
    const sceneTimer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_STUDIO_SCENES.length);
    }, 6200);
    return () => window.clearInterval(sceneTimer);
  }, [isPlaying, useStaticFallback]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !HERO_MEDIA_CONFIG.hasStudioVideo || useStaticFallback) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isPlaying, useStaticFallback]);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v && HERO_MEDIA_CONFIG.hasStudioVideo) {
      if (isPlaying) v.pause();
      else v.play().catch(() => {});
    }
    setIsPlaying((p) => !p);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) v.muted = !isMuted;
    setIsMuted((m) => !m);
  };

  return (
    <>
      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#05120a]"
      >
        {/* Layer 0: Always-Ready Local Fallback Poster for Instant Paint & Mobile/Slow Connections */}
        <Image
          src={HERO_MEDIA_CONFIG.posterSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="z-0 object-cover object-center"
        />

        {/* Layer 1: Optional Drop-In Local Studio Video (activates when hasStudioVideo is true) */}
        {HERO_MEDIA_CONFIG.hasStudioVideo && !useStaticFallback && (
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            poster={HERO_MEDIA_CONFIG.posterSrc}
            aria-hidden="true"
            className="absolute inset-0 z-[1] h-full w-full object-cover object-center"
          >
            <source src={HERO_MEDIA_CONFIG.webmSrc} type="video/webm" />
            <source src={HERO_MEDIA_CONFIG.mp4Src} type="video/mp4" />
          </video>
        )}

        {/* Layer 2: Lightweight Branded Ambient Motion Backdrop (temporary studio showcase) */}
        {!HERO_MEDIA_CONFIG.hasStudioVideo && !useStaticFallback && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
          >
            <motion.div
              animate={
                isPlaying
                  ? {
                      x: ["-4%", "5%", "-4%"],
                      y: ["-3%", "4%", "-3%"],
                      opacity: [0.35, 0.55, 0.35],
                    }
                  : { opacity: 0.35 }
              }
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-24 -top-24 h-[620px] w-[620px] rounded-full bg-[#1B5E38]/45 blur-[110px]"
            />
            <motion.div
              animate={
                isPlaying
                  ? {
                      x: ["4%", "-5%", "4%"],
                      y: ["3%", "-4%", "3%"],
                      opacity: [0.22, 0.36, 0.22],
                    }
                  : { opacity: 0.22 }
              }
              transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[-120px] right-[14%] h-[420px] w-[420px] rounded-full bg-[#D4922A]/25 blur-[100px]"
            />
            <div
              className="absolute inset-0 opacity-[0.09]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "72px 72px",
                maskImage:
                  "radial-gradient(circle at 72% 45%, black 20%, transparent 74%)",
                WebkitMaskImage:
                  "radial-gradient(circle at 72% 45%, black 20%, transparent 74%)",
              }}
            />

            {/* Right-Side Studio Showcase Frame Cycling Verified Client Deliverables */}
            <div className="absolute right-10 top-1/2 hidden w-[360px] -translate-y-1/2 xl:right-16 xl:w-[410px] lg:block">
              <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-[#0a2013]/70 p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between px-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-white/55">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                    <span>Studio Reel &middot; {activeScene.id}</span>
                  </span>
                  <span className="text-[#D4922A]">{activeScene.label}</span>
                </div>

                <div
                  className={`relative aspect-[16/11] w-full overflow-hidden rounded-[14px] ${activeScene.surfaceClass}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScene.id}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 0.92, scale: isPlaying ? 1.0 : 1.02 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeScene.image}
                        alt={activeScene.imageAlt}
                        fill
                        sizes="410px"
                        className={
                          activeScene.imageFit === "contain"
                            ? "object-contain p-4"
                            : "object-cover object-center"
                        }
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05120a]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="font-[family-name:var(--font-serif)] text-lg font-semibold leading-tight text-white">
                      {activeScene.projectTitle}
                    </div>
                    <div className="mt-0.5 text-[0.74rem] text-white/70">
                      {activeScene.caption}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Layer 3: High-Contrast Readability Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2]"
          style={{
            background:
              "linear-gradient(115deg, rgba(5,18,10,0.92) 0%, rgba(10,30,18,0.80) 54%, rgba(5,18,10,0.68) 100%)",
          }}
        />

        {/* Hero Foreground Copy */}
        <div className="relative z-[3] w-full max-w-[1180px] px-6 pb-28 pt-36 sm:px-10 md:px-14 md:pb-36 md:pt-40 lg:pr-[440px] xl:pr-[480px]">
          <div className="mb-9 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.07] px-[18px] py-[7px] font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
            <span className="animate-livepulse h-[7px] w-[7px] rounded-full bg-[#4ade80]" />
            <span>
              Hyderabad &middot; Full-Service Digital &amp; Personal Branding
              Studio
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3rem,6.2vw,5.6rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-white">
            <span className="block">Digital Strategy &amp; Craft</span>
            <span className="relative block h-[1.22em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_LINES[wordIndex]}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-105%", opacity: 0 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="block whitespace-nowrap italic text-[#D4922A]"
                >
                  {ROTATING_LINES[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mt-5 block max-w-[640px] font-[family-name:var(--font-sans)] text-[clamp(0.98rem,1.65vw,1.18rem)] font-normal leading-[1.68] tracking-[0.005em] text-white/75">
              We partner with businesses, founders, doctors, and creators across
              Hyderabad and India to unify search growth, personal branding,
              studio production, and web technology.
            </span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openBooking("General Strategy Call")}
              className="inline-flex items-center gap-2.5 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3.5 text-[0.9rem] font-semibold tracking-[0.01em] text-white shadow-[0_4px_14px_rgba(212,146,42,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b87a22] hover:bg-[#b87a22] hover:shadow-[0_8px_28px_rgba(212,146,42,0.35)]"
            >
              <span>Book a Free Strategy Call &rarr;</span>
            </button>
            <Link
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-white/[0.08] px-6 py-3.5 text-[0.9rem] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.16]"
            >
              <span>Explore Case Studies</span>
            </Link>
          </div>
        </div>

        {/* Bottom-Left Animated Scroll Cue */}
        <div
          aria-hidden="true"
          className="animate-scrollbounce absolute bottom-9 left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-2 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.14em] text-white/40 md:left-14 md:translate-x-0"
        >
          <div className="h-8 w-px bg-gradient-to-b from-transparent to-white/40" />
          <span>Scroll</span>
        </div>

        {/* Subtle Scene Controls (Bottom Right) */}
        {!useStaticFallback && (
          <div className="absolute bottom-14 right-6 z-[4] hidden items-center gap-1.5 sm:flex md:right-10">
            {!HERO_MEDIA_CONFIG.hasStudioVideo &&
              HERO_STUDIO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  aria-label={`Show studio scene ${scene.id}: ${scene.label}`}
                  className={`rounded-full px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider transition-all ${
                    idx === sceneIndex
                      ? "bg-white/25 text-white"
                      : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {scene.id}
                </button>
              ))}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                isPlaying ? "Pause hero showcase" : "Play hero showcase"
              }
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white/85 backdrop-blur-sm transition hover:bg-white/25"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>
            {HERO_MEDIA_CONFIG.hasStudioVideo && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white/85 backdrop-blur-sm transition hover:bg-white/25"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        )}

        {/* Curved SVG Bottom Wave Flowing Into Green Marquee Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px inset-x-0 z-[3] overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            preserveAspectRatio="none"
            className="h-12 w-full md:h-14"
          >
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,56 L0,56 Z"
              fill="#1B5E38"
            />
          </svg>
        </div>
      </section>

      {/* ── GREEN MARQUEE BAR ── */}
      <div className="overflow-hidden bg-[#1B5E38] py-[13px]">
        <div className="animate-marquee flex w-max gap-[52px] whitespace-nowrap">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
            <span
              key={`${tag}-${idx}`}
              className="inline-flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-[0.82rem] font-medium tracking-[0.04em] text-white/85"
            >
              <span>{tag}</span>
              <span className="text-[0.9rem] text-[#D4922A]">&#x2736;</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── CHARCOAL STATS BAR ── */}
      <div ref={statsRef} className="bg-[#111111]">
        <div className="mx-auto max-w-[1180px] px-7">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {STATS_ITEMS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`border-white/[0.07] px-5 py-10 text-center ${
                  idx % 2 === 0 ? "border-r" : "lg:border-r"
                } ${idx < 2 ? "border-b lg:border-b-0" : ""} ${
                  idx === STATS_ITEMS.length - 1 ? "lg:border-r-0" : ""
                }`}
              >
                <AnimatedStat
                  target={stat.target}
                  suffix={stat.suffix}
                  start={statsVisible}
                />
                <div className="mt-2 font-[family-name:var(--font-mono)] text-[0.78rem] uppercase tracking-[0.06em] text-white/45">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
