"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-b border-[#111315]/[0.08] py-3.5 shadow-[0_6px_24px_rgba(17,19,21,0.06)]"
            : "border-b border-[#111315]/[0.05] py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 md:px-10">
          {/* Left: Innovate X Digital Logo */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} Home`}
            className="group flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F42] focus-visible:ring-offset-4 focus-visible:ring-offset-white"
          >
            <Image
              src="/images/logo-light.png"
              alt="Innovate X Digital"
              width={215}
              height={40}
              priority
              className="h-7 w-auto object-contain transition-opacity duration-300 group-hover:opacity-85 sm:h-8"
            />
          </Link>

          {/* Center: Clean Narrativex-Style Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F42] ${
                    isActive
                      ? "text-[#1D6F42]"
                      : "text-[#1F2937] hover:text-[#1D6F42]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1D6F42]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Solid Forest-Green Get Started Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-xl bg-[#1D6F42] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(29,111,66,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#155733] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F42] focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:inline-flex"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#111315]/12 bg-white text-[#111315] transition-colors hover:border-[#1D6F42] hover:text-[#1D6F42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F42] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-[#111315]/[0.08] py-4 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#111315] transition-colors hover:text-[#1D6F42]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#6B7280]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D6F42] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#155733]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <div className="flex flex-col gap-1 text-sm text-[#52555A]">
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phone}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
