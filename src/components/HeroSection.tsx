"use client";

import { useEffect, useRef, useState } from "react";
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
    video1080: "https://assets.mixkit.co/videos/41277/41277-1080.mp4",
    video720: "https://assets.mixkit.co/videos/41277/41277-720.mp4",
    alt: "Innovate X Digital strategist analyzing marketing and YouTube growth graphics",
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
    video1080: "https://assets.mixkit.co/videos/41289/41289-1080.mp4",
    video720: "https://assets.mixkit.co/videos/41289/41289-720.mp4",
    alt: "Creator recording short-form reels and video content in studio",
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
    video1080: "https://assets.mixkit.co/videos/4908/4908-1080.mp4",
    video720: "https://assets.mixkit.co/videos/4908/4908-720.mp4",
    alt: "Digital marketer managing web campaigns and social networks on laptop",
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
    v.load();
    if (isPlaying) {
      v.play().catch(() => { });
    }
  }, [chapterIndex, isPlaying]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v) {
      if (isPlaying) {
        v.pause();
      } else {
        v.play().catch(() => { });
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
    <section id="top" className="relative overflow-hidden bg-white">
      {/* Full-Bleed 1080p HD Video Hero Stage — Exact 100% Viewport Fit */}
      <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-24 pb-10 sm:pt-28 lg:h-[100svh] lg:pb-12">
        {/* BACKGROUND LAYER: 3 Verified 1080p Full HD Digital Marketing Videos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white"
        >
          <video
            ref={videoRef}
            key={activeChapter.video1080}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src={activeChapter.video1080} type="video/mp4" />
            <source src={activeChapter.video720} type="video/mp4" />
          </video>

          {/* Clean Directional Bottom-Left White Gradient — Keeps 1080p HD Video Crystal Clear */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.04) 24%, rgba(255,255,255,0.22) 56%, rgba(255,255,255,0.93) 92%, rgba(255,255,255,0.99) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 18% 85%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 75%)",
            }}
          />
        </div>

        {/* Floating Brand HD Showreel Stamp (Upper Right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-24 z-10 hidden items-center gap-2 rounded-full border border-[#1D6F42]/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md md:inline-flex lg:right-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-mark.png"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4 object-contain"
          />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111315]">
            Innovate X Digital · Full HD 1080p
          </span>
        </div>

        {/* FOREGROUND CONTENT: Lower-Left Editorial Typography Synced to Active 1080p Scene */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10">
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
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D6F42] sm:text-[11px]">
                      {activeChapter.eyebrow}
                    </span>
                  </div>

                  <h1 className="max-w-[780px] font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#111315] sm:text-5xl lg:text-[4rem]">
                    {activeChapter.headlineStart}{" "}
                    <span className="text-[#1D6F42]">
                      {activeChapter.headlineAccent}
                    </span>
                    <span className="text-[#2DB563]">.</span>
                  </h1>

                  <p className="mt-4 max-w-[580px] text-sm font-medium leading-relaxed text-[#4B5563] sm:text-base md:text-lg">
                    {activeChapter.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <MagneticButton className="w-full sm:w-auto">
                  <Link
                    href="/contact"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D6F42] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(29,111,66,0.26)] transition-all duration-300 hover:bg-[#155733] sm:w-auto sm:text-base"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.14} className="w-full sm:w-auto">
                  <Link
                    href="/services"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#111315]/15 bg-white/95 px-7 py-3.5 text-sm font-semibold text-[#111315] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#1D6F42] hover:text-[#1D6F42] sm:w-auto sm:text-base"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="h-4 w-4 text-[#1D6F42] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                    className={`rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-md transition-all ${
                      isActive
                        ? "bg-[#1D6F42] text-white"
                        : "border border-[#111315]/14 bg-white/92 text-[#111315] hover:border-[#1D6F42] hover:bg-white"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#111315]/14 bg-white/92 text-[#111315] shadow-sm backdrop-blur-md transition-all hover:bg-[#1D6F42] hover:text-white"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#111315]/14 bg-white/92 text-[#111315] shadow-sm backdrop-blur-md transition-all hover:bg-[#1D6F42] hover:text-white"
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
        <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-[#111315]/10">
          <motion.div
            key={`${activeChapter.id}-${isPlaying}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isPlaying ? 1 : 0 }}
            transition={{
              duration: CHAPTER_DURATION_MS / 1000,
              ease: "linear",
            }}
            className="h-full origin-left bg-[#1D6F42]"
          />
        </div>
      </div>

      {/* Kinetic Service Ribbon (Pauses on Hover) */}
      <div className="group relative overflow-hidden border-y border-[#111315]/[0.07] bg-[#F4FAF6] py-5">
        <div className="[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={`${item.label}-${idx}`}
                  href="/services"
                  className="group/pill inline-flex items-center gap-3 rounded-xl border border-[#111315]/[0.08] bg-white py-2.5 pl-3 pr-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D6F42] hover:bg-[#1D6F42]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF7EF] text-[#1D6F42] transition-colors duration-300 group-hover/pill:bg-white/20 group-hover/pill:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[#111315] transition-colors duration-300 group-hover/pill:text-white">
                    {item.label}
                  </span>
                  <span className="rounded-md bg-[#F4FAF6] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D6F42] transition-colors duration-300 group-hover/pill:bg-white/20 group-hover/pill:text-white">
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
