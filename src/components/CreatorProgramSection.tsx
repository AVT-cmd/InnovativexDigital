"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Sparkles,
  Users,
  Video,
  Briefcase,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const CREATOR_BENEFITS = [
  {
    icon: Sparkles,
    title: "Niche & Positioning",
    copy: "Define a sharp personal brand identity and signature repeatable content format.",
  },
  {
    icon: Briefcase,
    title: "Brand Deals & Monetization",
    copy: "Structured sponsorship frameworks and direct introductions to growth-stage brands.",
  },
  {
    icon: Video,
    title: "Production & Creative Tools",
    copy: "Access editorial systems, scripting workflows, and high-craft editing talent.",
  },
  {
    icon: Users,
    title: "Talent Career Paths",
    copy: "Scouting and mentoring writers, editors, and videographers for long-term careers.",
  },
] as const;

const PLATFORMS = [
  "Instagram",
  "YouTube",
  "LinkedIn",
  "Multi-Platform",
] as const;

export function CreatorProgramSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<string>("Instagram");
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState("");
  const [goals, setGoals] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/creator-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          platform,
          handle,
          niche,
          goals,
          companyUrl,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSuccess({
          referenceId: data.referenceId,
          message: data.message,
        });
        setName("");
        setEmail("");
        setHandle("");
        setNiche("");
        setGoals("");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="creator-program"
      className="relative border-t border-[#111315]/[0.07] bg-[#F7F9F8] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#2DB563]/30 bg-white px-4 py-1.5 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2DB563]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#1E8A49]">
                  Creator Program · Free to Apply
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-[#111315] sm:text-6xl">
                Turn your audience into a{" "}
                <em className="italic text-[#1E8A49]">real business</em>
                <span className="text-[#2DB563]">.</span>
              </h2>

              <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[#52555A] sm:text-lg">
                Designed for micro-influencers, emerging creators, and media
                talent (500 to 500,000+ followers) who want more than one-off
                gigs. Structure monetization, secure brand deals, and scale with
                studio infrastructure.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CREATOR_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.06 * idx}>
                    <div className="h-full rounded-2xl border border-[#111315]/[0.08] bg-white p-6 shadow-sm">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2DB563]/25 bg-[#ECF9F1] text-[#1E8A49]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[#111315]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52555A]">
                        {item.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-[28px] border border-[#111315]/[0.09] bg-white p-7 shadow-[0_18px_50px_rgba(17,19,21,0.06)] sm:p-10">
                <div className="flex items-center justify-between border-b border-[#111315]/[0.08] pb-5">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#111315]">
                      Apply to the Creator Program
                    </h3>
                    <p className="mt-1 text-sm text-[#52555A]">
                      Free to apply · Reviewed within 2 working days
                    </p>
                  </div>
                  <span className="rounded-full border border-[#2DB563]/35 bg-[#ECF9F1] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1E8A49]">
                    Open
                  </span>
                </div>

                {success ? (
                  <div
                    role="status"
                    className="mt-8 rounded-2xl border border-[#2DB563]/35 bg-[#ECF9F1] p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E8A49]" />
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111315]">
                          Application Received
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#52555A]">
                          {success.message}
                        </p>
                        <p className="mt-3 font-mono text-xs font-semibold text-[#1E8A49]">
                          Reference ID: {success.referenceId}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSuccess(null)}
                          className="mt-5 text-xs font-semibold text-[#111315] underline underline-offset-4 hover:text-[#1E8A49]"
                        >
                          Submit another application
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <input
                      type="text"
                      name="companyUrl"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyUrl}
                      onChange={(e) => setCompanyUrl(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="creator-name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="creator-name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={100}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[#111315]/14 bg-[#F7F9F8] px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="creator-email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Email *
                        </label>
                        <input
                          id="creator-email"
                          type="email"
                          required
                          maxLength={254}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full rounded-xl border border-[#111315]/14 bg-[#F7F9F8] px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]">
                        Primary Platform
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PLATFORMS.map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPlatform(p)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              platform === p
                                ? "bg-[#2DB563] font-semibold text-white"
                                : "border border-[#111315]/14 bg-[#F7F9F8] text-[#52555A] hover:text-[#111315]"
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="creator-handle"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Handle or Channel URL *
                        </label>
                        <input
                          id="creator-handle"
                          type="text"
                          required
                          maxLength={160}
                          value={handle}
                          onChange={(e) => setHandle(e.target.value)}
                          placeholder="@yourhandle or URL"
                          className="w-full rounded-xl border border-[#111315]/14 bg-[#F7F9F8] px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="creator-niche"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Content Niche
                        </label>
                        <input
                          id="creator-niche"
                          type="text"
                          maxLength={120}
                          value={niche}
                          onChange={(e) => setNiche(e.target.value)}
                          placeholder="e.g. Tech, Fashion, Food, Fitness"
                          className="w-full rounded-xl border border-[#111315]/14 bg-[#F7F9F8] px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="creator-goals"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                      >
                        What do you want to build next?
                      </label>
                      <textarea
                        id="creator-goals"
                        rows={3}
                        maxLength={1200}
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder="Share your monetization goals, audience focus, or creative role..."
                        className="w-full resize-none rounded-xl border border-[#111315]/14 bg-[#F7F9F8] px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2DB563] px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(45,181,99,0.24)] transition-all duration-300 hover:bg-[#1E8A49] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting Application...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Creator Application</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
