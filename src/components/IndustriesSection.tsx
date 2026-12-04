import Link from "next/link";
import { Clapperboard, Sparkles, Stethoscope, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const NARRATIVEX_INDUSTRIES = [
  {
    id: "healthcare",
    name: "Healthcare & Doctors",
    description:
      "Building trust through medically credible content, local search visibility, and patient-first digital presence.",
    icon: Stethoscope,
    iconBg: "bg-[#DCEBFE]",
    iconColor: "text-[#2563EB]",
  },
  {
    id: "food-beverage",
    name: "Food & Beverage",
    description:
      "Turning restaurants, cloud kitchens, and hospitality brands into scroll-stopping local favourites.",
    icon: Utensils,
    iconBg: "bg-[#FEF3C7]",
    iconColor: "text-[#D97706]",
  },
  {
    id: "women-fashion",
    name: "Women & Fashion",
    description:
      "Creating aspirational yet high-converting brand identity, reels, and D2C campaigns that sell.",
    icon: Sparkles,
    iconBg: "bg-[#FCE7F3]",
    iconColor: "text-[#DB2777]",
  },
  {
    id: "talent-creators",
    name: "Talent & Creator Management",
    description:
      "Helping emerging creators, editors, and on-camera talent build sustainable personal brands and monetization.",
    icon: Clapperboard,
    iconBg: "bg-[#E6F7EC]",
    iconColor: "text-[#1D6F42]",
  },
] as const;

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-t border-[#111315]/[0.06] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D6F42]">
                Where We Specialise
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Industries We <span className="text-[#1D6F42]">Serve</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              We don&apos;t spread thin across every vertical. We go narrow and
              deep — where story-led content drives real commercial outcomes.
            </p>
          </div>
        </Reveal>

        {/* Exact 4-Column Pastel-Icon Card Grid Matching Narrativex Screenshot */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NARRATIVEX_INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.id} delay={0.05 * idx}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-2xl">
                  <Link
                    href="/contact"
                    className="group flex h-full flex-col rounded-2xl border border-[#E5EAE7] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#1D6F42] hover:shadow-[0_18px_40px_rgba(29,111,66,0.1)]"
                  >
                    <span
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${industry.iconBg} ${industry.iconColor}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>

                    <h3 className="mt-6 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.01em] text-[#111315] transition-colors group-hover:text-[#1D6F42]">
                      {industry.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {industry.description}
                    </p>
                  </Link>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
