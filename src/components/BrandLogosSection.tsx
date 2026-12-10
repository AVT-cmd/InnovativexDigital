import { Reveal } from "@/components/Reveal";

const PARTNER_SLOTS = [
  { label: "Healthcare Partner · 01", sector: "Clinics & Hospitals" },
  { label: "Food & Dining · 02", sector: "Restaurants & Cloud Kitchens" },
  { label: "Women & Fashion · 03", sector: "Boutiques & D2C Labels" },
  { label: "Consumer Tech · 04", sector: "SaaS & Web Flagships" },
  { label: "Regional Retail · 05", sector: "Multi-City Franchises" },
  { label: "Creator Collective · 06", sector: "Digital Talent" },
] as const;

export function BrandLogosSection() {
  return (
    <section id="clients-home" className="overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Trusted By</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Brands That Chose to Tell{" "}
              <span className="gradient-text">Better Stories</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              From startups to established names — they came with a need to
              grow. We delivered.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Scrolling Client Box Marquee Matching Narrativex */}
      <div className="relative overflow-hidden pt-2.5 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-24 before:bg-gradient-to-r before:from-white before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-24 after:bg-gradient-to-l after:from-white after:to-transparent">
        <div className="animate-clients flex w-max gap-[18px] hover:[animation-play-state:paused]">
          {[...PARTNER_SLOTS, ...PARTNER_SLOTS].map((slot, idx) => (
            <div
              key={`${slot.label}-${idx}`}
              className="flex h-[120px] min-w-[215px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#e5e7eb] bg-white px-5 py-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf4ee] font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38]">
                0{(idx % PARTNER_SLOTS.length) + 1}
              </span>
              <div className="text-[0.8rem] font-semibold leading-tight text-[#111111]">
                {slot.label}
              </div>
              <div className="text-[0.68rem] text-[#6b7280]">{slot.sector}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
