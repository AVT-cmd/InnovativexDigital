"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * Interactive 3D Perspective Tilt Card with Specular Emerald Glare
 * Smooth spring-interpolated rotateX/rotateY on fine-pointer desktop devices.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 8,
  glareOpacity = 0.22,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareAlpha = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22, mass: 0.5 });
  const smoothGlareAlpha = useSpring(glareAlpha, { stiffness: 200, damping: 25 });

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(45, 181, 99, ${glareOpacity}), rgba(255, 255, 255, 0.25) 35%, transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareAlpha.set(1);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareAlpha.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}

        {/* Dynamic Specular Glare Sheen */}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: smoothGlareAlpha,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}
