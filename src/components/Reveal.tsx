"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * 3D Perspective Scroll Reveal
 * Gives every section and card a subtle 3D architectural entrance as it enters the viewport.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
}: RevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        scale: 0.97,
        rotateX: 8,
        filter: "blur(5px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100, transformOrigin: "center bottom" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
