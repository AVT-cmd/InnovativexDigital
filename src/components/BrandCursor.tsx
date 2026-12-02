"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

/**
 * Custom Brand Logo Cursor
 * Renders the exact Innovate X Digital emerald X-arrow mark as a responsive
 * desktop cursor with a smooth trailing emerald ring on interactive elements.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export function BrandCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Instant-response position for the logo pointer itself
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  // Smooth spring-lagged outer halo for tactile agency feel
  const haloX = useSpring(pointerX, { stiffness: 320, damping: 28, mass: 0.45 });
  const haloY = useSpring(pointerY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);

      if (!document.body.classList.contains("has-brand-cursor")) {
        document.body.classList.add("has-brand-cursor");
      }
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractiveTarget = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select, label")
      );
      setInteractive(isInteractiveTarget);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.body.classList.remove("has-brand-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [prefersReducedMotion, pointerX, pointerY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Smooth Trailing Emerald Halo */}
      <motion.div
        style={{ x: haloX, y: haloY }}
        animate={{
          opacity: visible ? (interactive ? 0.9 : 0.45) : 0,
          scale: pressed ? 0.78 : interactive ? 1.45 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-[#2DB563]/65 bg-[#2DB563]/[0.06] backdrop-blur-[1px]"
      />

      {/* Crisp Brand X-Arrow Logo Cursor */}
      <motion.div
        style={{ x: pointerX, y: pointerY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : interactive ? 1.18 : 1,
          rotate: interactive ? 6 : 0,
        }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="fixed left-0 top-0 -ml-[15px] -mt-[15px] flex h-[30px] w-[30px] items-center justify-center drop-shadow-[0_2px_10px_rgba(45,181,99,0.55)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-mark.png"
          alt=""
          width={28}
          height={28}
          draggable={false}
          className="h-7 w-7 object-contain select-none"
        />
      </motion.div>
    </div>
  );
}
