import { ArrowUpRight, Building2, Clapperboard, Stethoscope, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StrategyCallButton } from "@/components/StrategyCallContext";
import { ALL_INDUSTRIES } from "@/lib/site-data";

const FEATURED_INDUSTRIES = [
  {
    id: "healthcare",
    name: "Healthcare & Doctors",
    description:
      "Building trust through medically credible content, clinic websites, and doctor personal branding — including dermatology and home care brands.",
    bullets: [
      "Doctor personal branding",
      "Clinic websites & Local SEO",
      "Patient education reels",
    ],
    icon: Stethoscope,
    iconBg: "bg-[#dbeafe]",
    iconColor: "text-[#2563EB]",
  },
  {
    id: "food-beverage",
    name: "Restaurants, Cafes & Food",
    description:
      "Turning restaurants, cafes, dhabas, caterers, and D2C superfood brands into high-demand destinations online and offline.",
    bullets: [
      "Reel & commercial shoots",
      "E-commerce & menu flagships",
      "Instagram & local reach",
    ],
    icon: Utensils,
    iconBg: "bg-[#fef3c7]",
    iconColor: "text-[#D4922A]",
  },
  {
    id: "hospitality-real-estate",
    name: "Events, Hospitality & Real Estate",
    description:
      "Scaling convention resorts, luxury event venues, real estate developers, and construction firms with high-intent lead generation.",
    bullets: [
      "Performance lead campaigns",
      "Venue & property showcases",
      "CRM & WhatsApp automation",
    ],
    icon: Building2,
    iconBg: "bg-[#fce7f3]",
    iconColor: "text-[#DB2777]",
  },
  {
    id: "personal-brands",
    name: "Personal Brands, Music & Creators",
    description:
      "Positioning founders, CEOs, musicians, bands, coaches, and influencers as category authorities with unmistakable digital presence.",
    bullets: [
      "LinkedIn & Instagram growth",
      "Artist & executive websites",
      "PR, podcasts & thought leadership",
    ],
    icon: Clapperboard,
    iconBg: "bg-[#f0fdf4]",
    iconColor: "text-[#1B5E38]",
  },
] as const;

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-8 max-w-[660px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Cross-Sector Experience</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              15 Industries We <span className="gradient-text">Serve</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Each sector buys differently. Our playbooks adapt messaging,
              channel mix, and conversion flows across clinics, food brands,
              venues, artists, and B2B teams.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.id} delay={0.07 * idx}>
                <div className="group flex h-full flex-col gap-3.5 rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-7 pb-8 pt-9 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:shadow-[0_12px_36px_rgba(0,0,0,0.09)]">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-[14px] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${industry.iconBg} ${industry.iconColor}`}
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

        {/* Complete 15 Official Industries Strip */}
        <Reveal delay={0.15}>
          <div className="mt-7 rounded-[22px] border border-[#e5e7eb] bg-[#f7f8f6] p-5 sm:p-7">
            <div className="mb-4 text-center font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              Select Your Industry to Book a Tailored Call
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {ALL_INDUSTRIES.map((ind) => (
                <StrategyCallButton
                  key={ind.code}
                  topic={`${ind.name} Growth Strategy`}
                  className="group/chip inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#e5e7eb] bg-white px-3.5 py-1.5 text-[0.8rem] font-medium text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E38] hover:bg-[#1B5E38] hover:text-white hover:shadow-[0_6px_16px_rgba(27,94,56,0.18)]"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold text-[#1B5E38] transition-colors group-hover/chip:text-[#4ade80]">
                    {ind.code}
                  </span>
                  <span>{ind.name}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 -ml-1 transition-all duration-200 group-hover/chip:ml-0 group-hover/chip:opacity-100" />
                </StrategyCallButton>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 text-center">
          <StrategyCallButton
            topic="Industry Growth Strategy"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b87a22]"
          >
            Book a Free Strategy Call &rarr;
          </StrategyCallButton>
        </div>
      </div>
    </section>
  );
}
