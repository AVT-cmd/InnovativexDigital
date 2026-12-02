import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const PARTNER_SLOTS = [
  { label: "Client Logo 01", sector: "Healthcare" },
  { label: "Client Logo 02", sector: "Food & Beverage" },
  { label: "Client Logo 03", sector: "Fashion & Retail" },
  { label: "Client Logo 04", sector: "D2C & E-Commerce" },
  { label: "Client Logo 05", sector: "Hospitality" },
  { label: "Client Logo 06", sector: "Tech & Services" },
] as const;

export function BrandLogosSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#111315]/[0.07] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Brands That Chose to Tell{" "}
              <span className="block text-[#1E8A49]">Better Stories</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52555A]">
              From startups to established names — they came with a need to
              grow. We delivered.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Logo Cards Row */}
        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNER_SLOTS.map((slot, idx) => (
            <Reveal key={slot.label} delay={0.04 * idx}>
              <Tilt3DCard maxTilt={10} glareOpacity={0.28} className="rounded-2xl">
                <div className="group flex h-[140px] flex-col items-center justify-center rounded-2xl border border-[#111315]/[0.09] bg-white p-5 text-center shadow-sm transition-all duration-300 hover:border-[#1E8A49] hover:shadow-[0_16px_36px_rgba(30,138,73,0.14)]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4FAF6] font-[family-name:var(--font-display)] text-xs font-bold text-[#1E8A49]">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111315]">
                    {slot.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#676767]">
                    {slot.sector}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
