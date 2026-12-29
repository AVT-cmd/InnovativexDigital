"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useStrategyCall } from "@/components/StrategyCallContext";

const HERO_VIDEOS = [
  {
    id: "01",
    label: "Strategy",
    video1080: "https://assets.mixkit.co/videos/41277/41277-1080.mp4",
    video720: "https://assets.mixkit.co/videos/41277/41277-720.mp4",
  },
  {
    id: "02",
    label: "Content",
    video1080: "https://assets.mixkit.co/videos/41289/41289-1080.mp4",
    video720: "https://assets.mixkit.co/videos/41289/41289-720.mp4",
  },
  {
    id: "03",
    label: "Web & Growth",
    video1080: "https://assets.mixkit.co/videos/4908/4908-1080.mp4",
    video720: "https://assets.mixkit.co/videos/4908/4908-720.mp4",
  },
] as const;

const ROTATING_LINES = [
  "That Move",
  "Meet Strategy",
  "Drive Growth",
  "Lead Industries",
] as const;

const MARQUEE_TAGS = [
  "Digital Growth",
  "Personal Branding",
  "SEO & Local SEO",
  "Creative Studio",
  "Performance Marketing",
  "Website & E-Commerce Dev",
  "AI Chatbots & WhatsApp API",
  "Commercial Video Production",
  "PR & Thought Leadership",
] as const;

const STATS_ITEMS = [
  { target: 180, suffix: "+", label: "Happy Clients" },
  { target: 11, suffix: "+", label: "Years Experience" },
  { target: 15, suffix: "", label: "Industries Served" },
  { target: 100, suffix: "%", label: "ROI-Focused Growth" },
] as const;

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

  const [videoIndex, setVideoIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [statsVisible, setStatsVisible] = useState(false);

  const activeVideo = HERO_VIDEOS[videoIndex];

  useEffect(() => {
    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_LINES.length);
    }, 2600);
    return () => window.clearInterval(wordTimer);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const videoTimer = window.setInterval(() => {
      setVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 9000);
    return () => window.clearInterval(videoTimer);
  }, [isPlaying]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    if (isPlaying) {
      v.play().catch(() => {});
    }
  }, [videoIndex, isPlaying]);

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
    if (v) {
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
        <video
          ref={videoRef}
          key={activeVideo.video1080}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        >
          <source src={activeVideo.video1080} type="video/mp4" />
          <source src={activeVideo.video720} type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(135deg, rgba(5,18,10,0.84) 0%, rgba(10,30,18,0.74) 50%, rgba(5,18,10,0.80) 100%)",
          }}
        />

        <div className="relative z-[2] w-full max-w-[980px] px-6 pb-28 pt-36 sm:px-10 md:px-20 md:pb-36 md:pt-40">
          <div className="mb-10 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.07] px-[18px] py-[7px] font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/75 backdrop-blur-sm">
            <span className="animate-livepulse h-[7px] w-[7px] rounded-full bg-[#4ade80]" />
            <span>
              Hyderabad&apos;s Digital Marketing &amp; Personal Branding Agency
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3.1rem,6.5vw,6rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-white">
            <span className="block">We Build Brands</span>
            <span className="relative block h-[1.22em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_LINES[wordIndex]}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-105%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="block whitespace-nowrap italic text-[#D4922A]"
                >
                  {ROTATING_LINES[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mt-4 block font-[family-name:var(--font-sans)] text-[clamp(0.98rem,1.75vw,1.22rem)] font-normal tracking-[0.01em] text-white/65">
              Strategy &times; Creativity &times; Technology &times; Performance
              &mdash; helping businesses, founders, doctors, and creators scale.
            </span>
          </h1>

          <div className="mt-11 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => openBooking("General Strategy Call")}
              className="inline-flex items-center gap-2.5 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3.5 text-[0.9rem] font-semibold tracking-[0.01em] text-white shadow-[0_4px_14px_rgba(212,146,42,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b87a22] hover:bg-[#b87a22] hover:shadow-[0_8px_28px_rgba(212,146,42,0.35)]"
            >
              <span>Book a Free Strategy Call &rarr;</span>
            </button>
            <Link
              href="#our-clients"
              className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-white/[0.08] px-6 py-3.5 text-[0.9rem] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.16]"
            >
              <span>Explore Our Clients</span>
            </Link>
          </div>
        </div>

        {/* Bottom-Left Animated Scroll Cue */}
        <div
          aria-hidden="true"
          className="animate-scrollbounce absolute bottom-9 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.14em] text-white/35 md:left-20 md:translate-x-0"
        >
          <div className="h-8 w-px bg-gradient-to-b from-transparent to-white/35" />
          <span>Scroll</span>
        </div>

        {/* Subtle Video Controls (Bottom Right) */}
        <div className="absolute bottom-14 right-6 z-[4] hidden items-center gap-1.5 sm:flex md:right-10">
          {HERO_VIDEOS.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setVideoIndex(idx)}
              className={`rounded-full px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider transition-all ${
                idx === videoIndex
                  ? "bg-white/25 text-white"
                  : "bg-white/10 text-white/55 hover:bg-white/20 hover:text-white"
              }`}
            >
              {vid.id} · {vid.label}
            </button>
          ))}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white/80 backdrop-blur-sm transition hover:bg-white/25"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white/80 backdrop-blur-sm transition hover:bg-white/25"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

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
