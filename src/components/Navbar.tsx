"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSolid = scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isSolid
            ? "border-b border-[#e5e7eb]/70 bg-white/[0.97] py-3.5 shadow-[0_2px_20px_rgba(0,0,0,0.07)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
          {/* Left: Logo switches between white wordmark on dark hero and dark wordmark on scroll */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} Home`}
            className="group mr-8 flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E38]"
          >
            <Image
              src={isSolid ? "/images/logo-light.png" : "/images/logo-dark.png"}
              alt="Innovative X Digital"
              width={235}
              height={44}
              priority
              className="h-9 w-auto object-contain transition-opacity duration-300 group-hover:opacity-85 sm:h-11"
            />
          </Link>

          {/* Center-Left Nav Links matching Narrativex */}
          <nav
            aria-label="Primary navigation"
            className="mr-auto hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative inline-flex items-center px-[18px] py-2.5 text-[16px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
                    isSolid
                      ? isActive
                        ? "text-[#1B5E38]"
                        : "text-[#444444] hover:text-[#1B5E38]"
                      : isActive
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0.5 left-[18px] right-[18px] h-[2px] origin-left rounded-sm bg-current transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA matching Narrativex */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={`hidden items-center gap-2 rounded-[9px] border-2 px-7 py-3 text-[15px] font-semibold transition-all duration-200 hover:-translate-y-0.5 sm:inline-flex ${
                isSolid
                  ? "border-[#1B5E38] bg-[#1B5E38] text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] hover:border-[#133f28] hover:bg-[#133f28]"
                  : "border-white/30 bg-white/12 text-white backdrop-blur-sm hover:bg-white/22"
              }`}
            >
              <span>Get Started &rarr;</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors lg:hidden ${
                isSolid
                  ? "border-[#e5e7eb] bg-white text-[#333333] hover:border-[#1B5E38] hover:text-[#1B5E38]"
                  : "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Dark Forest Mobile Drawer Matching Narrativex #0d3320 */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0d3320] px-8 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-4 text-lg font-semibold text-white transition-colors hover:text-[#4ade80]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#D4922A] px-7 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#b87a22]"
              >
                Get Started &rarr;
              </Link>
              <div className="flex flex-col gap-1 text-center text-xs text-white/55">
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
