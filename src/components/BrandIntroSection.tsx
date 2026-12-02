import { Reveal } from "@/components/Reveal";

const STORY_CHAPTERS = [
  {
    number: "01",
    label: "Who We Are",
    title: "A focused digital agency built for clarity and craft",
    copy: "Innovate X Digital is a Hyderabad-based digital marketing and web design agency uniting strategic thinkers, designers, and performance marketers under one roof.",
  },
  {
    number: "02",
    label: "What We Do",
    title: "Connected search, creative, and web execution",
    copy: "We align SEO, Google and YouTube Ads, social media marketing, brand identity, and modern websites so every channel reinforces the next instead of working in silos.",
  },
  {
    number: "03",
    label: "Who We Help",
    title: "Startups, growing businesses, and established enterprises",
    copy: "Whether launching a new category flagship or scaling an established lead pipeline, we partner with teams that treat digital presence as a core growth driver.",
  },
  {
    number: "04",
    label: "Why Our Approach Differs",
    title: "Research before creative, outcomes over vanity metrics",
    copy: "We avoid cookie-cutter packages. Every engagement starts with market intent and conversion reality—ensuring design quality translates directly into commercial momentum.",
  },
] as const;

export function BrandIntroSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#14171A]/[0.08] bg-[#F4F3EE] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Asymmetric Editorial Top Block */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1.5px] w-7 bg-[#2DB563]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#146C3A]">
                  Brand Story
                </span>
              </div>
              <h2 className="mt-5 font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#14171A] sm:text-5xl">
                Strategy with taste.{" "}
                <span className="italic text-[#146C3A]">
                  Execution with discipline
                </span>
                <span className="text-[#2DB563]">.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#14171A]/[0.1] border-t border-[#14171A]/[0.1]">
              {STORY_CHAPTERS.map((chapter, idx) => (
                <Reveal key={chapter.number} delay={0.05 * idx}>
                  <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#2DB563]">
                        {chapter.number}
                      </span>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#676767]">
                        {chapter.label}
                      </p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.015em] text-[#14171A] sm:text-2xl">
                        {chapter.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#52575C] sm:text-base">
                        {chapter.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
