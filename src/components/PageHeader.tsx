import Link from "next/link";

interface PageHeaderProps {
  breadcrumb: string;
  titlePrefix: string;
  titleItalic: string;
  titleBreak?: boolean;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  showWave?: boolean;
}

export function PageHeader({
  breadcrumb,
  titlePrefix,
  titleItalic,
  titleBreak = false,
  description,
  ctaLabel,
  ctaHref,
  showWave = true,
}: PageHeaderProps) {
  return (
    <div
      className="relative overflow-hidden pb-[72px] pt-[136px]"
      style={{
        background:
          "linear-gradient(145deg, #133f28 0%, #1B5E38 60%, #2d9e5f 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(212,146,42,0.12) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.05) 0%, transparent 40%)",
        }}
      />

      <div className="relative z-[1] mx-auto max-w-[1180px] px-7">
        <div className="mb-5 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[0.76rem] tracking-[0.04em] text-white/50">
          <Link href="/" className="text-white/50 transition-colors hover:text-white/90">
            Home
          </Link>
          <span className="text-white/35">/</span>
          <span className="text-white/85">{breadcrumb}</span>
        </div>

        <h1 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,5.5vw,4.2rem)] font-semibold leading-[1.14] text-white">
          {titlePrefix}
          {titleBreak ? <br /> : " "}
          <em className="italic">{titleItalic}</em>
        </h1>

        <p className="mt-4 max-w-[560px] text-[1.05rem] leading-[1.75] text-white/75">
          {description}
        </p>

        {ctaLabel && ctaHref && (
          <a
            href={ctaHref}
            className="mt-7 inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b87a22]"
          >
            {ctaLabel}
          </a>
        )}
      </div>

      {showWave && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px inset-x-0 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            preserveAspectRatio="none"
            className="h-12 w-full md:h-14"
          >
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,56 L0,56 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
