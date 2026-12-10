import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Phone, Youtube } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#111111] pb-8 pt-[72px] text-[#9ca3af]">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.name} Home`}
              className="inline-block"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Innovate X Digital"
                width={185}
                height={34}
                className="h-8 w-auto object-contain opacity-90"
              />
            </Link>

            <p className="mt-4 max-w-[260px] text-[0.86rem] leading-[1.75] text-white/45">
              Closing the gap between creative talent and real business growth —
              for brands, creators, and the talent behind it all.
            </p>

            {/* Social Rounded Squares */}
            <div className="mt-5 flex gap-2">
              <Link
                href="/contact"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/45 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/45 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <Youtube className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/45 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Rounded Phone Pill */}
            <a
              href={SITE_CONFIG.phoneHref}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-[18px] py-2.5 text-[0.85rem] font-semibold text-white transition-colors hover:bg-white/[0.15]"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
          </div>

          {/* KNOW US */}
          <div>
            <h4 className="mb-[18px] font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/90">
              Know Us
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem]">
              <li>
                <Link
                  href="/about#about-agency"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  About Innovate X
                </Link>
              </li>
              <li>
                <Link
                  href="/about#our-journey"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Our Journey
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Careers
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5 text-white/45">
                <span>Blog</span>
                <span className="font-[family-name:var(--font-mono)] text-[0.68rem] text-[#D4922A]">
                  Soon
                </span>
              </li>
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div>
            <h4 className="mb-[18px] font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/90">
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem]">
              <li>
                <Link
                  href="/services#content-creation"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Content Creation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#brand-management"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Brand Management
                </Link>
              </li>
              <li>
                <Link
                  href="/services#talent-management"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Talent Management
                </Link>
              </li>
              <li>
                <Link
                  href="/creator-program"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Creator Program
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="mb-[18px] font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/90">
              Support
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem]">
              <li>
                <Link
                  href="/contact"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Work With Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="mb-6 border-0 border-t border-white/[0.07]" />

        <div className="flex flex-col items-center justify-between gap-3 text-[0.8rem] text-white/30 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white/75"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white/75"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
