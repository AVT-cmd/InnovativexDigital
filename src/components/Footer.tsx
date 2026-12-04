import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Phone, Youtube } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0F0E] pt-16 pb-10 text-[#9CA3AF]">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand, Tagline, Social Squares, Rounded Phone Pill */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.name} Home`}
              className="inline-block"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Innovate X Digital"
                width={195}
                height={36}
                className="h-7 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-[290px] text-sm leading-relaxed text-[#8E9591]">
              Closing the gap between creative talent and real business growth —
              for brands, creators, and the talent behind it all.
            </p>

            {/* Social Rounded Squares */}
            <div className="mt-6 flex items-center gap-2.5">
              <Link
                href="/contact"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D1D5DB] transition-colors hover:border-[#2DB563] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                aria-label="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D1D5DB] transition-colors hover:border-[#2DB563] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D1D5DB] transition-colors hover:border-[#2DB563] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>

            {/* Rounded Phone Pill */}
            <div className="mt-5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#2DB563] hover:bg-white/[0.09]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D1D5DB]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 2: KNOW US */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              Know Us
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Innovate X
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  Our Journey
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-white"
                >
                  Careers
                </Link>
              </li>
              <li className="inline-flex items-center gap-2 text-[#8E9591]">
                <span>Blog</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D97706]">
                  Soon
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: OUR SERVICES */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Content Creation
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Brand Management
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Talent Management
                </Link>
              </li>
              <li>
                <Link
                  href="/creator-program"
                  className="transition-colors hover:text-white"
                >
                  Creator Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: SUPPORT */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              Support
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-white"
                >
                  Work With Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
