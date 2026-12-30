import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { CLIENTS } from "@/lib/site-data";

export function BrandLogosSection() {
  return (
    <section id="our-clients" className="overflow-hidden bg-white pb-12 pt-4 sm:pb-14 sm:pt-6">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-8 max-w-[680px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>We Made Brands &middot; 180+ Happy Clients</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Brands We&apos;ve{" "}
              <span className="gradient-text">Worked With</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Healthcare clinics, food and D2C brands, event venues, musicians,
              and local enterprises across Hyderabad and India.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Infinite Marquee of Client Logos & Names */}
      <div className="relative overflow-hidden py-3 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-20 before:bg-gradient-to-r before:from-white before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-20 after:bg-gradient-to-l after:from-white after:to-transparent sm:before:w-28 sm:after:w-28">
        <div className="animate-clients flex w-max gap-[18px] hover:[animation-play-state:paused]">
          {[...CLIENTS, ...CLIENTS].map((client, idx) => (
            <div
              key={`${client.id}-marquee-${idx}`}
              className="flex h-[126px] min-w-[215px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white px-5 py-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:shadow-[0_4px_18px_rgba(27,94,56,0.08)]"
            >
              <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#1B5E38]/20 bg-white shadow-sm">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="line-clamp-1 text-[0.84rem] font-bold leading-tight text-[#111111]">
                {client.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
