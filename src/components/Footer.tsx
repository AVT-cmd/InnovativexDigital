import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/lib/site-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#14171A]/[0.09] bg-[#FCFBF8] pt-14 pb-10">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.name} Home`}
              className="inline-block"
            >
              <Image
                src="/images/logo-light.png"
                alt="Innovate X Digital"
                width={205}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[340px] text-sm leading-relaxed text-[#52575C]">
              Digital marketing, search strategy, branding, and web design
              agency helping ambitious businesses turn digital ambition into
              measurable growth.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14171A]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#52575C] transition-colors hover:text-[#146C3A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14171A]">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-[#52575C] transition-colors hover:text-[#146C3A]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14171A]">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#52575C]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-start gap-3 transition-colors hover:text-[#14171A]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-start gap-3 transition-colors hover:text-[#14171A]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3 leading-relaxed">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                <span>{SITE_CONFIG.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#14171A]/[0.08] pt-8 text-xs text-[#676767] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#14171A]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#14171A]"
            >
              Terms &amp; Conditions
            </Link>
            <a
              href="/.well-known/security.txt"
              className="transition-colors hover:text-[#146C3A]"
            >
              Security.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
