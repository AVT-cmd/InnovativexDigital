"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  Film,
  Loader2,
  PenTool,
  Smartphone,
  Target,
  TrendingUp,
} from "lucide-react";

const JOBS = [
  {
    title: "Content Writer / Copywriter",
    dept: "content",
    deptLabel: "Content",
    type: "Part-time / Freelance",
    loc: "Remote · India",
    icon: PenTool,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
  },
  {
    title: "Video Editor",
    dept: "creative",
    deptLabel: "Creative",
    type: "Part-time / Project",
    loc: "Remote · India",
    icon: Film,
    bg: "bg-[#dbeafe]",
    color: "text-[#2563EB]",
  },
  {
    title: "Social Media Content Creator",
    dept: "content",
    deptLabel: "Content",
    type: "Full-time",
    loc: "Hybrid · Hyderabad",
    icon: Smartphone,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
  },
  {
    title: "Cinematographer / Videographer",
    dept: "creative",
    deptLabel: "Creative",
    type: "Project-based",
    loc: "On-site · Hyderabad",
    icon: Camera,
    bg: "bg-[#fdf3e3]",
    color: "text-[#D4922A]",
  },
  {
    title: "Brand Strategist",
    dept: "strategy",
    deptLabel: "Strategy",
    type: "Full-time",
    loc: "Remote · India",
    icon: Target,
    bg: "bg-[#ede9fe]",
    color: "text-[#7C3AED]",
  },
  {
    title: "Performance Marketing Specialist",
    dept: "strategy",
    deptLabel: "Strategy",
    type: "Full-time / Hybrid",
    loc: "Remote / Hyderabad",
    icon: TrendingUp,
    bg: "bg-[#eaf4ee]",
    color: "text-[#1B5E38]",
  },
] as const;

const FILTERS = [
  { id: "all", label: "All Roles" },
  { id: "content", label: "Content" },
  { id: "creative", label: "Creative" },
  { id: "strategy", label: "Strategy" },
] as const;

export function CareersInteractive() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedRole, setSelectedRole] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const visibleJobs =
    filter === "all" ? JOBS : JOBS.filter((j) => j.dept === filter);

  const handleSelectRole = (title: string) => {
    setSelectedRole(title);
    const el = document.getElementById("apply-careers");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      const bodyMsg = `Role: ${selectedRole || "Open Application"}\nPhone: ${phone || "N/A"}\nPortfolio: ${portfolioUrl || "N/A"}\n\n${message}`;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: "Talent & Careers",
          name: fullName,
          email,
          company: selectedRole || "Career Applicant",
          message: bodyMsg,
          website,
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

  return (
    <>
      {/* OPEN ROLES */}
      <section id="open-roles" className="bg-[#f7f8f6] py-12 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-7">
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Open Roles</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Current <span className="gradient-text">Openings</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              We&apos;re growing. Click any role below to jump straight to your
              application.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-2.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                  filter === f.id
                    ? "bg-[#1B5E38] text-white shadow-sm"
                    : "border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#1B5E38] hover:text-[#1B5E38]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mx-auto max-w-[860px] space-y-4">
            {visibleJobs.map((job) => {
              const Icon = job.icon;
              return (
                <button
                  key={job.title}
                  type="button"
                  onClick={() => handleSelectRole(job.title)}
                  className="group flex w-full flex-col items-start justify-between gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E38] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${job.bg} ${job.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111111] transition-colors group-hover:text-[#1B5E38]">
                        {job.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#eaf4ee] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1B5E38]">
                          {job.deptLabel}
                        </span>
                        <span className="rounded-full bg-[#fdf3e3] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#b87a22]">
                          {job.type}
                        </span>
                        <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#6b7280]">
                          {job.loc}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] text-[#6b7280] transition-all group-hover:border-[#1B5E38] group-hover:bg-[#1B5E38] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLY FORM */}
      <section id="apply-careers" className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-7">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Apply Now</span>
              </div>

              <h2 className="mb-4 font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                Ready to Join the{" "}
                <span className="gradient-text">Team?</span>
              </h2>

              <p className="mb-8 text-[0.98rem] leading-[1.78] text-[#6b7280]">
                Fill out the form and we&apos;ll get back to you within 2–5
                working days. Don&apos;t see a role that fits? Apply anyway —
                we&apos;re always looking for exceptional people.
              </p>

              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: "Submit Application",
                    copy: "Fill in your details and tell us what you bring to the table.",
                  },
                  {
                    step: "02",
                    title: "Initial Review",
                    copy: "Our team reviews every application carefully.",
                  },
                  {
                    step: "03",
                    title: "Conversation",
                    copy: "A quick call to learn more about each other — no stiff formality.",
                  },
                  {
                    step: "04",
                    title: "Welcome Aboard",
                    copy: "If it's a strong match, you'll be shipping real work within days.",
                    gold: true,
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-[family-name:var(--font-mono)] text-xs font-bold ${
                        "gold" in item && item.gold
                          ? "border-[#D4922A] bg-[#D4922A] text-white"
                          : "border-[#1B5E38] bg-[#eaf4ee] text-[#1B5E38]"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-[0.95rem] font-bold text-[#111111]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[0.85rem] text-[#6b7280]">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-[#e5e7eb] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.10)] sm:p-10">
              <h3 className="mb-2 text-[1.2rem] font-bold text-[#111111]">
                Your Application
              </h3>
              <p className="mb-6 text-[0.88rem] text-[#6b7280]">
                Takes less than 3 minutes.
              </p>

              {success ? (
                <div className="px-4 py-10 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf4ee] text-[#1B5E38]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold text-[#111111]">
                    Application Submitted!
                  </h4>
                  <p className="mt-2 text-sm text-[#6b7280]">
                    {success.message}
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38]">
                    Reference ID: {success.referenceId}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Your first name"
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Your last name"
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Role You&apos;re Applying For
                    </label>
                    <select
                      required
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    >
                      <option value="">Select a role</option>
                      {JOBS.map((j) => (
                        <option key={j.title} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                      <option value="Other / Open Application">
                        Other / Open Application
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Portfolio or Profile Link
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://yourportfolio.com or social link"
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Why Innovative X Digital? Tell us about yourself.
                    </label>
                    <textarea
                      required
                      minLength={10}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What do you create, what are you good at, and why do you want to build with us?..."
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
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
                    className="flex w-full items-center justify-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-6 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all hover:bg-[#133f28] disabled:opacity-60"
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
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
