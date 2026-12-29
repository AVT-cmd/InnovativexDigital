"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  CalendarCheck,
  Check,
  Clock,
  Download,
  Loader2,
  X,
} from "lucide-react";

interface SlotItem {
  time: string;
  label: string;
  available: boolean;
  reason?: "past" | "booked" | "unavailable";
}

interface AvailabilityResponse {
  ok: boolean;
  date: string;
  timezone: string;
  provider: "calcom" | "studio-desk";
  calendarSynced: boolean;
  closedReason?: string;
  slots: SlotItem[];
}

interface BookingSuccess {
  referenceId: string;
  date: string;
  timeLabel: string;
  timezone: string;
  calendarSynced: boolean;
  provider: "calcom" | "studio-desk";
  meetingUrl?: string;
  icsContent?: string;
  message: string;
}

interface DateOption {
  dateStr: string;
  dayShort: string;
  dayNum: string;
  monthShort: string;
  isSunday: boolean;
}

function buildNext14DaysIst(): DateOption[] {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const nowIst = new Date(Date.now() + istOffsetMs);
  const days: DateOption[] = [];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  for (let i = 0; i < 14; i++) {
    const dt = new Date(nowIst.getTime() + i * 86_400_000);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const d = String(dt.getUTCDate()).padStart(2, "0");
    const dow = dt.getUTCDay();
    days.push({
      dateStr: `${y}-${m}-${d}`,
      dayShort: dayNames[dow],
      dayNum: d,
      monthShort: monthNames[dt.getUTCMonth()],
      isSunday: dow === 0,
    });
  }
  return days;
}

export function StrategyCallModal({
  isOpen,
  initialTopic,
  onClose,
}: {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}) {
  const dateOptions = useMemo(
    () => (isOpen ? buildNext14DaysIst() : []),
    [isOpen]
  );

  const firstOpenDay = useMemo(
    () => dateOptions.find((d) => !d.isSunday)?.dateStr || "",
    [dateOptions]
  );

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(
    null
  );
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const [requirements, setRequirements] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<BookingSuccess | null>(null);

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  const fetchSlots = useCallback(async (dateStr: string) => {
    if (!dateStr) return;
    setLoadingSlots(true);
    setError(null);
    setSelectedTime("");
    try {
      const res = await fetch(
        `/api/strategy-call?date=${encodeURIComponent(dateStr)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (res.ok && data.ok) {
        setAvailability(data);
        const firstOpen = (data.slots as SlotItem[]).find((s) => s.available);
        if (firstOpen) setSelectedTime(firstOpen.time);
      } else {
        setAvailability(null);
        setError(data.error || "Unable to load available time slots.");
      }
    } catch {
      setAvailability(null);
      setError("Network error while checking calendar availability.");
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  // Initialize first non-Sunday date whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    setSuccess(null);
    setError(null);
    if (firstOpenDay) {
      setSelectedDate(firstOpenDay);
      fetchSlots(firstOpenDay);
    }
  }, [isOpen, firstOpenDay, fetchSlots]);

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDateChange = (dateStr: string) => {
    setSelectedDate(dateStr);
    fetchSlots(dateStr);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!selectedDate || !selectedTime) {
      setError("Please select an available date and time slot first.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/strategy-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: selectedDate,
          time: selectedTime,
          name,
          email,
          phone,
          topic,
          requirements,
          website,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not complete booking. Please try again.");
        if (res.status === 409 || data.code === "SLOT_UNAVAILABLE") {
          await fetchSlots(selectedDate);
        }
      } else {
        setSuccess(data as BookingSuccess);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadIcs = () => {
    if (!success?.icsContent) return;
    const blob = new Blob([success.icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `innovative-x-digital-call-${success.referenceId.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const selectedSlotLabel =
    availability?.slots.find((s) => s.time === selectedTime)?.label || "";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="strategy-call-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#06140c]/75 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white shadow-[0_32px_90px_rgba(0,0,0,0.35)]"
          >
            {/* Dark Forest Header */}
            <div className="flex items-start justify-between gap-4 border-b-[3px] border-[#D4922A] bg-[#0d3320] px-6 py-5 text-white sm:px-8">
              <div>
                <div className="mb-1 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[#4ade80]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>45-Min Discovery Session &middot; Free</span>
                </div>
                <h2
                  id="strategy-call-modal-title"
                  className="font-[family-name:var(--font-serif)] text-2xl font-semibold leading-tight text-white sm:text-3xl"
                >
                  Book a Free Strategy Call
                </h2>
                <p className="mt-1 text-xs text-white/70 sm:text-[0.84rem]">
                  Available Monday – Saturday, 10:00 AM – 6:00 PM IST (Asia/Kolkata)
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8">
              {success ? (
                <div className="mx-auto max-w-[540px] py-6 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf4ee] text-[#1B5E38]">
                    <CalendarCheck className="h-8 w-8" />
                  </div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#eaf4ee] px-3 py-1 font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#1B5E38]">
                    <Check className="h-3.5 w-3.5" />
                    <span>
                      {success.calendarSynced
                        ? "Calendar Synced"
                        : "Slot Reserved"}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#111111]">
                    {success.calendarSynced
                      ? "Your Call Is Confirmed!"
                      : "Your Preferred Slot Is Reserved!"}
                  </h3>
                  <p className="mt-3 text-[0.94rem] leading-[1.7] text-[#4b5563]">
                    {success.message}
                  </p>

                  <div className="my-6 rounded-2xl border border-[#e5e7eb] bg-[#f4faf6] p-5 text-left">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="block font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.1em] text-[#6b7280]">
                          Reference ID
                        </span>
                        <span className="font-bold text-[#1B5E38]">
                          {success.referenceId}
                        </span>
                      </div>
                      <div>
                        <span className="block font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.1em] text-[#6b7280]">
                          Date &amp; Time
                        </span>
                        <span className="font-bold text-[#111111]">
                          {success.date} &middot; {success.timeLabel} IST
                        </span>
                      </div>
                    </div>
                    {success.meetingUrl && (
                      <div className="mt-3 border-t border-[#dcebe2] pt-3 text-sm">
                        <span className="block font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.1em] text-[#6b7280]">
                          Meeting Link
                        </span>
                        <a
                          href={success.meetingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1B5E38] underline"
                        >
                          {success.meetingUrl}
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {success.icsContent && (
                      <button
                        type="button"
                        onClick={handleDownloadIcs}
                        className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#eaf4ee] px-5 py-2.5 text-sm font-semibold text-[#1B5E38] transition hover:bg-[#1B5E38] hover:text-white"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download Calendar Invite (.ics)</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setEmail("");
                        setPhone("");
                        setRequirements("");
                        onClose();
                      }}
                      className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b87a22]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr]">
                  {/* LEFT: Date & Slot Picker */}
                  <div className="space-y-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#1B5E38]">
                          1. Select Date
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[#6b7280]">
                          Next 14 Days
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-4">
                        {dateOptions.map((d) => {
                          const isSelected = selectedDate === d.dateStr;
                          return (
                            <button
                              key={d.dateStr}
                              type="button"
                              disabled={d.isSunday}
                              onClick={() => handleDateChange(d.dateStr)}
                              className={`flex flex-col items-center rounded-xl border-[1.5px] px-2 py-2.5 text-center transition-all ${
                                d.isSunday
                                  ? "cursor-not-allowed border-[#e5e7eb] bg-[#f7f8f6] text-[#9ca3af] line-through"
                                  : isSelected
                                    ? "border-[#1B5E38] bg-[#1B5E38] text-white shadow-sm"
                                    : "border-[#e5e7eb] bg-white text-[#111111] hover:border-[#1B5E38] hover:bg-[#f4faf6]"
                              }`}
                            >
                              <span
                                className={`font-[family-name:var(--font-mono)] text-[0.62rem] uppercase ${
                                  isSelected
                                    ? "text-[#4ade80]"
                                    : d.isSunday
                                      ? "text-[#9ca3af]"
                                      : "text-[#6b7280]"
                                }`}
                              >
                                {d.dayShort}
                              </span>
                              <span className="mt-0.5 text-base font-bold leading-none">
                                {d.dayNum}
                              </span>
                              <span
                                className={`mt-1 text-[0.62rem] ${
                                  isSelected ? "text-white/80" : "text-[#6b7280]"
                                }`}
                              >
                                {d.isSunday ? "Closed" : d.monthShort}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#1B5E38]">
                          <Clock className="h-3.5 w-3.5" />
                          <span>2. Select Time (IST)</span>
                        </span>
                        {loadingSlots && (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1B5E38]" />
                        )}
                      </div>

                      {availability?.closedReason ? (
                        <div className="rounded-xl border border-[#e5e7eb] bg-[#f7f8f6] px-4 py-5 text-center text-sm text-[#6b7280]">
                          {availability.closedReason}
                        </div>
                      ) : loadingSlots ? (
                        <div className="grid grid-cols-2 gap-2.5">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className="h-11 animate-pulse rounded-xl bg-[#f4faf6]"
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2.5">
                          {(availability?.slots || []).map((slot) => {
                            const isSelected =
                              selectedTime === slot.time && slot.available;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                disabled={!slot.available}
                                onClick={() => setSelectedTime(slot.time)}
                                className={`flex flex-col items-center justify-center rounded-xl border-[1.5px] px-3 py-2.5 text-center transition-all ${
                                  !slot.available
                                    ? "cursor-not-allowed border-[#e5e7eb] bg-[#f3f4f6] text-[#9ca3af]"
                                    : isSelected
                                      ? "border-[#1B5E38] bg-[#eaf4ee] text-[#1B5E38] shadow-sm"
                                      : "border-[#e5e7eb] bg-white text-[#111111] hover:border-[#1B5E38] hover:bg-[#f4faf6]"
                                }`}
                              >
                                <span
                                  className={`text-sm font-semibold ${
                                    !slot.available ? "line-through" : ""
                                  }`}
                                >
                                  {slot.label}
                                </span>
                                {!slot.available && (
                                  <span className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase">
                                    {slot.reason === "booked"
                                      ? "Booked"
                                      : "Unavailable"}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Honest Calendar Mode Indicator */}
                    <div className="rounded-xl border border-[#1B5E38]/15 bg-[#f4faf6] px-4 py-3 text-[0.76rem] leading-relaxed text-[#374151]">
                      {availability?.calendarSynced ? (
                        <span>
                          <strong className="text-[#1B5E38]">
                            Live Calendar Sync Active:
                          </strong>{" "}
                          Slots are pulled directly from our connected Cal.com
                          calendar in real time.
                        </span>
                      ) : (
                        <span>
                          <strong className="text-[#1B5E38]">
                            Studio Desk Scheduling:
                          </strong>{" "}
                          Real-time Mon–Sat slots (2h notice). Submitting
                          reserves your slot and emails an{" "}
                          <code>.ics</code> calendar invite; our team confirms
                          your final Google Meet link shortly after.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* RIGHT: Details Form */}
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

                    <div className="rounded-xl border border-[#e5e7eb] bg-[#f7f8f6] px-4 py-3">
                      <div className="font-[family-name:var(--font-mono)] text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
                        Selected Slot
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-[#1B5E38]">
                        {selectedDate && selectedSlotLabel
                          ? `${selectedDate} at ${selectedSlotLabel} IST (45 min)`
                          : "Choose an available date & time on the left"}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-mono)] text-[0.76rem] font-semibold text-[#111111]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-mono)] text-[0.76rem] font-semibold text-[#111111]">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block font-[family-name:var(--font-mono)] text-[0.76rem] font-semibold text-[#111111]">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 9XXXXXXXXX"
                          className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-mono)] text-[0.76rem] font-semibold text-[#111111]">
                        Focus / Package
                      </label>
                      <input
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g. Digital Growth, Personal Branding, Website"
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block font-[family-name:var(--font-mono)] text-[0.76rem] font-semibold text-[#111111]">
                        Business Requirements *
                      </label>
                      <textarea
                        required
                        minLength={10}
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Briefly share your business, goals, and what you'd like to discuss on the call..."
                        className="w-full rounded-[9px] border-[1.5px] border-[#e5e7eb] px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-[#1B5E38]"
                      />
                    </div>

                    {error && (
                      <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !selectedDate || !selectedTime}
                      className="flex w-full items-center justify-center gap-2 rounded-[9px] border-2 border-[#D4922A] bg-[#D4922A] px-6 py-3 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(212,146,42,0.24)] transition hover:bg-[#b87a22] disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Confirming Slot...</span>
                        </>
                      ) : (
                        <span>Confirm Strategy Call &rarr;</span>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
