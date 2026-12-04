import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Magnet,
  Palette,
  Search,
  Share2,
  TrendingUp,
} from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const SERVICE_STYLES = [
  { icon: Search, bg: "bg-[#EAF7EF]", color: "text-[#1D6F42]" },
  { icon: TrendingUp, bg: "bg-[#E0EDFF]", color: "text-[#2563EB]" },
  { icon: Share2, bg: "bg-[#FCE7F3]", color: "text-[#DB2777]" },
  { icon: Globe, bg: "bg-[#FEF3C7]", color: "text-[#D97706]" },
  { icon: Palette, bg: "bg-[#EDE9FE]", color: "text-[#7C3AED]" },
  { icon: Magnet, bg: "bg-[#E0F2FE]", color: "text-[#0284C7]" },
] as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-[#111315]/[0.06] bg-[#F4FAF6]/75 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D6F42]">
                Our Services
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Everything Your Brand Needs To{" "}
              <span className="text-[#1D6F42]">Grow</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              Connected content, search, paid media, and web engineering —
              delivered as one disciplined growth engine.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const style = SERVICE_STYLES[idx % SERVICE_STYLES.length];
            const Icon = style.icon;
            return (
              <Reveal key={service.id} delay={0.05 * idx}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-2xl">
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5EAE7] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#1D6F42] hover:shadow-[0_18px_40px_rgba(29,111,66,0.1)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${style.bg} ${style.color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#94A3B8]">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[#111315]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#111315]/[0.06] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-[#F4FAF6] px-2.5 py-1 text-[11px] font-medium text-[#1D6F42]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-11 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D6F42] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(29,111,66,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#155733]"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
