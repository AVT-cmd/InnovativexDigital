"use client";

import { useState, type FormEvent } from "react";
import { Check, Instagram, Loader2, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const AUDIT_CATEGORIES = [
  "Food, Cafe & Restaurant",
  "Healthcare & Doctor / Clinic",
  "Real Estate & Construction",
  "Events, Venues & Hospitality",
  "Fashion, Lifestyle & D2C",
  "Personal Brand / Founder / CEO",
  "Politician / Public Leader",
  "Content Creator / Artist",
  "Auto, Solar & Local Services",
  "Education / Coaching / Startup",
  "Other Business Category",
] as const;

export function InstagramAuditSection() {
  const [instagramProfile, setInstagramProfile] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessCategory, setBusinessCategory] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    handle: string;
    profileUrl: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/instagram-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instagramProfile,
          name,
          email,
          businessCategory,
          companyWebsite,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your audit request.");
      } else {
        setSuccess({
          referenceId: data.referenceId,
          handle: data.handle,
          profileUrl: data.profileUrl,
          message: data.message,
        });
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="instagram-audit" className="bg-[#f4faf6] py-12 sm:py-14">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border-[1.5px] border-[#e5e7eb] shadow-[0_24px_70px_rgba(13,51,32,0.12)] lg:grid-cols-[1.05fr_1.15fr]">
            {/* Left Dark Forest Column */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#0d3320] p-7 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[280px] w-[280px] rounded-full bg-[#D4922A]/15 blur-3xl"
              />
              <div className="relative z-[1]">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#4ade80]">
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Free Profile Review &middot; Manual Audit</span>
                </div>

                <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.15] text-white">
                  Get Your Free{" "}
                  <em className="italic text-[#D4922A]">Instagram Audit</em>
                </h2>

                <p className="mt-4 text-[0.96rem] leading-[1.8] text-white/75">
                  Share your Instagram URL or handle and our strategists will
                  review your profile manually, sending clear, practical notes
                  specific to your industry and audience.
                </p>

                <ul className="mt-7 space-y-3">
                  {[
                    "Bio, positioning & first-impression clarity review",
                    "Reels hook ideas & content pillar opportunities",
                    "Visual grid consistency & brand recall check",
                    "Link-in-bio, DM & lead conversion pathway audit",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.9rem] text-white/90"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B5E38] text-[#4ade80]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-[1] mt-8 flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.06] p-4 text-[0.8rem] leading-relaxed text-white/75">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
                <span>
                  <strong className="text-white">No fake automated scores.</strong>{" "}
                  Actual analysis is provided manually after reviewing your
                  submitted profile — delivered within 24–48 working hours.
                </span>
              </div>
            </div>

            {/* Right White Form Column */}
            <div className="flex flex-col justify-center bg-white p-7 sm:p-9">
              {success ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4ee] text-[#1B5E38]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#111111]">
                    Audit Request Received!
                  </h3>
                  <p className="mx-auto mt-3 max-w-[440px] text-[0.92rem] leading-[1.75] text-[#4b5563]">
                    {success.message}
                  </p>
                  <div className="mx-auto my-6 max-w-[400px] rounded-2xl border border-[#e5e7eb] bg-[#f4faf6] p-4 text-left text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#6b7280]">
                        Reference ID
                      </span>
                      <span className="font-[family-name:var(--font-mono)] font-bold text-[#1B5E38]">
                        {success.referenceId}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#dcebe2] pt-2">
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#6b7280]">
                        Profile Queued
                      </span>
                      <a
                        href={success.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1B5E38] underline"
                      >
                        {success.handle}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(null);
                      setInstagramProfile("");
                      setName("");
                      setEmail("");
                      setBusinessCategory("");
                    }}
                    className="text-xs font-semibold text-[#1B5E38] underline underline-offset-4"
                  >
                    Submit another Instagram profile
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-[#111111]">
                    Request Your Free Audit
                  </h3>
                  <p className="mt-1.5 mb-6 text-[0.88rem] text-[#6b7280]">
                    Takes under 60 seconds. Delivered directly to your email.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="companyWebsite"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div>
                      <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold text-[#111111]">
                        Instagram Profile URL or @handle *
                      </label>
                      <input
                        type="text"
                        required
                        value={instagramProfile}
                        onChange={(e) => setInstagramProfile(e.target.value)}
                        placeholder="https://www.instagram.com/yourhandle/ or @yourhandle"
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none transition focus:border-[#1B5E38]"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold text-[#111111]">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none transition focus:border-[#1B5E38]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold text-[#111111]">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none transition focus:border-[#1B5E38]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.78rem] font-semibold text-[#111111]">
                        Business Category *
                      </label>
                      <select
                        required
                        value={businessCategory}
                        onChange={(e) => setBusinessCategory(e.target.value)}
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] outline-none transition focus:border-[#1B5E38]"
                      >
                        <option value="">Select your category</option>
                        {AUDIT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {error && (
                      <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition hover:bg-[#b87a22] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting Request...</span>
                        </>
                      ) : (
                        <span>Request Free Instagram Audit &rarr;</span>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
