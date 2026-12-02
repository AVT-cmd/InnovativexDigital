"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

const INQUIRY_TYPES = [
  "Brand Collaboration",
  "Performance Marketing & SEO",
  "Content Creation & Video",
  "Website Design & Development",
  "Talent & Careers",
] as const;

export function FinalCtaSection() {
  const [inquiryType, setInquiryType] = useState<string>("Brand Collaboration");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name,
          email,
          company,
          message,
          website,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not send inquiry. Please try again.");
      } else {
        setSuccess({
          referenceId: data.referenceId,
          message: data.message,
        });
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#111315]/[0.07] bg-[#F7F9F8] py-14 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[#111315]/[0.09] bg-white p-7 shadow-[0_24px_70px_rgba(17,19,21,0.06)] sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#2DB563] to-transparent"
            />

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2DB563]/30 bg-[#ECF9F1] px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2DB563]" />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#1E8A49]">
                      Start a Conversation
                    </span>
                  </div>

                  <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[#14171A] sm:text-5xl lg:text-[3.75rem]">
                    Let&apos;s create something{" "}
                    <em className="italic text-[#146C3A]">worth growing</em>
                    <span className="text-[#2DB563]">.</span>
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-[#52575C]">
                    Tell us where your brand wants to go. We&apos;ll help you
                    build the digital experience to get there.
                  </p>
                </div>

                <div className="mt-10 space-y-4 border-t border-[#111315]/[0.08] pt-8 text-sm text-[#52555A]">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3.5 transition-colors hover:text-[#111315]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                    <div>
                      <p className="font-semibold text-[#111315]">
                        {SITE_CONFIG.email}
                      </p>
                      <p className="text-xs text-[#676767]">
                        Responses typically within 1–2 working days
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-start gap-3.5 transition-colors hover:text-[#111315]"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                    <div>
                      <p className="font-semibold text-[#111315]">
                        {SITE_CONFIG.phone}
                      </p>
                      <p className="text-xs text-[#676767]">
                        Monday–Saturday, 10:00 AM – 6:00 PM IST
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DB563]" />
                    <p className="leading-relaxed">{SITE_CONFIG.address.full}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#676767]">
                    <span className="inline-flex items-center gap-2">
                      <Globe2 className="h-3.5 w-3.5 text-[#2DB563]" />
                      Remote-Friendly Globally
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#2DB563]" />
                      1–2 Day SLA
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-[#111315]/[0.08] bg-[#F7F9F8] p-6 sm:p-9">
                  {success ? (
                    <div
                      role="status"
                      className="rounded-2xl border border-[#2DB563]/35 bg-[#ECF9F1] p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E8A49]" />
                        <div>
                          <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#111315]">
                            Message Sent Successfully
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#52555A]">
                            {success.message}
                          </p>
                          <p className="mt-3 font-mono text-xs font-semibold text-[#1E8A49]">
                            Inquiry Reference: {success.referenceId}
                          </p>
                          <button
                            type="button"
                            onClick={() => setSuccess(null)}
                            className="mt-5 text-xs font-semibold text-[#111315] underline underline-offset-4 hover:text-[#1E8A49]"
                          >
                            Send another inquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="hidden"
                        aria-hidden="true"
                      />

                      <div>
                        <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]">
                          How can we help?
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {INQUIRY_TYPES.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setInquiryType(type)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                inquiryType === type
                                  ? "bg-[#2DB563] font-semibold text-white shadow-sm"
                                  : "border border-[#111315]/14 bg-white text-[#52555A] hover:text-[#111315]"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            minLength={2}
                            maxLength={100}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full name"
                            className="w-full rounded-xl border border-[#111315]/14 bg-white px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                          >
                            Work Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            maxLength={254}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full rounded-xl border border-[#111315]/14 bg-white px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Brand / Company Name
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          maxLength={120}
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Your brand or website"
                          className="w-full rounded-xl border border-[#111315]/14 bg-white px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#52555A]"
                        >
                          Project Goals &amp; Details *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          minLength={10}
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your brand, target audience, timeline, and what success looks like..."
                          className="w-full resize-none rounded-xl border border-[#111315]/14 bg-white px-4 py-3 text-sm text-[#111315] placeholder:text-[#676767] focus:border-[#2DB563] focus:outline-none"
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
                        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2DB563] px-8 py-4 text-base font-semibold tracking-[-0.01em] text-white shadow-[0_12px_30px_rgba(45,181,99,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E8A49] disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Sending Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Start a Conversation</span>
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
