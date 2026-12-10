import Link from "next/link";
import { Clapperboard, Sparkles, Stethoscope, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const NARRATIVEX_INDUSTRIES = [
  {
    id: "healthcare",
    name: "Healthcare & Doctors",
    description:
      "Building trust through medically credible, patient-first content for clinics, hospitals, and personal medical brands.",
    bullets: [
      "Personal brand building",
      "Patient education content",
      "Search & clinic growth strategy",
    ],
    icon: Stethoscope,
    iconBg: "bg-[#dbeafe]",
    iconColor: "text-[#2563EB]",
  },
  {
    id: "food-beverage",
    name: "Food & Beverage",
    description:
      "Turning restaurants, cloud kitchens, and food brands into craveable content destinations that fill tables and drive orders.",
    bullets: [
      "Reel & video production",
      "Brand storytelling",
      "Social media growth",
    ],
    icon: Utensils,
    iconBg: "bg-[#fef3c7]",
    iconColor: "text-[#D4922A]",
  },
  {
    id: "women-fashion",
    name: "Women & Fashion",
    description:
      "Creating aspirational yet authentic content for boutiques, designers, and fashion labels that converts scroll into sales.",
    bullets: [
      "Lookbook & reel content",
      "Brand identity",
      "Performance & creator strategy",
    ],
    icon: Sparkles,
    iconBg: "bg-[#fce7f3]",
    iconColor: "text-[#DB2777]",
  },
  {
    id: "talent-creators",
    name: "Talent & Creator Management",
    description:
      "Launching and scaling creators from follower counts to full businesses — with monetisation, brand deals, and personal brand strategy.",
    bullets: [
      "Creator monetisation",
      "Brand partnerships",
      "Audience growth",
    ],
    icon: Clapperboard,
    iconBg: "bg-[#f0fdf4]",
    iconColor: "text-[#1B5E38]",
  },
] as const;

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-24">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-14 max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Where We Specialise</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Industries We <span className="gradient-text">Serve</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              We don&apos;t spread thin across every vertical. We go narrow and
              deep — where story-led content drives real commercial outcomes.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NARRATIVEX_INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.id} delay={0.07 * idx}>
                <div className="flex h-full flex-col gap-3.5 rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-7 pb-8 pt-9 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-[14px] ${industry.iconBg} ${industry.iconColor}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-[1.1rem] font-bold leading-[1.3] text-[#111111]">
                    {industry.name}
                  </h3>

                  <p className="text-[0.88rem] leading-[1.7] text-[#6b7280]">
                    {industry.description}
                  </p>

                  <ul className="mt-auto flex flex-col gap-2 pt-2">
                    {industry.bullets.map((b) => (
                      <li
                        key={b}
                        className="relative pl-[18px] text-[0.82rem] font-semibold text-[#1B5E38]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 font-normal text-[#1B5E38]"
                        >
                          &rarr;
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-13 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b87a22]"
          >
            Book a Free Strategy Call &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
