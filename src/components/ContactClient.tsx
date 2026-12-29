"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Globe,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Video,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

const TABS = [
  {
    id: "brand",
    label: "Brand / Growth",
    icon: Building2,
    defaultEnquiry: "Digital Growth (SEO & Performance Ads)",
    placeholder:
      "Tell us about your brand, personal brand, or the digital project you have in mind...",
  },
  {
    id: "creator",
    label: "Creator",
    icon: Video,
    defaultEnquiry: "Creator Program",
    placeholder:
      "Tell us about your content, your audience, and what you're trying to build...",
  },
  {
    id: "career",
    label: "Careers",
    icon: Briefcase,
    defaultEnquiry: "Career / Job Application",
    placeholder:
      "Tell us about yourself — your skills, experience, and what excites you about Innovative X Digital...",
  },
] as const;

const FAQS = [
  {
    q: "What industries and clients do you work with?",
    a: "We serve 15+ verticals including Real Estate, Healthcare & Doctors, Education, Restaurants & Cafes, Hospitality, Fashion & Lifestyle, E-Commerce, Construction, Finance, Startups, Manufacturing, Technology, Personal Brands, Influencers, and Corporate Businesses — with 180+ happy clients.",
  },
  {
    q: "Do you offer Personal Branding for founders, doctors, and executives?",
    a: "Yes! Personal Branding is one of our core pillars — covering Personal Brand Strategy, LinkedIn Growth, Instagram Branding, Thought Leadership Content, PR & Media Positioning, Podcast Positioning, Public Speaking Brand, Executive Content Creation, and Reputation Management.",
  },
  {
    q: "What Technology & AI solutions do you build?",
    a: "We design and engineer custom Websites, E-Commerce storefronts, high-converting Landing Pages, Mobile Apps, CRM Integrations, WhatsApp API Automations, AI Chatbots, and real-time Marketing Dashboards.",
  },
  {
    q: "How quickly do you respond to enquiries?",
    a: `We respond to all enquiries within 1–2 working days. For urgent project discussions, call or WhatsApp us directly at ${SITE_CONFIG.phone}.`,
  },
  {
    q: "Do you offer one-time projects or monthly growth retainers?",
    a: "Both. We offer ongoing monthly retainers for SEO, Performance Ads, Social Media, and Personal Branding — as well as dedicated project sprints for Website/App builds, Brand Identity design, and commercial shoots.",
  },
  {
    q: "Can I apply for the Creator Program or an open role?",
    a: "Absolutely — switch to the Creator or Careers tab in the form above, or visit our Creator Program and Careers pages directly.",
  },
] as const;

export function ContactInteractive() {
  const [activeTab, setActiveTab] = useState<"brand" | "creator" | "career">(
    "brand"
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState(
    "Digital Growth (SEO & Performance Ads)"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  // Pre-fill tab, enquiry type & starter message when arriving from Who We Help or Packages CTAs
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab");
    const enquiryParam = params.get("enquiry");
    const packageParam = params.get("package");

    if (tabParam === "brand" || tabParam === "creator" || tabParam === "career") {
      setActiveTab(tabParam);
      const matchedTab = TABS.find((t) => t.id === tabParam);
      if (matchedTab && !enquiryParam) {
        setEnquiryType(matchedTab.defaultEnquiry);
      }
    }
    if (enquiryParam) {
      setEnquiryType(enquiryParam);
    }
    if (packageParam) {
      setMessage(
        `Hi Innovative X Digital team, I'd like a quote and details for the ${packageParam} package.`
      );
    }
  }, []);

  const handleSelectTab = (tab: (typeof TABS)[number]) => {
    setActiveTab(tab.id);
    setEnquiryType(tab.defaultEnquiry);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      const fullMessage = `Phone: ${phone || "N/A"}\nEnquiry: ${enquiryType}\n\n${message}`;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: enquiryType || currentTab.defaultEnquiry,
          name: fullName,
          email,
          company: activeTab.toUpperCase(),
          message: fullMessage,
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
      {/* CONTACT MAIN */}
      <section id="contact-main" className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-7">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            {/* Left Info Cards */}
            <div>
              <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Direct Studio Desk</span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
                Reach Us <span className="gradient-text">Directly</span>
              </h2>

              <p className="mt-3.5 text-[1rem] leading-[1.78] text-[#6b7280]">
                Choose the channel that works best for you — project form, phone
                call, WhatsApp, email, or Instagram DM.
              </p>

              <div className="my-6 space-y-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-5 transition-all hover:border-[#1B5E38] hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf3e3] text-[#D4922A]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Call Us
                    </h4>
                    <p className="text-sm font-semibold text-[#111111]">
                      {SITE_CONFIG.phone}
                    </p>
                    <span className="text-xs text-[#6b7280]">
                      Mon–Sat, 10am–6pm IST
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-5 transition-all hover:border-[#1B5E38] hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#1B5E38]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Email Us
                    </h4>
                    <p className="text-sm font-semibold text-[#1B5E38]">
                      {SITE_CONFIG.email}
                    </p>
                    <span className="text-xs text-[#6b7280]">
                      We reply within 1–2 working days
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-5 transition-all hover:border-[#1B5E38] hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0fdf4] text-[#1B5E38]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      WhatsApp Studio Desk
                    </h4>
                    <p className="text-sm font-semibold text-[#1B5E38]">
                      {SITE_CONFIG.phone}
                    </p>
                    <span className="text-xs text-[#6b7280]">
                      Direct chat for quick project questions
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-5 transition-all hover:border-[#1B5E38] hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fce7f3] text-[#DB2777]">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Instagram
                    </h4>
                    <p className="text-sm font-semibold text-[#111111]">
                      {SITE_CONFIG.instagramHandle}
                    </p>
                    <span className="text-xs text-[#6b7280]">
                      Follow our latest reels &amp; client stories
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563EB]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">
                      Our Location
                    </h4>
                    <p className="text-sm font-medium text-[#111111]">
                      {SITE_CONFIG.address.full}
                    </p>
                    <span className="text-xs text-[#6b7280]">
                      Available for in-person meetings by appointment
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
                <span>Quick Links</span>
              </div>

              <div className="flex flex-col gap-2.5">
                <Link
                  href="/services"
                  className="flex items-center justify-between rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-semibold text-[#111111] transition-colors hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:text-[#1B5E38]"
                >
                  <span>Explore All 4 Service Pillars</span>
                  <span>&rarr;</span>
                </Link>
                <Link
                  href="/#our-clients"
                  className="flex items-center justify-between rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-semibold text-[#111111] transition-colors hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:text-[#1B5E38]"
                >
                  <span>Browse Brands We&apos;ve Worked With</span>
                  <span>&rarr;</span>
                </Link>
                <Link
                  href="/creator-program"
                  className="flex items-center justify-between rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-semibold text-[#111111] transition-colors hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:text-[#1B5E38]"
                >
                  <span>Join the Creator Program</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Tabbed Form Card */}
            <div
              id="contact-form"
              className="rounded-[20px] border border-[#e5e7eb] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.10)] sm:p-10"
            >
              <h3 className="mb-1.5 text-[1.25rem] font-bold text-[#111111]">
                Send Us a Message
              </h3>
              <p className="mb-6 text-[0.88rem] text-[#6b7280]">
                Tell us a bit about yourself and what you&apos;re looking for.
              </p>

              <div className="mb-6 grid grid-cols-3 gap-2">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab)}
                      className={`flex items-center justify-center gap-2 rounded-xl border-[1.5px] py-2.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "border-[#1B5E38] bg-[#eaf4ee] text-[#1B5E38]"
                          : "border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#1B5E38]/50"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {success ? (
                <div className="px-4 py-10 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf4ee] text-[#1B5E38]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold text-[#111111]">
                    Message Sent!
                  </h4>
                  <p className="mt-2 text-sm text-[#6b7280]">
                    {success.message}
                  </p>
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
                      setPhone("");
                      setMessage("");
                    }}
                    className="mt-5 text-xs font-semibold text-[#1B5E38] underline underline-offset-4"
                  >
                    Send another message
                  </button>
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
                      placeholder="+91 8074 951 015"
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      What Are You Looking For?
                    </label>
                    <select
                      required
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] bg-white px-3.5 py-3 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                    >
                      <optgroup label="For Brands & Executives">
                        <option value="Digital Growth (SEO & Performance Ads)">
                          Digital Growth (SEO, Social &amp; Performance Ads)
                        </option>
                        <option value="Personal Branding">
                          Personal Branding (Founders, Doctors, CEOs)
                        </option>
                        <option value="Creative Studio (Branding, Video & Design)">
                          Creative Studio (Brand Identity, Video &amp; Design)
                        </option>
                        <option value="Tech + AI (Websites, E-Commerce, Apps, CRM)">
                          Tech + AI (Websites, E-Commerce, Apps, AI Chatbots)
                        </option>
                      </optgroup>
                      <optgroup label="For Creators">
                        <option value="Creator Program">Creator Program</option>
                        <option value="Talent Management">
                          Talent Management
                        </option>
                        <option value="Brand Partnership Help">
                          Brand Partnership Help
                        </option>
                      </optgroup>
                      <optgroup label="Other">
                        <option value="Career / Job Application">
                          Career / Job Application
                        </option>
                        <option value="Something Else">Something Else</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[0.8rem] font-semibold text-[#111111]">
                      Your Message
                    </label>
                    <textarea
                      required
                      minLength={10}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={currentTab.placeholder}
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
                      <span>Send Message &rarr;</span>
                    )}
                  </button>

                  <p className="pt-1 text-center font-[family-name:var(--font-mono)] text-[0.75rem] text-[#6b7280]">
                    We respond within 1–2 working days. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAP / LOCATION (#map-section) */}
      <section id="map-section" className="bg-[#f7f8f6] py-12 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-7">
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>Where We Are</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Based in <span className="gradient-text">Hyderabad</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              We work with brands, executives, and creators across India — and
              remotely, anywhere in the world.
            </p>
          </div>

          <div className="mb-8 overflow-hidden rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
            <iframe
              title="Innovative X Digital — Kothaguda, Hyderabad"
              src="https://www.google.com/maps?q=Kothaguda,+Hyderabad,+Telangana+500084,+India&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 text-center">
              <Clock className="mx-auto mb-3 h-6 w-6 text-[#1B5E38]" />
              <h4 className="font-bold text-[#111111]">Working Hours</h4>
              <p className="mt-1.5 text-sm text-[#6b7280]">
                Monday – Saturday
                <br />
                10:00 AM – 6:00 PM IST
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 text-center">
              <MapPin className="mx-auto mb-3 h-6 w-6 text-[#1B5E38]" />
              <h4 className="font-bold text-[#111111]">Studio Address</h4>
              <p className="mt-1.5 text-sm text-[#6b7280]">
                101, Dharma Kutir, Kothaguda
                <br />
                Hyderabad, Telangana — 500084
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 text-center">
              <Globe className="mx-auto mb-3 h-6 w-6 text-[#1B5E38]" />
              <h4 className="font-bold text-[#111111]">Global Delivery</h4>
              <p className="mt-1.5 text-sm text-[#6b7280]">
                180+ clients served across Hyderabad, India &amp; international
                markets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (#faq) */}
      <section id="faq" className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[820px] px-7">
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>FAQ</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Common <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[0.98rem] font-semibold text-[#111111] transition-colors hover:text-[#1B5E38]"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-[#1B5E38] text-white"
                          : "bg-[#eaf4ee] text-[#1B5E38]"
                      }`}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[0.9rem] leading-[1.78] text-[#6b7280]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
