import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Globe,
  Instagram,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CASE_STUDIES, type CaseStudyItem } from "@/lib/site-data";

export function CaseStudyCard({
  study,
  delay = 0,
}: {
  study: CaseStudyItem;
  delay?: number;
}) {
  const isPortraitCutout = study.slug === "krisara-skin-clinic";
  const isVishaltaBrand = study.slug === "vishalta-millet-magic";

  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1B5E38] hover:shadow-[0_18px_46px_rgba(27,94,56,0.12)]">
        {/* Browser-Framed Project Preview */}
        <div className="border-b border-[#e5e7eb] bg-[#f7f8f6]">
          <div className="flex items-center justify-between gap-2 border-b border-[#e5e7eb] bg-white px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
            </div>
            {study.links.website ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf4ee] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.65rem] font-semibold text-[#1B5E38]">
                <Globe className="h-2.5 w-2.5" />
                {study.links.website.label}
              </span>
            ) : (
              <span className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[#6b7280]">
                Case Study {study.number}
              </span>
            )}
          </div>

          <Link
            href={`/case-studies/${study.slug}`}
            className={`relative block aspect-[16/10] w-full overflow-hidden ${
              isPortraitCutout
                ? "bg-[#f9f1ef]"
                : isVishaltaBrand
                  ? "bg-[#050507]"
                  : "bg-[#eaf4ee]"
            }`}
          >
            <Image
              src={study.heroImage}
              alt={study.heroImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className={`${
                isPortraitCutout
                  ? "object-contain object-bottom p-2"
                  : isVishaltaBrand
                    ? "object-contain p-5"
                    : "object-cover"
              } transition-transform duration-500 group-hover:scale-[1.04]`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
            />
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 rounded-full bg-white/95 py-1 pl-1 pr-3 shadow-sm backdrop-blur-sm">
                <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#1B5E38]/20 bg-white">
                  <Image
                    src={study.logo}
                    alt={`${study.clientName} logo`}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[0.64rem] font-semibold uppercase tracking-[0.06em] text-[#111111]">
                  {study.industry}
                </span>
              </div>
              <span className="rounded-full bg-[#0d3320]/90 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.64rem] font-semibold text-[#4ade80]">
                {study.number}
              </span>
            </div>
          </Link>
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-1.5 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#1B5E38]">
            {study.clientName}
          </div>

          <h3 className="font-[family-name:var(--font-serif)] text-[1.45rem] font-semibold leading-[1.24] text-[#111111]">
            <Link
              href={`/case-studies/${study.slug}`}
              className="transition-colors hover:text-[#1B5E38]"
            >
              {study.projectName}
            </Link>
          </h3>

          <p className="mt-3 text-[0.88rem] leading-[1.7] text-[#6b7280]">
            {study.shortSummary}
          </p>

          {/* Services Provided Chips */}
          <div className="mt-5">
            <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
              Services Provided
            </div>
            <div className="flex flex-wrap gap-1.5">
              {study.servicesProvided.slice(0, 3).map((service) => (
                <span
                  key={service}
                  className="rounded-full bg-[#eaf4ee] px-2.5 py-1 text-[0.72rem] font-semibold text-[#1B5E38]"
                >
                  {service}
                </span>
              ))}
              {study.servicesProvided.length > 3 && (
                <span className="rounded-full bg-[#f4faf6] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#1B5E38]">
                  +{study.servicesProvided.length - 3} more
                </span>
              )}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="mt-4">
            <div className="mb-2 font-[family-name:var(--font-mono)] text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-1.5">
              {study.technologiesUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#e5e7eb] bg-[#f7f8f6] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[0.66rem] text-[#374151]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actual Verified Achievements Preview */}
          <ul className="mt-5 space-y-2 border-t border-[#e5e7eb] pt-4">
            {study.achievements.slice(0, 2).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[0.8rem] leading-[1.55] text-[#374151]"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B5E38]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Footer: Clear External Links + Full Case Study CTA */}
          <div className="mt-auto pt-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {study.links.website && (
                <a
                  href={study.links.website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${study.clientName} Website: ${study.links.website.label}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B5E38]/20 bg-[#f4faf6] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.67rem] font-semibold text-[#1B5E38] transition-colors hover:bg-[#1B5E38] hover:text-white"
                >
                  <Globe className="h-3 w-3 shrink-0" />
                  <span>Website</span>
                  <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-75" />
                </a>
              )}
              {study.links.instagram && (
                <a
                  href={study.links.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${study.clientName} Instagram: ${study.links.instagram.handle}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4922A]/30 bg-[#fdf3e3] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.67rem] font-semibold text-[#b87a22] transition-colors hover:bg-[#D4922A] hover:text-white"
                >
                  <Instagram className="h-3 w-3 shrink-0" />
                  <span>Instagram</span>
                  <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-75" />
                </a>
              )}
            </div>

            <Link
              href={`/case-studies/${study.slug}`}
              className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border-2 border-[#1B5E38] bg-[#1B5E38] px-5 text-[0.86rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.18)] transition-all duration-200 hover:bg-[#133f28]"
            >
              <span>View Full Case Study</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function CaseStudiesSection({
  showHeader = true,
  showFooterCta = true,
}: {
  showHeader?: boolean;
  showFooterCta?: boolean;
}) {
  return (
    <section
      id="case-studies"
      className="bg-[#f4faf6] py-24"
    >
      <div className="mx-auto max-w-[1180px] px-7">
        {showHeader && (
          <Reveal>
            <div className="mx-auto mb-14 max-w-[680px] text-center">
              <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Selected Case Studies &middot; Verified Client Work</span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                Real Projects.{" "}
                <span className="gradient-text">Real Craft.</span>
              </h2>

              <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
                Deep dives into three live client engagements — showing services
                delivered, technologies built, verified project links, and
                tangible digital deliverables.
              </p>
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {CASE_STUDIES.map((study, idx) => (
            <CaseStudyCard key={study.slug} study={study} delay={0.07 * idx} />
          ))}
        </div>

        {showFooterCta && (
          <div className="mt-12 text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-white px-7 py-3 text-[0.9rem] font-semibold text-[#1B5E38] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B5E38] hover:text-white"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
