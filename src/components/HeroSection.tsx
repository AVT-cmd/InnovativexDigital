"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Magnet,
  Palette,
  Pause,
  Play,
  Search,
  Share2,
  TrendingUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;
const CHAPTER_DURATION_MS = 8500;

const SHOWREEL_CHAPTERS = [
  {
    id: "01",
    tab: "SEO & Strategy",
    eyebrow: "Innovate X Digital · 01 Search & Strategy",
    headlineStart: "Rank where your customers",
    headlineAccent: "are searching",
    description:
      "Technical SEO, local search authority, and audience strategy built to turn everyday search intent into compounding inbound growth.",
    poster: "/images/reel-strategy.jpg",
    video1080: "https://assets.mixkit.co/videos/42933/42933-1080.mp4",
    video720: "https://assets.mixkit.co/videos/42933/42933-720.mp4",
    alt: "Innovate X Digital strategists reviewing SEO growth charts and brand moodboards",
  },
  {
    id: "02",
    tab: "Content & Reels",
    eyebrow: "Innovate X Digital · 02 Content & Creative",
    headlineStart: "Stories and reels that",
    headlineAccent: "stop the scroll",
    description:
      "Commercial product shoots, short-form video production, and cohesive brand identity crafted to build instant recall across social platforms.",
    poster: "/images/reel-content.jpg",
    video1080: "https://assets.mixkit.co/videos/4611/4611-1080.mp4",
    video720: "https://assets.mixkit.co/videos/4611/4611-720.mp4",
    alt: "Creative production team filming a brand commercial reel in a sunlit studio",
  },
  {
    id: "03",
    tab: "Performance & Web",
    eyebrow: "Innovate X Digital · 03 Performance & Web",
    headlineStart: "Websites and ads built",
    headlineAccent: "to convert",
    description:
      "High-speed modern websites, Google & YouTube Ads, and conversion-focused landing funnels engineered for measurable ROI.",
    poster: "/images/reel-performance.jpg",
    video1080: "https://assets.mixkit.co/videos/42926/42926-1080.mp4",
    video720: "https://assets.mixkit.co/videos/42926/42926-720.mp4",
    alt: "Digital marketing workspace displaying conversion analytics and brand website design",
  },
] as const;

const MARQUEE_ITEMS = [
  { label: "Search Engine Optimization", tag: "SEO", icon: Search },
  { label: "Performance Marketing & Google Ads", tag: "PPC", icon: TrendingUp },
  { label: "Website Design & Development", tag: "Web", icon: Globe },
  { label: "Social Media Marketing", tag: "Social", icon: Share2 },
  { label: "Branding & Creative", tag: "Brand", icon: Palette },
  { label: "Content & Lead Generation", tag: "Leads", icon: Magnet },
] as const;

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const activeChapter = SHOWREEL_CHAPTERS[chapterIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % SHOWREEL_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    setVideoReady(false);
    v.load();
    if (isPlaying) {
      v.play().catch(() => {});
    }
  }, [chapterIndex, isPlaying]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v) {
      if (isPlaying) {
        v.pause();
      } else {
        v.play().catch(() => {});
      }
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) {
      v.muted = !isMuted;
    }
    setIsMuted((prev) => !prev);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-[#FCFBF8]">
      {/* Full-Bleed 1080p HD Video Hero Stage — Exact 100% Viewport Fit */}
      <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-24 pb-10 sm:pt-28 lg:h-[100svh] lg:pb-12">
        {/* BACKGROUND LAYER: Real 1080p Full HD Streaming MP4 Video + Instant Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {/* Instant HD Poster Image Underneath While 1080p Stream Initializes */}
          <Image
            src={activeChapter.poster}
            alt={activeChapter.alt}
            fill
            priority
            quality={100}
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Verified 1080p Full HD MP4 Video Stream (Local public/videos/hero-reel.mp4 takes priority if added) */}
          <video
            ref={videoRef}
            key={activeChapter.video1080}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster={activeChapter.poster}
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/videos/hero-reel.mp4" type="video/mp4" />
            <source src={activeChapter.video1080} type="video/mp4" />
            <source src={activeChapter.video720} type="video/mp4" />
          </video>

          {/* Clean Directional Bottom-Left Alabaster Gradient — Keeps 1080p HD Video Crystal Clear */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(252,251,248,0.45) 0%, rgba(252,251,248,0.02) 22%, rgba(252,251,248,0.16) 56%, rgba(252,251,248,0.92) 92%, rgba(252,251,248,0.98) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 18% 85%, rgba(252,251,248,0.86) 0%, rgba(252,251,248,0) 75%)",
            }}
          />
        </div>

        {/* Floating Brand HD Showreel Stamp (Upper Right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-24 z-10 hidden items-center gap-2 rounded-full border border-white/60 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md md:inline-flex lg:right-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-mark.png"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4 object-contain"
          />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#14171A]">
            Innovate X Digital · Full HD 1080p
          </span>
        </div>

        {/* FOREGROUND CONTENT: Lower-Left Editorial Typography Synced to Active 1080p Scene */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left 8 Columns */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2DB563]/35 bg-white/90 px-3.5 py-1 shadow-sm backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-[#2DB563]" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#146C3A] sm:text-[11px]">
                      {activeChapter.eyebrow}
                    </span>
                  </div>

                  <h1 className="max-w-[780px] font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-[#14171A] sm:text-5xl lg:text-[4rem]">
                    {activeChapter.headlineStart}{" "}
                    <span className="italic text-[#146C3A]">
                      {activeChapter.headlineAccent}
                    </span>
                    <span className="text-[#2DB563]">.</span>
                  </h1>

                  <p className="mt-4 max-w-[580px] text-sm font-medium leading-relaxed text-[#2C3136] sm:text-base md:text-lg">
                    {activeChapter.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <MagneticButton className="w-full sm:w-auto">
                  <Link
                    href="/#contact"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#146C3A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(20,108,58,0.28)] transition-all duration-300 hover:bg-[#2DB563] sm:w-auto sm:text-base"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.14} className="w-full sm:w-auto">
                  <Link
                    href="/#services"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#14171A]/18 bg-white/92 px-7 py-3.5 text-sm font-semibold text-[#14171A] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#146C3A] hover:bg-white sm:w-auto sm:text-base"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="h-4 w-4 text-[#146C3A] transition-transform group-hover:translate-x-1" />
                  </Link>
                </MagneticButton>
              </div>
            </div>

            {/* Right 4 Columns: Interactive 1080p Chapter Switcher & Media Controls */}
            <div className="flex flex-wrap items-center justify-start gap-2 lg:col-span-4 lg:justify-end">
              {SHOWREEL_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === chapterIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setChapterIndex(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-md transition-all ${
                      isActive
                        ? "bg-[#146C3A] text-white"
                        : "border border-[#14171A]/14 bg-white/90 text-[#14171A] hover:border-[#146C3A] hover:bg-white"
                    }`}
                  >
                    {chapter.id} · {chapter.tab}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={togglePlay}
                aria-label={
                  isPlaying ? "Pause background video" : "Play background video"
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14171A]/14 bg-white/92 text-[#14171A] shadow-sm backdrop-blur-md transition-all hover:bg-[#146C3A] hover:text-white"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={
                  isMuted ? "Unmute background video" : "Mute background video"
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14171A]/14 bg-white/92 text-[#14171A] shadow-sm backdrop-blur-md transition-all hover:bg-[#146C3A] hover:text-white"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Live Emerald Chapter Progress Rail */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-[#14171A]/12">
          <motion.div
            key={`${activeChapter.id}-${isPlaying}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isPlaying ? 1 : 0 }}
            transition={{
              duration: CHAPTER_DURATION_MS / 1000,
              ease: "linear",
            }}
            className="h-full origin-left bg-[#2DB563]"
          />
        </div>
      </div>

      {/* Attractive Interactive Kinetic Service Ribbon (Pauses on Hover) */}
      <div className="group relative overflow-hidden border-y border-[#2DB563]/20 bg-gradient-to-r from-[#F4FAF6] via-white to-[#F4FAF6] py-5">
        <div className="[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={`${item.label}-${idx}`}
                  href="/#services"
                  className="group/pill inline-flex items-center gap-3 rounded-full border border-[#14171A]/[0.09] bg-white py-2 pl-2.5 pr-4 shadow-[0_4px_16px_rgba(20,23,26,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2DB563] hover:bg-[#146C3A] hover:shadow-[0_10px_24px_rgba(20,108,58,0.22)]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF7EF] text-[#146C3A] transition-colors duration-300 group-hover/pill:bg-white/20 group-hover/pill:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[#14171A] transition-colors duration-300 group-hover/pill:text-white">
                    {item.label}
                  </span>
                  <span className="rounded-full bg-[#F4F3EE] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#146C3A] transition-colors duration-300 group-hover/pill:bg-[#2DB563] group-hover/pill:text-white">
                    {item.tag}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
