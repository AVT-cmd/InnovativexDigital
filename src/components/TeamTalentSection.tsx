import Link from "next/link";
import { User } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TEAM_TALENT_SLOTS = [
  {
    name: "Creative Lead · Slot 01",
    role: "Video Editor & Motion Specialist",
    tag: "Content Studio",
    featured: false,
  },
  {
    name: "Founder & Strategy · Slot 02",
    role: "Brand Growth & Performance Lead",
    tag: "Leadership",
    featured: true,
  },
  {
    name: "Production Lead · Slot 03",
    role: "Cinematographer & Creator Mentor",
    tag: "Production",
    featured: false,
  },
] as const;

export function TeamTalentSection() {
  return (
    <section
      id="team"
      className="relative border-t border-[#111315]/[0.06] bg-[#F4FAF6]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-[740px] text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D6F42]">
                Talent We&apos;ve Helped Launch
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold tracking-[-0.02em] text-[#111315] sm:text-5xl">
              Real People, Real <span className="text-[#1D6F42]">Growth</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              Creators, writers, editors, and camera professionals who took the
              leap — and built something real.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-center gap-6 md:grid-cols-3">
          {TEAM_TALENT_SLOTS.map((person, idx) => (
            <Reveal key={person.name} delay={0.07 * idx}>
              <div
                className={`overflow-hidden rounded-3xl bg-white transition-all duration-300 ${
                  person.featured
                    ? "border-[1.5px] border-[#1D6F42] shadow-[0_24px_60px_rgba(29,111,66,0.14)] md:-my-4"
                    : "border border-[#E5EAE7] opacity-90 shadow-sm hover:border-[#1D6F42]/60 hover:opacity-100"
                }`}
              >
                <div className="relative flex aspect-[4/4] w-full flex-col items-center justify-center bg-gradient-to-b from-[#F4FAF6] to-[#EAF7EF] p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#1D6F42] shadow-sm">
                    <User className="h-9 w-9" />
                  </div>
                  <span className="mt-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1D6F42]">
                    {person.tag}
                  </span>
                  <p className="mt-2 text-xs text-[#6B7280]">
                    Replace with team / talent portrait
                  </p>
                </div>

                <div className="p-6 text-center">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111315]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">{person.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1D6F42]/35 bg-white px-6 py-3 text-sm font-semibold text-[#1D6F42] transition-all hover:bg-[#1D6F42] hover:text-white"
          >
            <span>Join Our Team &amp; Talent Roster</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
