import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURED_WORK_PLACEHOLDERS,
  type WorkPlaceholder,
} from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

function PlaceholderArtCanvas({ motif }: { motif: WorkPlaceholder["motif"] }) {
  if (motif === "growth-prism") {
    return (
      <svg
        viewBox="0 0 640 400"
        fill="none"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <rect width="640" height="400" fill="#F4F7F5" />
        <path
          d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
          stroke="rgba(17,19,21,0.06)"
          strokeWidth="1"
        />
        <rect
          x="120"
          y="80"
          width="210"
          height="240"
          rx="16"
          fill="#FFFFFF"
          stroke="rgba(17,19,21,0.1)"
        />
        <rect
          x="270"
          y="60"
          width="250"
          height="280"
          rx="20"
          fill="#FFFFFF"
          stroke="rgba(45,181,99,0.45)"
          strokeWidth="1.5"
        />
        <path
          d="M325 270L465 130M465 130H405M465 130V190"
          stroke="#2DB563"
          strokeWidth="8"
          strokeLinecap="square"
        />
        <circle cx="190" cy="200" r="36" stroke="rgba(17,19,21,0.14)" strokeWidth="1.5" />
        <circle cx="190" cy="200" r="6" fill="#2DB563" />
      </svg>
    );
  }

  if (motif === "editorial-grid") {
    return (
      <svg
        viewBox="0 0 640 400"
        fill="none"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <rect width="640" height="400" fill="#F4F7F5" />
        <path
          d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
          stroke="rgba(17,19,21,0.06)"
          strokeWidth="1"
        />
        <rect
          x="88"
          y="76"
          width="210"
          height="248"
          rx="16"
          fill="#FFFFFF"
          stroke="rgba(17,19,21,0.1)"
        />
        <rect
          x="332"
          y="76"
          width="220"
          height="112"
          rx="14"
          fill="#FFFFFF"
          stroke="rgba(45,181,99,0.45)"
          strokeWidth="1.5"
        />
        <rect
          x="332"
          y="212"
          width="220"
          height="112"
          rx="14"
          fill="#FFFFFF"
          stroke="rgba(17,19,21,0.09)"
        />
        <path
          d="M366 158L422 124L468 140L520 102"
          stroke="#2DB563"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="520" cy="102" r="5" fill="#146C3A" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      aria-hidden="true"
    >
      <rect width="640" height="400" fill="#F4F7F5" />
      <circle cx="320" cy="200" r="140" stroke="rgba(17,19,21,0.09)" strokeDasharray="4 8" />
      <circle cx="320" cy="200" r="92" stroke="rgba(45,181,99,0.4)" strokeWidth="1.5" />
      <circle cx="320" cy="200" r="44" fill="#FFFFFF" stroke="rgba(17,19,21,0.12)" />
      <ellipse
        cx="320"
        cy="200"
        rx="185"
        ry="64"
        transform="rotate(-18 320 200)"
        stroke="rgba(17,19,21,0.14)"
      />
      <circle cx="468" cy="148" r="6" fill="#2DB563" />
      <circle cx="320" cy="200" r="6" fill="#14171A" />
    </svg>
  );
}

export function FeaturedWorkSection() {
  return (
    <section
      id="work"
      className="relative border-b border-[#14171A]/[0.08] bg-[#FCFBF8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span className="h-[1.5px] w-7 bg-[#2DB563]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#146C3A]">
                Selected Work
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#14171A] sm:text-5xl">
              Craft built for <em className="italic text-[#146C3A]">real</em>{" "}
              momentum<span className="text-[#2DB563]">.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[360px] text-sm leading-relaxed text-[#52575C]">
              Compact showcase slots prepared for verified Innovative X Digital
              case studies—no fabricated client names or results.
            </p>
          </Reveal>
        </div>

        {/* Neat Compact 3-Column Grid — Fits Cleanly in One Viewport */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_WORK_PLACEHOLDERS.map((project, idx) => (
            <Reveal key={project.id} delay={0.06 * idx}>
              <Tilt3DCard maxTilt={8} className="rounded-2xl">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#14171A]/[0.09] bg-white shadow-sm transition-all duration-300 hover:border-[#2DB563]/55 hover:shadow-[0_22px_50px_rgba(20,23,26,0.1)]">
                {/* Compact Thumbnail */}
                <div className="relative aspect-[16/10] max-h-[210px] w-full overflow-hidden border-b border-[#14171A]/[0.07]">
                  <PlaceholderArtCanvas motif={project.motif} />
                  <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#14171A]/10 bg-white/92 px-2.5 py-1 shadow-sm backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2DB563]" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#14171A]">
                      {project.label}
                    </span>
                  </div>
                </div>

                {/* Compact Content Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#146C3A]">
                      {project.industry}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-[-0.015em] text-[#14171A]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52575C] sm:text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#14171A]/[0.07] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-full border border-[#14171A]/[0.08] bg-[#FCFBF8] px-2.5 py-0.5 text-[11px] font-medium text-[#52575C]"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/#contact"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#146C3A] transition-colors hover:text-[#14171A]"
                    >
                      <span>Request Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
