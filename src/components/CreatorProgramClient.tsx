"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

export function CreatorApplicationForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [contentType, setContentType] = useState("");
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
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      const platformGuess = handle.toLowerCase().includes("youtube")
        ? "YouTube"
        : handle.toLowerCase().includes("linkedin")
          ? "LinkedIn"
          : "Instagram";

      const res = await fetch("/api/creator-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email,
          platform: platformGuess,
          handle,
          niche: contentType,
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
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="px-5 py-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf4ee] text-[#1B5E38]">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mb-2 text-xl font-bold text-[#111111]">
          Application Submitted!
        </h3>
        <p className="text-[0.9rem] text-[#6b7280]">{success.message}</p>
        <p className="mt-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38]">
          Reference ID: {success.referenceId}
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccess(null);
            setFirstName("");
            setLastName("");
            setEmail("");
            setHandle("");
            setContentType("");
            setGoals("");
          }}
          className="mt-5 text-xs font-semibold text-[#1B5E38] underline underline-offset-4"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
          <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
            First Name
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Your first name"
            className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
            Last Name
          </label>
          <input
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Your last name"
            className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
          Email Address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
        />
      </div>

      <div>
        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
          Primary Platform &amp; Handle
        </label>
        <input
          type="text"
          required
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          placeholder="e.g. Instagram @yourhandle"
          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
        />
      </div>

      <div>
        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
          Type of Content
        </label>
        <select
          required
          value={contentType}
          onChange={(e) => setContentType(e.target.value)}
          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
        >
          <option value="">Select your content type</option>
          <option>Video Creator (YouTube / Reels)</option>
          <option>Writer / Blogger / Newsletter</option>
          <option>Podcaster</option>
          <option>Photographer / Visual Creator</option>
          <option>Social Media Creator</option>
          <option>Copywriter / Brand Writer</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold tracking-[0.03em] text-[#111111]">
          Tell Us About Your Content &amp; Goals
        </label>
        <textarea
          required
          rows={4}
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          placeholder="What do you create? What are you trying to build? What's holding you back right now?..."
          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] text-[#111111] outline-none transition focus:border-[#1B5E38] focus:shadow-[0_0_0_3px_rgba(27,94,56,0.08)]"
        />
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition-all hover:bg-[#b87a22] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <span>Submit Application &rarr;</span>
        )}
      </button>
    </form>
  );
}
