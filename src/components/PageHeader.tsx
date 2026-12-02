import { Reveal } from "@/components/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix?: string;
  description: string;
}

export function PageHeader({
  eyebrow,
  titlePrefix,
  titleItalic,
  titleSuffix = "",
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#14171A]/[0.08] bg-[#FCFBF8] pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(45, 181, 99, 0.11) 0%, rgba(252, 251, 248, 0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_25%,transparent_100%)]"
      />

      {/* Ambient Floating 3D Orbital Rings (Desktop Decorative Depth) */}
      <div
        aria-hidden="true"
        className="perspective-stage pointer-events-none absolute -right-12 top-16 hidden h-[300px] w-[300px] items-center justify-center opacity-70 lg:flex"
      >
        <div className="animate-float-slow preserve-3d relative h-56 w-56">
          <div className="animate-orbit-spin absolute inset-0 rounded-full border border-[#2DB563]/35">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#2DB563]" />
          </div>
          <div className="animate-orbit-spin-reverse absolute inset-6 rounded-full border border-[#14171A]/12" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2DB563]/30 bg-[#EAF7EF] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2DB563]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#146C3A]">
              {eyebrow}
            </span>
          </div>

          <h1 className="max-w-[920px] font-[family-name:var(--font-serif)] text-5xl font-bold leading-[1.03] tracking-[-0.02em] text-[#14171A] sm:text-6xl lg:text-[4.75rem]">
            {titlePrefix}{" "}
            <em className="italic text-[#146C3A]">{titleItalic}</em>
            {titleSuffix ? ` ${titleSuffix}` : ""}
            <span className="text-[#2DB563]">.</span>
          </h1>

          <p className="mt-6 max-w-[660px] text-base leading-relaxed text-[#52575C] sm:text-lg md:text-xl">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
