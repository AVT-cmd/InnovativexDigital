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
    <section className="relative overflow-hidden border-t border-[#111315]/[0.06] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Brands That Chose to Tell{" "}
              <span className="block text-[#1D6F42]">Better Stories</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              From startups to established names — they came with a need to
              grow. We delivered.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Logo Cards Row Matching Narrativex Screenshot */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNER_SLOTS.map((slot, idx) => {
            const isHighlighted = idx === 4;
            return (
              <Reveal key={slot.label} delay={0.04 * idx}>
                <Tilt3DCard maxTilt={8} glareOpacity={0.22} className="rounded-2xl">
                  <div
                    className={`group flex h-[152px] flex-col items-center justify-center rounded-2xl p-5 text-center shadow-sm transition-all duration-300 ${
                      isHighlighted
                        ? "border-[1.5px] border-[#1D6F42] bg-[#F4FAF6]/65 shadow-[0_14px_32px_rgba(29,111,66,0.12)]"
                        : "border border-[#E5EAE7] bg-white hover:border-[#1D6F42] hover:bg-[#F4FAF6]/40 hover:shadow-[0_16px_36px_rgba(29,111,66,0.12)]"
                    }`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF7EF] font-[family-name:var(--font-display)] text-xs font-bold text-[#1D6F42]">
                      0{idx + 1}
                    </span>
                    <p className="mt-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111315]">
                      {slot.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      {slot.sector}
                    </p>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
