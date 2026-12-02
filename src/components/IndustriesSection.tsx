import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-b border-[#14171A]/[0.08] bg-[#F4F3EE] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#146C3A]">
                  Industries
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#14171A] sm:text-5xl lg:text-[3.75rem]">
                Tailored growth for{" "}
                <span className="italic text-[#146C3A]">
                  every stage of business
                </span>
                <span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <p className="text-sm leading-relaxed text-[#52575C] sm:text-base lg:ml-auto lg:max-w-[350px]">
                Focused digital frameworks calibrated for the distinct buying
                cycles and growth goals of Innovate X Digital&apos;s clients.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Original 2x2 Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {INDUSTRIES.map((industry, idx) => (
            <Reveal key={industry.id} delay={0.06 * idx}>
              <Tilt3DCard maxTilt={7} className="rounded-3xl">
                <Link
                  href="/#contact"
                  className="group flex h-full flex-col justify-between rounded-3xl border border-[#14171A]/[0.09] bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#2DB563]/60 hover:shadow-[0_22px_54px_rgba(20,23,26,0.09)] sm:p-10"
                >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#2DB563]">
                      {industry.code} · {industry.focus}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#676767] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#146C3A]" />
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[#14171A]">
                    {industry.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#52575C] sm:text-[15px]">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-[#14171A]/[0.07] pt-5">
                  {industry.relevantServices.map((svc) => (
                    <span
                      key={svc}
                      className="rounded-full border border-[#14171A]/[0.09] bg-[#FCFBF8] px-3 py-1 text-xs font-medium text-[#52575C] transition-colors group-hover:border-[#2DB563]/40 group-hover:bg-[#EAF7EF] group-hover:text-[#146C3A]"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </Link>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
