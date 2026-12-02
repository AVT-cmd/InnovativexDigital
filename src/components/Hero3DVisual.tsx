"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

/**
 * Light-Mode 3D Architectural Growth Sculpture
 * Clean white frosted glass prism + emerald X-growth vector core.
 */
export function Hero3DVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 85,
    damping: 22,
    mass: 0.8,
  });
  const rotateY = useSpring(rawRotateY, {
    stiffness: 85,
    damping: 22,
    mass: 0.8,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = Math.max(
        -1,
        Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.45))
      );
      const normY = Math.max(
        -1,
        Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.45))
      );

      rawRotateY.set(normX * 16);
      rawRotateX.set(-normY * 14);
    };

    const handlePointerLeave = () => {
      rawRotateX.set(0);
      rawRotateY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [prefersReducedMotion, rawRotateX, rawRotateY]);

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className="perspective-stage relative mx-auto flex h-[320px] w-full max-w-[360px] items-center justify-center select-none sm:h-[380px] sm:max-w-[440px] lg:h-[440px] lg:max-w-[520px]"
    >
      {/* Soft Emerald Volumetric Halo on White */}
      <div
        className="animate-pulse-soft pointer-events-none absolute h-[240px] w-[240px] rounded-full sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 181, 99, 0.2) 0%, rgba(45, 181, 99, 0.06) 45%, rgba(255, 255, 255, 0) 72%)",
        }}
      />

      {/* Precision Architectural Coordinate Backdrop SVG */}
      <svg
        viewBox="0 0 520 520"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <circle
          cx="260"
          cy="260"
          r="212"
          stroke="rgba(17,19,21,0.08)"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle
          cx="260"
          cy="260"
          r="156"
          stroke="rgba(45,181,99,0.24)"
          strokeWidth="1"
        />
        <line x1="260" y1="24" x2="260" y2="62" stroke="rgba(17,19,21,0.16)" strokeWidth="1" />
        <line x1="260" y1="458" x2="260" y2="496" stroke="rgba(17,19,21,0.16)" strokeWidth="1" />
        <line x1="24" y1="260" x2="62" y2="260" stroke="rgba(17,19,21,0.16)" strokeWidth="1" />
        <line x1="458" y1="260" x2="496" y2="260" stroke="rgba(17,19,21,0.16)" strokeWidth="1" />
        <path
          d="M 88 378 C 165 362, 224 295, 272 246 C 318 199, 362 158, 424 114"
          stroke="url(#growthCurveGradLight)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="424" cy="114" r="3.5" fill="#2DB563" />
        <circle cx="424" cy="114" r="9" stroke="#2DB563" strokeOpacity="0.4" />
        <defs>
          <linearGradient
            id="growthCurveGradLight"
            x1="88"
            y1="378"
            x2="424"
            y2="114"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2DB563" stopOpacity="0" />
            <stop offset="55%" stopColor="#2DB563" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#1E8A49" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>

      {/* Interactive Pointer-Responsive 3D Stage */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="preserve-3d relative flex h-full w-full items-center justify-center"
      >
        <div className="animate-float-slow preserve-3d relative flex h-[260px] w-[260px] items-center justify-center sm:h-[310px] sm:w-[310px] lg:h-[340px] lg:w-[340px]">
          {/* Primary Tilted Orbital Ring */}
          <div className="animate-orbit-spin preserve-3d pointer-events-none absolute inset-[-10%] rounded-full border border-[#111315]/15">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#2DB563] shadow-[0_0_14px_rgba(45,181,99,0.65)]" />
            <span className="absolute -bottom-1 left-1/4 h-2 w-2 rounded-full bg-[#111315]/45" />
          </div>

          {/* Secondary Counter-Rotating Ring */}
          <div className="animate-orbit-spin-reverse preserve-3d pointer-events-none absolute inset-[0%] hidden rounded-full border border-[#2DB563]/35 sm:block">
            <span className="absolute right-4 top-1/4 h-2 w-2 rounded-full bg-[#2DB563]" />
          </div>

          {/* Back Translucent Architectural Glass Plate */}
          <div
            className="preserve-3d absolute h-[178px] w-[178px] rounded-[28px] border border-[#111315]/[0.08] bg-gradient-to-br from-white/90 via-[#F7F9F8]/80 to-[#ECF9F1]/80 shadow-[0_24px_60px_rgba(17,19,21,0.09)] backdrop-blur-md sm:h-[210px] sm:w-[210px]"
            style={{ transform: "translateZ(-58px) rotateZ(-14deg)" }}
          />

          {/* Central Rotating 3D Monolith Prism (Frosted White + Emerald Core) */}
          <div className="animate-monolith-rotate preserve-3d relative h-[128px] w-[128px] sm:h-[152px] sm:w-[152px]">
            {/* Front Face */}
            <div
              className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#2DB563]/55 bg-gradient-to-br from-white/95 via-white/90 to-[#ECF9F1]/90 shadow-[0_14px_40px_rgba(17,19,21,0.08)] backdrop-blur-md"
              style={{ transform: "translateZ(64px)" }}
            >
              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="h-14 w-14 sm:h-18 sm:w-18"
              >
                <path
                  d="M17 51L26 60L57 22M57 22H42M57 22V37"
                  stroke="#2DB563"
                  strokeWidth="5.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <path
                  d="M27 21L53 59"
                  stroke="#111315"
                  strokeOpacity="0.88"
                  strokeWidth="5.5"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#111315]/12 bg-gradient-to-br from-[#F7F9F8]/95 to-white/90"
              style={{ transform: "rotateY(180deg) translateZ(64px)" }}
            />

            {/* Right Face */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#2DB563]/35 bg-gradient-to-b from-[#ECF9F1]/95 via-white/90 to-[#F7F9F8]/95"
              style={{ transform: "rotateY(90deg) translateZ(64px)" }}
            />

            {/* Left Face */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#111315]/12 bg-gradient-to-b from-white/95 to-[#F1F4F2]/95"
              style={{ transform: "rotateY(-90deg) translateZ(64px)" }}
            />

            {/* Top Face */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#2DB563]/45 bg-gradient-to-tr from-[#ECF9F1] to-white"
              style={{ transform: "rotateX(90deg) translateZ(64px)" }}
            />

            {/* Bottom Face */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#111315]/10 bg-[#F1F4F2]"
              style={{ transform: "rotateX(-90deg) translateZ(64px)" }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
