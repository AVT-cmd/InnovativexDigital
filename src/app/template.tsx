"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/**
 * Global 3D Editorial Page Transition (Next.js App Router template.tsx)
 * Runs smoothly on every route change across /, /about, /services, /creator-program, /careers, /contact.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <div style={{ perspective: 1400 }}>
      <motion.div
        initial={{ opacity: 0, y: 18, rotateX: 1.5 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
