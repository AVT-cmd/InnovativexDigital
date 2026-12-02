import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-b border-[#14171A]/[0.08] bg-[#FCFBF8] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#146C3A]">
                  Services
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#14171A] sm:text-5xl lg:text-[3.75rem]">
                Integrated capabilities built for{" "}
                <span className="italic text-[#146C3A]">lasting momentum</span>
                <span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <p className="text-sm leading-relaxed text-[#52575C] sm:text-base lg:ml-auto lg:max-w-[340px]">
                Every service is delivered as part of a unified growth system—not
                disconnected deliverables.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Premium Editorial List Layout (Avoids Repetitive Cards) */}
        <div className="mt-10 border-t border-[#14171A]/[0.12]">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={0.04 * idx}>
              <div className="group relative grid grid-cols-1 gap-5 border-b border-[#14171A]/[0.1] px-2 py-6 transition-colors duration-300 hover:bg-white sm:px-6 sm:py-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                {/* Animated Emerald Hairline Reveal */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#2DB563] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                {/* Index & Category */}
                <div className="flex items-center gap-4 lg:col-span-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#676767] transition-colors group-hover:text-[#146C3A]">
                    {service.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#676767] lg:hidden">
                    {service.category}
                  </span>
                </div>

                {/* Service Title */}
                <div className="lg:col-span-4">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[#14171A] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <span className="mt-1 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#676767] lg:block">
                    {service.category}
                  </span>
                </div>

                {/* Description + Business Benefit */}
                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-[#52575C] sm:text-[15px]">
                    {service.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#146C3A] sm:text-sm">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#2DB563]">
                      Impact:{" "}
                    </span>
                    {service.benefit}
                  </p>
                </div>

                {/* Learn More Link */}
                <div className="flex lg:col-span-2 lg:justify-end">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#14171A]/14 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#14171A] transition-all duration-300 group-hover:border-[#146C3A] group-hover:bg-[#146C3A] group-hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
