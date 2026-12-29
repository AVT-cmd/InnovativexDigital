import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clapperboard,
  Landmark,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StrategyCallButton } from "@/components/StrategyCallContext";
import { AUDIENCE_SEGMENTS, type AudienceSegment } from "@/lib/pricing-data";

const AUDIENCE_STYLES: Record<
  AudienceSegment["id"],
  {
    icon: typeof Building2;
    bg: string;
    color: string;
    borderHover: string;
  }
> = {
  businesses: {
    icon: Building2,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
    borderHover: "hover:border-[#1B5E38]",
  },
  politicians: {
    icon: Landmark,
    bg: "bg-[#fdf3e3]",
    color: "text-[#b87a22]",
    borderHover: "hover:border-[#D4922A]",
  },
  creators: {
    icon: Clapperboard,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
    borderHover: "hover:border-[#2563EB]",
  },
  "job-seekers": {
    icon: Briefcase,
    bg: "bg-[#f3e8ff]",
    color: "text-[#7C3AED]",
    borderHover: "hover:border-[#7C3AED]",
  },
};

export function WhoWeHelpSection() {
  return (
    <section id="who-we-help" className="bg-[#f7f8f6] py-24">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-14 max-w-[680px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Tailored Growth Tracks</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Who We <span className="gradient-text">Help</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Different goals demand different playbooks. Choose the track built
              around your stage — from customer acquisition and public trust to
              creator partnerships and studio careers.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_SEGMENTS.map((segment, idx) => {
            const style = AUDIENCE_STYLES[segment.id];
            const Icon = style.icon;
            return (
              <Reveal key={segment.id} delay={0.06 * idx}>
                <div
                  className={`flex h-full flex-col rounded-[22px] border-[1.5px] border-[#e5e7eb] bg-white p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(0,0,0,0.08)] ${style.borderHover}`}
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${style.bg} ${style.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="font-[family-name:var(--font-mono)] text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-[#6b7280]">
                    {segment.subtitle}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-serif)] text-[1.55rem] font-semibold leading-tight text-[#111111]">
                    {segment.title}
                  </h3>

                  <p className="mt-3 text-[0.87rem] leading-[1.7] text-[#6b7280]">
                    {segment.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#e5e7eb] pt-4">
                    {segment.services.map((svc) => (
                      <li
                        key={svc}
                        className="relative pl-4 text-[0.8rem] font-medium text-[#111111]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 text-[#1B5E38]"
                        >
                          &rarr;
                        </span>
                        {svc}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-2 pt-6">
                    <Link
                      href={segment.primaryCta.href}
                      className="flex w-full items-center justify-center gap-1.5 rounded-[10px] border-2 border-[#1B5E38] bg-[#1B5E38] px-4 py-2.5 text-[0.82rem] font-semibold text-white transition hover:bg-[#133f28]"
                    >
                      <span>{segment.primaryCta.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {segment.secondaryCta.kind === "booking" ? (
                      <StrategyCallButton
                        topic={segment.secondaryCta.topic}
                        className="flex w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#e5e7eb] bg-[#f7f8f6] px-4 py-2 text-[0.8rem] font-semibold text-[#111111] transition hover:border-[#D4922A] hover:bg-[#fdf3e3] hover:text-[#b87a22]"
                      >
                        <span>{segment.secondaryCta.label}</span>
                      </StrategyCallButton>
                    ) : (
                      <Link
                        href={segment.secondaryCta.href}
                        className="flex w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#e5e7eb] bg-[#f7f8f6] px-4 py-2 text-[0.8rem] font-semibold text-[#111111] transition hover:border-[#1B5E38] hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
                      >
                        <span>{segment.secondaryCta.label}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
