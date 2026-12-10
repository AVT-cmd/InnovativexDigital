import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <main
        id="main-content"
        className="flex min-h-[78vh] flex-col items-center justify-center bg-[#0d3320] px-6 pb-24 pt-36 text-center text-white"
      >
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-[#4ade80]">
          Error 404
        </span>
        <h1 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-tight text-white">
          Page Not <em className="italic text-[#D4922A]">Found</em>
        </h1>
        <p className="mt-4 max-w-[460px] text-base leading-relaxed text-white/70">
          The page you&apos;re looking for may have moved or no longer exists.
          Explore our services, client portfolio, or reach out directly.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#b87a22]"
          >
            Back to Homepage &rarr;
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20"
          >
            Our Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-white/25 bg-transparent px-7 py-3 text-sm font-semibold text-white/85 transition-all hover:bg-white/10 hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
