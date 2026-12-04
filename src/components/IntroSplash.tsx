"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Palette, Search, TrendingUp } from "lucide-react";

const INTRO_DURATION_MS = 6400;
const EASE_WARP = [0.22, 1, 0.36, 1] as const;

interface Star3D {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: string;
}

const FLOATING_HUD_CARDS = [
  {
    icon: Search,
    code: "01",
    title: "SEO & Search",
    sub: "Organic visibility",
    pos: "left-6 top-24 lg:left-12 lg:top-28",
    delay: 0.25,
  },
  {
    icon: Palette,
    code: "02",
    title: "Brand & Reels",
    sub: "Creative storytelling",
    pos: "right-6 top-24 lg:right-12 lg:top-28",
    delay: 0.45,
  },
  {
    icon: Globe,
    code: "03",
    title: "Next.js Web",
    sub: "Conversion flagships",
    pos: "left-6 bottom-24 lg:left-12 lg:bottom-28",
    delay: 0.65,
  },
  {
    icon: TrendingUp,
    code: "04",
    title: "Performance Ads",
    sub: "Google & YouTube PPC",
    pos: "right-6 bottom-24 lg:right-12 lg:bottom-28",
    delay: 0.85,
  },
] as const;

/**
 * Detailed Full-Viewport 3D Architectural Fly-Through Intro
 * Features longitudinal 3D corridor beams, rotating hexagonal portals, depth-streaking particles,
 * 4-corner camera viewfinder HUD, floating agency discipline cards, and a 4-stage radial portal story.
 */
export function IntroSplash() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });

  const [showIntro, setShowIntro] = useState(true);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [hasCustomVideo, setHasCustomVideo] = useState(false);

  // Mouse-steered 3D flight camera
  useEffect(() => {
    if (!showIntro) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 170;
      pointerRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 115;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [showIntro]);

  // 60fps Detailed 3D Architectural Corridor + Warp Particle Engine
  useEffect(() => {
    if (!showIntro || hasCustomVideo) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let cssW = 0;
    let cssH = 0;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      cssW = rect.width;
      cssH = rect.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);

    const stars: Star3D[] = Array.from({ length: 120 }, (_, i) => {
      const z = 100 + Math.random() * 1500;
      return {
        x: (Math.random() - 0.5) * 1900,
        y: (Math.random() - 0.5) * 1300,
        z,
        pz: z,
        color:
          i % 3 === 0 ? "#2DB563" : i % 3 === 1 ? "#146C3A" : "#80D9A4",
      };
    });

    const PORTAL_COUNT = 14;
    const PORTAL_SPACING = 135;
    const MAX_DEPTH = PORTAL_COUNT * PORTAL_SPACING;

    let lastTime = performance.now();
    let travelOffset = 0;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      syncCanvasSize();
      const w = cssW;
      const h = cssH;
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      // Hard-clear full backing buffer to prevent any right/bottom edge smearing on mobile DPI
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      const cx = w / 2 - p.x;
      const cy = h / 2 - p.y;
      const fov = 470;

      // Warm alabaster + soft emerald core backdrop covering 100% of viewport
      const bgGrad = ctx.createRadialGradient(
        cx,
        cy,
        18,
        cx,
        cy,
        Math.max(w, h) * 0.85
      );
      bgGrad.addColorStop(0, "#E6F6EC");
      bgGrad.addColorStop(0.45, "#FCFBF8");
      bgGrad.addColorStop(1, "#EFEFE9");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-2, -2, w + 4, h + 4);

      // Subtle converging 3D radial perspective guidelines
      ctx.save();
      ctx.strokeStyle = "rgba(20, 108, 58, 0.06)";
      ctx.lineWidth = 1;
      for (let g = 0; g < 12; g++) {
        const angle = (g / 12) * Math.PI * 2 + t * 0.05;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 60, cy + Math.sin(angle) * 60);
        ctx.lineTo(
          cx + Math.cos(angle) * Math.max(w, h),
          cy + Math.sin(angle) * Math.max(w, h)
        );
        ctx.stroke();
      }
      ctx.restore();

      const speed = 340;
      travelOffset = (travelOffset + speed * dt) % PORTAL_SPACING;

      // Store previous portal vertices to draw longitudinal 3D corridor beams
      let prevVertices: { x: number; y: number }[] | null = null;

      for (let i = PORTAL_COUNT - 1; i >= 0; i--) {
        const z = i * PORTAL_SPACING + (PORTAL_SPACING - travelOffset);
        if (z < 22) continue;

        const scale = fov / z;
        const radius = 350 * scale;
        const alpha = Math.max(0, Math.min(0.78, 1 - z / MAX_DEPTH));
        const rot = t * 0.28 + i * 0.14;

        const verts: { x: number; y: number }[] = [];
        for (let s = 0; s < 6; s++) {
          const angle = rot + (s / 6) * Math.PI * 2;
          verts.push({
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius,
          });
        }

        // Longitudinal 3D Corridor Beams connecting previous & current portal
        if (prevVertices) {
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            ctx.moveTo(prevVertices[s].x, prevVertices[s].y);
            ctx.lineTo(verts[s].x, verts[s].y);
          }
          ctx.strokeStyle = `rgba(45, 181, 99, ${alpha * 0.22})`;
          ctx.lineWidth = Math.max(0.6, 1.1 * scale);
          ctx.stroke();
        }

        // Hexagonal Portal Frame
        ctx.beginPath();
        verts.forEach((v, idx) => {
          if (idx === 0) ctx.moveTo(v.x, v.y);
          else ctx.lineTo(v.x, v.y);
        });
        ctx.closePath();
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(45, 181, 99, ${alpha * 0.65})`
            : `rgba(20, 23, 26, ${alpha * 0.16})`;
        ctx.lineWidth = Math.max(0.8, 2.1 * scale);
        ctx.stroke();

        // Vertex Nodes on closer portals
        if (i < 7) {
          for (const v of verts) {
            ctx.beginPath();
            ctx.arc(v.x, v.y, Math.max(1.6, 3.2 * scale), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(45, 181, 99, ${alpha * 0.85})`;
            ctx.fill();
          }
        }

        prevVertices = verts;
      }

      // 3D Depth-Streaking Warp Particles
      for (const star of stars) {
        star.pz = star.z;
        star.z -= speed * 1.4 * dt;

        if (star.z <= 25) {
          star.x = (Math.random() - 0.5) * 1900;
          star.y = (Math.random() - 0.5) * 1300;
          star.z = 1500;
          star.pz = 1500;
        }

        const sx = cx + (star.x / star.z) * fov;
        const sy = cy + (star.y / star.z) * fov;
        const px = cx + (star.x / star.pz) * fov;
        const py = cy + (star.y / star.pz) * fov;

        const alpha = Math.max(0.08, Math.min(0.85, 1 - star.z / 1500));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = star.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(1, (1 - star.z / 1500) * 3.2);
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", syncCanvasSize);
    };
  }, [showIntro, hasCustomVideo]);

  // 4-Stage Detailed Storytelling Timeline
  useEffect(() => {
    if (!showIntro) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / INTRO_DURATION_MS) * 100));
      setProgress(pct);

      if (elapsed < 1550) {
        setStage(0);
      } else if (elapsed < 3100) {
        setStage(1);
      } else if (elapsed < 4650) {
        setStage(2);
      } else {
        setStage(3);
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

  const ringRadius = 132;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (progress / 100) * ringCircumference;

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Innovate X Digital 3D Portal Intro"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 2.3, filter: "blur(12px)" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#FCFBF8]"
        >
          {/* Full-Viewport 3D Architectural Corridor Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Optional Full-Bleed Custom MP4 (Drop at public/videos/intro.mp4) */}
          <video
            ref={videoRef}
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

          {/* 4-Corner Cinema Viewfinder Brackets & Studio Telemetry */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-4 z-20 sm:inset-6"
          >
            <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-[#2DB563]/60" />
            <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-[#2DB563]/60" />
            <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#2DB563]/60" />
            <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#2DB563]/60" />

            <div className="absolute left-4 top-2.5 hidden items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#146C3A] sm:flex">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#2DB563]" />
              <span>REC · 3D GROWTH ENGINE · HYD 17.45°N</span>
            </div>

            <div className="absolute bottom-2.5 left-4 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#52575C] sm:block">
              Innovate X Digital · Full-Funnel Agency
            </div>
            <div className="absolute bottom-2.5 right-4 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#146C3A] sm:block">
              Stage 0{stage + 1} / 04 · {String(progress).padStart(2, "0")}%
            </div>
          </div>

          {/* Floating Skip Button */}
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="fixed right-7 top-7 z-30 rounded-full border border-[#14171A]/15 bg-white/90 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14171A] shadow-sm backdrop-blur-md transition-all hover:border-[#146C3A] hover:bg-[#146C3A] hover:text-white sm:right-9 sm:top-8"
          >
            Skip Intro &rarr;
          </button>

          {/* 4 Floating Holographic Agency Service Cards Around the 3D Tunnel (Desktop) */}
          {!hasCustomVideo &&
            FLOATING_HUD_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isHighlighted = stage === idx;
              return (
                <motion.div
                  key={card.code}
                  initial={{ opacity: 0, scale: 0.85, y: 14 }}
                  animate={{
                    opacity: 1,
                    scale: isHighlighted ? 1.05 : 0.96,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: card.delay,
                    ease: EASE_WARP,
                  }}
                  className={`pointer-events-none fixed z-20 hidden w-[196px] rounded-2xl border p-3.5 shadow-sm backdrop-blur-md transition-colors duration-300 md:block ${card.pos} ${
                    isHighlighted
                      ? "border-[#2DB563] bg-white/95 shadow-[0_14px_34px_rgba(45,181,99,0.2)]"
                      : "border-[#14171A]/[0.09] bg-white/78"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                        isHighlighted
                          ? "bg-[#146C3A] text-white"
                          : "bg-[#EAF7EF] text-[#146C3A]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#146C3A]">
                      {card.code}
                    </span>
                  </div>
                  <p className="mt-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#14171A]">
                    {card.title}
                  </p>
                  <p className="text-[11px] text-[#52575C]">{card.sub}</p>
                </motion.div>
              );
            })}

          {/* Center Detailed 3D Radial Portal Core */}
          {!hasCustomVideo && (
            <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center">
              <div className="relative flex h-[296px] w-[296px] items-center justify-center sm:h-[330px] sm:w-[330px]">
                {/* Outer Rotating Dashed Calibration Ring */}
                <motion.svg
                  viewBox="0 0 320 320"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-55"
                  aria-hidden="true"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="152"
                    fill="none"
                    stroke="#2DB563"
                    strokeWidth="1"
                    strokeDasharray="4 10"
                  />
                </motion.svg>

                {/* Main Radial Progress Ring */}
                <svg
                  viewBox="0 0 300 300"
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r={ringRadius}
                    fill="rgba(255, 255, 255, 0.8)"
                    stroke="rgba(20, 23, 26, 0.08)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r={ringRadius}
                    fill="none"
                    stroke="#2DB563"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    style={{ transition: "stroke-dashoffset 60ms linear" }}
                  />
                </svg>

                {/* Detailed 4-Stage Storytelling Inside Portal */}
                <AnimatePresence mode="wait">
                  {stage === 0 && (
                    <motion.div
                      key="stage-0"
                      initial={{ opacity: 0, scale: 0.72, filter: "blur(6px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 1.25, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease: EASE_WARP }}
                      className="relative z-10 flex flex-col items-center px-8"
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#146C3A]">
                        01 · Discovery
                      </span>
                      <p className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight text-[#14171A] sm:text-4xl">
                        Search Intent<span className="text-[#2DB563]">.</span>
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#52575C]">
                        Technical SEO &amp; market positioning built on real
                        data.
                      </p>
                      {/* Animated Sparkline */}
                      <svg
                        viewBox="0 0 120 28"
                        fill="none"
                        className="mt-3 h-6 w-28"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M4 24 L28 19 L52 21 L78 11 L116 4"
                          stroke="#2DB563"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                        />
                      </svg>
                    </motion.div>
                  )}

                  {stage === 1 && (
                    <motion.div
                      key="stage-1"
                      initial={{ opacity: 0, scale: 0.65, rotateY: -80 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 1.25, filter: "blur(6px)" }}
                      transition={{ duration: 0.55, ease: EASE_WARP }}
                      style={{ transformPerspective: 800 }}
                      className="relative z-10 flex flex-col items-center px-8"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/logo-mark.png"
                        alt="Innovate X Emblem"
                        width={64}
                        height={64}
                        className="h-14 w-14 object-contain drop-shadow-[0_10px_24px_rgba(45,181,99,0.4)]"
                      />
                      <span className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#146C3A]">
                        02 · Craft &amp; Web
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-bold text-[#14171A] sm:text-3xl">
                        Built to Stand Out<span className="text-[#2DB563]">.</span>
                      </p>
                      <p className="mt-1.5 max-w-[195px] text-xs leading-snug text-[#52575C]">
                        Reels, Brand Identity &amp; Next.js Flagships.
                      </p>
                    </motion.div>
                  )}

                  {stage === 2 && (
                    <motion.div
                      key="stage-2"
                      initial={{ opacity: 0, scale: 0.72, filter: "blur(6px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 1.25, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease: EASE_WARP }}
                      className="relative z-10 flex flex-col items-center px-8"
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#146C3A]">
                        03 · Performance
                      </span>
                      <p className="mt-2 font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight text-[#14171A] sm:text-4xl">
                        Measurable Scale<span className="text-[#2DB563]">.</span>
                      </p>
                      {/* Animated Rising Growth Bars */}
                      <div className="mt-3 flex h-10 items-end gap-2">
                        {[35, 55, 72, 100].map((h, i) => (
                          <motion.span
                            key={i}
                            initial={{ height: "12%" }}
                            animate={{ height: `${h}%` }}
                            transition={{
                              duration: 0.6,
                              delay: 0.08 * i,
                              ease: EASE_WARP,
                            }}
                            className="w-3 rounded-t-md bg-gradient-to-t from-[#146C3A] to-[#2DB563]"
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-[#52575C]">
                        Google Ads · YouTube · Lead Funnels
                      </p>
                    </motion.div>
                  )}

                  {stage === 3 && (
                    <motion.div
                      key="stage-3"
                      initial={{ opacity: 0, scale: 0.78 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55, ease: EASE_WARP }}
                      className="relative z-10 flex flex-col items-center px-6"
                    >
                      <Image
                        src="/images/logo-light.png"
                        alt="Innovate X Digital"
                        width={235}
                        height={44}
                        priority
                        className="h-8 w-auto object-contain sm:h-10"
                      />
                      <p className="mt-3 max-w-[210px] text-xs font-medium leading-relaxed text-[#52575C]">
                        Turning digital ambition into meaningful growth.
                      </p>
                      <span className="mt-3 rounded-full bg-[#EAF7EF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#146C3A]">
                        Ready · {progress}%
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Stage Indicator Dots + Interactive Hint */}
              <div className="mt-6 flex items-center gap-2">
                {[0, 1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      stage === dot
                        ? "w-7 bg-[#2DB563]"
                        : dot < stage
                          ? "w-2 bg-[#146C3A]/60"
                          : "w-2 bg-[#14171A]/15"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-3 hidden font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#52575C] sm:block">
                Move cursor to steer 3D corridor
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
