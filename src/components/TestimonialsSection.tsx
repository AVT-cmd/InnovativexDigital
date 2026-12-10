import { Building2, Sparkles, Stethoscope, Utensils } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const REVIEW_SLOTS = [
  {
    quote:
      "Placeholder for verified healthcare client testimonial — replace with real client feedback on content strategy, SEO rankings, and clinic bookings.",
    author: "Verified Partner · Slot 01",
    role: "Healthcare & Clinic Brand",
    icon: Stethoscope,
    iconBg: "bg-[#dbeafe]",
    iconColor: "text-[#2563EB]",
  },
  {
    quote:
      "Placeholder for verified restaurant & F&B client testimonial — replace with real feedback on short-form reels, storytelling, and local reach.",
    author: "Verified Partner · Slot 02",
    role: "Food & Beverage Hospitality",
    icon: Utensils,
    iconBg: "bg-[#fef3c7]",
    iconColor: "text-[#D4922A]",
  },
  {
    quote:
      "Placeholder for verified fashion & D2C brand review — replace with real feedback on identity design, social campaigns, and conversions.",
    author: "Verified Partner · Slot 03",
    role: "Women's Fashion & D2C",
    icon: Sparkles,
    iconBg: "bg-[#fce7f3]",
    iconColor: "text-[#DB2777]",
  },
  {
    quote:
      "Placeholder for verified web & performance review — replace with real feedback on Next.js flagship speed, Google Ads, and qualified leads.",
    author: "Verified Partner · Slot 04",
    role: "Enterprise & Growth Partner",
    icon: Building2,
    iconBg: "bg-[#f0fdf4]",
    iconColor: "text-[#1B5E38]",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>What They Say</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              The Results Speak{" "}
              <span className="gradient-text">For Themselves</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Real words from brands, creators, and talent who&apos;ve worked
              with Innovate X Digital.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Marquee Testimonial Cards Matching Narrativex */}
      <div className="relative mt-14 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-28 before:bg-gradient-to-r before:from-white before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-28 after:bg-gradient-to-l after:from-white after:to-transparent">
        <div className="animate-testimonials flex w-max gap-[22px] hover:[animation-play-state:paused]">
          {[...REVIEW_SLOTS, ...REVIEW_SLOTS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.author}-${idx}`}
                className="flex min-w-[360px] max-w-[360px] shrink-0 flex-col rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-white px-7 py-8 transition-all duration-200 hover:border-[#1B5E38] hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)]"
              >
                <div className="mb-3.5 text-[0.82rem] text-[#D4922A]">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="mb-6 flex-grow text-[0.93rem] italic leading-[1.82] text-[#444444]">
                  {item.quote}
                </p>
                <div className="mt-auto flex items-center gap-3">
                  <div
                    className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full ${item.iconBg} ${item.iconColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[0.9rem] font-bold text-[#111111]">
                      {item.author}
                    </div>
                    <div className="text-[0.75rem] text-[#6b7280]">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
