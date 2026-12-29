"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Creative Signature Brand Cursor for Innovative X Digital
 * - Velocity-tilting emerald X-arrow logo pointer
 * - On-demand canvas loop (0% idle CPU/battery) for comet ribbon, micro-sparks & click ripples
 * - Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function BrandCursor() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  const pointerX = useMotionValue(-120);
  const pointerY = useMotionValue(-120);
  const rawTilt = useMotionValue(0);

  const ringX = useSpring(pointerX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(pointerY, { stiffness: 260, damping: 24, mass: 0.45 });
  const tilt = useSpring(rawTilt, { stiffness: 200, damping: 18 });

  const trailRef = useRef<TrailPoint[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const lastPosRef = useRef({ x: -120, y: -120 });
  const startLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      const { clientX: x, clientY: y } = e;
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      const speed = Math.hypot(dx, dy);
      lastPosRef.current = { x, y };

      pointerX.set(x);
      pointerY.set(y);
      rawTilt.set(Math.max(-22, Math.min(22, dx * 0.9)));

      if (!document.body.classList.contains("has-brand-cursor")) {
        document.body.classList.add("has-brand-cursor");
      }
      setVisible(true);

      trailRef.current.push({ x, y, life: 1 });
      if (trailRef.current.length > 26) {
        trailRef.current.shift();
      }

      if (speed > 18 && sparksRef.current.length < 28) {
        sparksRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 2.2 - dx * 0.06,
          vy: (Math.random() - 0.5) * 2.2 - dy * 0.06,
          life: 1,
          size: 1.5 + Math.random() * 2,
        });
      }

      startLoopRef.current();

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, [role='button'], input, textarea, select"
      ) as HTMLElement | null;

      if (interactiveEl) {
        const text = (interactiveEl.textContent || "").toLowerCase();
        if (
          interactiveEl.tagName === "INPUT" ||
          interactiveEl.tagName === "TEXTAREA"
        ) {
          setHoverLabel("TYPE");
        } else if (
          text.includes("talk") ||
          text.includes("call") ||
          text.includes("contact")
        ) {
          setHoverLabel("TALK");
        } else if (
          text.includes("work") ||
          text.includes("case") ||
          text.includes("explore")
        ) {
          setHoverLabel("VIEW");
        } else {
          setHoverLabel("CLICK");
        }
      } else {
        setHoverLabel(null);
      }
    };

    const handleDown = (e: PointerEvent) => {
      setPressed(true);
      const { clientX: x, clientY: y } = e;

      ripplesRef.current.push({ x, y, radius: 8, alpha: 0.85 });

      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2 + Math.random() * 0.4;
        const velocity = 2.2 + Math.random() * 2.4;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          life: 1,
          size: 2.2 + Math.random() * 1.6,
        });
      }

      startLoopRef.current();
    };

    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      setVisible(false);
      rawTilt.set(0);
    };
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
  }, [prefersReducedMotion, pointerX, pointerY, rawTilt]);

  // On-demand canvas loop: runs only while trail, sparks, or ripples are active
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let running = false;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(window.innerWidth * dpr));
      const h = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    window.addEventListener("resize", syncSize, { passive: true });

    const render = () => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.055;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const ratio = i / trail.length;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(45, 181, 99, ${curr.life * ratio * 0.42})`;
          ctx.lineWidth = Math.max(1, ratio * 5.5);
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.038;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45, 181, 99, ${s.life * 0.8})`;
        ctx.fill();
      }

      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6;
        r.alpha -= 0.04;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20, 108, 58, ${r.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      if (trail.length > 0 || sparks.length > 0 || ripples.length > 0) {
        animId = window.requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    startLoopRef.current = () => {
      if (running) return;
      running = true;
      animId = window.requestAnimationFrame(render);
    };

    return () => {
      running = false;
      startLoopRef.current = () => {};
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", syncSize);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isInteractive = Boolean(hoverLabel);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />

      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.78 : isInteractive ? 1.38 : 1,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="fixed left-0 top-0 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className={`relative h-full w-full rounded-full border transition-colors duration-200 ${
            isInteractive
              ? "border-[#146C3A] bg-[#2DB563]/12"
              : "border-dashed border-[#2DB563]/65 bg-transparent"
          }`}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#2DB563] shadow-[0_0_8px_rgba(45,181,99,0.85)]" />
          <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#146C3A]" />
        </motion.div>

        <AnimatePresence>
          {hoverLabel && visible && (
            <motion.span
              initial={{ opacity: 0, x: -4, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.8 }}
              transition={{ duration: 0.16 }}
              className="absolute left-full ml-2.5 rounded-full bg-[#146C3A] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-white shadow-md"
            >
              {hoverLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        style={{ x: pointerX, y: pointerY, rotate: tilt }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.82 : isInteractive ? 1.15 : 1,
        }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="fixed left-0 top-0 -ml-[14px] -mt-[14px] flex h-[28px] w-[28px] items-center justify-center drop-shadow-[0_3px_10px_rgba(20,108,58,0.45)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-mark.png"
          alt=""
          width={26}
          height={26}
          draggable={false}
          className="h-[26px] w-[26px] select-none object-contain"
        />
      </motion.div>
    </div>
  );
}
