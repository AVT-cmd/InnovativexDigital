import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#111111] pb-8 pt-[72px] text-[#9ca3af]">
      <div className="mx-auto max-w-[1180px] px-7">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[2.1fr_1fr_1.15fr_1fr] lg:gap-12">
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

            <p className="mt-4 max-w-[290px] text-[0.86rem] leading-[1.75] text-white/50">
              We build brands that move. Strategy &times; Creativity &times;
              Technology &times; Performance — helping businesses, founders,
              doctors, and creators lead their industries.
            </p>

            {/* Social & Contact Icons */}
            <div className="mt-5 flex items-center gap-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${SITE_CONFIG.instagramHandle}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/60 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/60 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label={`Email ${SITE_CONFIG.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.06] text-white/60 transition-all hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            {/* Rounded Phone & Email Pills */}
            <div className="mt-4 flex flex-col items-start gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-[18px] py-2.5 text-[0.84rem] font-semibold text-white transition-colors hover:border-[#4ade80]/50 hover:bg-white/[0.15]"
                >
                  <Phone className="h-4 w-4 text-[#4ade80]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-[18px] py-2.5 text-[0.84rem] font-semibold text-white transition-colors hover:border-[#D4922A]/60 hover:bg-white/[0.15]"
                >
                  <Mail className="h-4 w-4 text-[#D4922A]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
              <span className="inline-flex items-start gap-2 text-xs leading-relaxed text-white/40">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4922A]" />
                <span>{SITE_CONFIG.address.full}</span>
              </span>
            </div>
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
                  About Innovate X Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/#who-we-help"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Who We Help
                </Link>
              </li>
              <li>
                <Link
                  href="/#packages"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Our Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/#instagram-audit"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Free Instagram Audit
                </Link>
              </li>
              <li>
                <Link
                  href="/#our-clients"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Our Clients (21+)
                </Link>
              </li>
              <li>
                <Link
                  href="/about#values"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Core Values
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
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div>
            <h4 className="mb-[18px] font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/90">
              What We Do
            </h4>
            <ul className="flex flex-col gap-2.5 text-[0.84rem]">
              <li>
                <Link
                  href="/services#digital-growth"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Digital Growth &amp; SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/services#personal-branding"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Personal Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/services#creative-studio"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Creative Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/services#tech-ai"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Tech + AI Solutions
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

          {/* CONNECT */}
          <div>
            <h4 className="mb-[18px] font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/90">
              Connect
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
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-white/45 transition-colors hover:text-white/85"
                >
                  Work With Us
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
          <div className="flex flex-wrap justify-center gap-5">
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
            <Link
              href="/security-policy"
              className="transition-colors hover:text-white/75"
            >
              Security Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
