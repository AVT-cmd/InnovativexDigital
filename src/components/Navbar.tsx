"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#14171A]/[0.08] bg-[#FCFBF8]/95 py-3.5 shadow-[0_4px_24px_rgba(20,23,26,0.05)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 md:px-10">
          {/* Left: Innovate X Digital Logo */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} Home`}
            className="group flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FCFBF8]"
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

          {/* Center: Clean Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href.startsWith("/") && !link.href.includes("#")
                  ? pathname === link.href
                  : false;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative rounded-full px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] ${
                    isActive
                      ? "text-[#14171A]"
                      : "text-[#52575C] hover:text-[#14171A]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute inset-x-4 bottom-1 h-[1.5px] origin-left bg-[#2DB563] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Let's Talk CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              className="group hidden items-center gap-2 rounded-full bg-[#146C3A] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(20,108,58,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2DB563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF8] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14171A]/12 bg-white text-[#14171A] transition-colors hover:border-[#2DB563] hover:text-[#146C3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#FCFBF8] px-6 pb-10 pt-28 lg:hidden"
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
                    className="flex items-center justify-between border-b border-[#14171A]/[0.08] py-4 font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#14171A] transition-colors hover:text-[#146C3A]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#676767]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#146C3A] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#2DB563]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
              <div className="flex flex-col gap-1 text-sm text-[#52575C]">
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
