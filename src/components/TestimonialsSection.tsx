import { Building2, Sparkles, Stethoscope, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const REVIEW_SLOTS = [
  {
    quote:
      "Placeholder for verified healthcare client review — replace with real client feedback on content strategy, SEO visibility, and appointment growth.",
    author: "Verified Client · Slot 01",
    role: "Healthcare & Wellness Partner",
    icon: Stethoscope,
    iconBg: "bg-[#E8F1FE]",
    iconColor: "text-[#2563EB]",
  },
  {
    quote:
      "Placeholder for verified hospitality & F&B client review — replace with real client feedback on reels production, local reach, and footfall.",
    author: "Verified Client · Slot 02",
    role: "Food & Beverage Brand",
    icon: Utensils,
    iconBg: "bg-[#FEF6DC]",
    iconColor: "text-[#D97706]",
  },
  {
    quote:
      "Placeholder for verified fashion & D2C client review — replace with real client feedback on brand identity, social campaigns, and orders.",
    author: "Verified Client · Slot 03",
    role: "Fashion & D2C Founder",
    icon: Sparkles,
    iconBg: "bg-[#FCE7F3]",
    iconColor: "text-[#DB2777]",
  },
  {
    quote:
      "Placeholder for verified enterprise & web client review — replace with real client feedback on website performance, Google Ads, and lead quality.",
    author: "Verified Client · Slot 04",
    role: "Enterprise Growth Partner",
    icon: Building2,
    iconBg: "bg-[#EAF7EF]",
    iconColor: "text-[#1E8A49]",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section className="relative border-t border-[#111315]/[0.06] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-[#111315] sm:text-5xl">
              The Results Speak <span className="text-[#1D6F42]">For</span>{" "}
              <span className="block text-[#1D6F42]">Themselves</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Real words from brands, creators, and talent who&apos;ve worked
              with Innovate X Digital.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEW_SLOTS.map((item, idx) => {
            const Icon = item.icon;
            const isHighlighted = idx === 3;
            return (
              <Reveal key={item.author} delay={0.05 * idx}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-2xl">
                  <div
                    className={`flex h-full flex-col justify-between rounded-2xl bg-white p-7 shadow-sm transition-all duration-300 ${
                      isHighlighted
                        ? "border-[1.5px] border-[#1D6F42] shadow-[0_18px_40px_rgba(29,111,66,0.12)]"
                        : "border border-[#E5EAE7] hover:border-[#1D6F42] hover:shadow-[0_18px_40px_rgba(29,111,66,0.1)]"
                    }`}
                  >
                    <div>
                      <div
                        aria-label="5 out of 5 stars"
                        className="flex items-center gap-0.5 text-sm tracking-wide text-[#D97706]"
                      >
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                        <span>&#9733;</span>
                      </div>
                      <p className="mt-4 text-sm italic leading-relaxed text-[#475569]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 pt-4">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.iconBg} ${item.iconColor}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111315]">
                          {item.author}
                        </p>
                        <p className="text-xs text-[#64748B]">{item.role}</p>
                      </div>
                    </div>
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
