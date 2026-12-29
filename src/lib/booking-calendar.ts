import { SITE_CONFIG } from "@/lib/site-data";

export interface TimeSlot {
  time: string; // 24h HH:mm in IST (e.g. "10:00")
  label: string; // Display label (e.g. "10:00 AM")
  available: boolean;
  reason?: "past" | "booked" | "unavailable";
}

export interface DateAvailabilityResult {
  date: string;
  timezone: "Asia/Kolkata";
  provider: "calcom" | "studio-desk";
  calendarSynced: boolean;
  closedReason?: string;
  slots: TimeSlot[];
}

export interface CalendarReservationResult {
  ok: boolean;
  conflict?: boolean;
  provider: "calcom" | "studio-desk";
  calendarSynced: boolean;
  bookingUid?: string;
  meetingUrl?: string;
  error?: string;
}

const STUDIO_TIME_SLOTS: Array<{ time: string; label: string }> = [
  { time: "10:00", label: "10:00 AM" },
  { time: "11:00", label: "11:00 AM" },
  { time: "12:00", label: "12:00 PM" },
  { time: "14:00", label: "02:00 PM" },
  { time: "15:00", label: "03:00 PM" },
  { time: "16:00", label: "04:00 PM" },
  { time: "17:00", label: "05:00 PM" },
];

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const MIN_ADVANCE_MS = 2 * 60 * 60 * 1000; // 2-hour notice
const MAX_BOOKING_DAYS_AHEAD = 14;
const CALL_DURATION_MINUTES = 45;

// Persist booked slots across hot reloads / serverless warm invocations
const globalForBookings = globalThis as typeof globalThis & {
  __ixdBookedSlots?: Map<string, Set<string>>;
};
const bookedSlots =
  globalForBookings.__ixdBookedSlots ?? new Map<string, Set<string>>();
globalForBookings.__ixdBookedSlots = bookedSlots;

export function isCalComConfigured(): boolean {
  return Boolean(
    process.env.CALCOM_API_KEY?.trim() &&
      process.env.CALCOM_EVENT_TYPE_ID?.trim()
  );
}

export function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function getIstNow(): Date {
  return new Date(Date.now() + IST_OFFSET_MS);
}

export function formatIstDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getSlotLabel(time: string): string | null {
  return STUDIO_TIME_SLOTS.find((s) => s.time === time)?.label ?? null;
}

function getSlotUtcTimestamp(dateStr: string, time: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  // Convert IST wall time to UTC timestamp
  return Date.UTC(y, m - 1, d, hh, mm, 0) - IST_OFFSET_MS;
}

function getDayOfWeekIst(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Sunday
}

function getLocalStudioAvailability(dateStr: string): DateAvailabilityResult {
  const istNow = getIstNow();
  const todayIstStr = formatIstDate(istNow);
  const maxDate = new Date(istNow.getTime() + MAX_BOOKING_DAYS_AHEAD * 86_400_000);
  const maxDateStr = formatIstDate(maxDate);

  if (dateStr < todayIstStr) {
    return {
      date: dateStr,
      timezone: "Asia/Kolkata",
      provider: "studio-desk",
      calendarSynced: false,
      closedReason: "Selected date is in the past. Please pick an upcoming date.",
      slots: [],
    };
  }

  if (dateStr > maxDateStr) {
    return {
      date: dateStr,
      timezone: "Asia/Kolkata",
      provider: "studio-desk",
      calendarSynced: false,
      closedReason:
        "Strategy calls can be booked up to 14 days in advance.",
      slots: [],
    };
  }

  if (getDayOfWeekIst(dateStr) === 0) {
    return {
      date: dateStr,
      timezone: "Asia/Kolkata",
      provider: "studio-desk",
      calendarSynced: false,
      closedReason:
        "Studio is closed on Sundays (open Mon–Sat, 10:00 AM – 6:00 PM IST).",
      slots: [],
    };
  }

  const nowUtcMs = Date.now();
  const dayBooked = bookedSlots.get(dateStr) ?? new Set<string>();

  const slots: TimeSlot[] = STUDIO_TIME_SLOTS.map((slot) => {
    const slotUtcMs = getSlotUtcTimestamp(dateStr, slot.time);
    if (slotUtcMs <= nowUtcMs + MIN_ADVANCE_MS) {
      return { ...slot, available: false, reason: "past" };
    }
    if (dayBooked.has(slot.time)) {
      return { ...slot, available: false, reason: "booked" };
    }
    return { ...slot, available: true };
  });

  return {
    date: dateStr,
    timezone: "Asia/Kolkata",
    provider: "studio-desk",
    calendarSynced: false,
    slots,
  };
}

export async function getSlotsForDate(
  dateStr: string
): Promise<DateAvailabilityResult> {
  if (!isCalComConfigured()) {
    return getLocalStudioAvailability(dateStr);
  }

  const apiKey = process.env.CALCOM_API_KEY!.trim();
  const eventTypeId = process.env.CALCOM_EVENT_TYPE_ID!.trim();

  try {
    const startTime = `${dateStr}T00:00:00+05:30`;
    const endTime = `${dateStr}T23:59:59+05:30`;
    const url = new URL("https://api.cal.com/v2/slots/available");
    url.searchParams.set("startTime", startTime);
    url.searchParams.set("endTime", endTime);
    url.searchParams.set("eventTypeId", eventTypeId);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "cal-api-version": "2024-08-13",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("[Booking Calendar · Cal.com Slots Error]", res.status);
      return getLocalStudioAvailability(dateStr);
    }

    const payload = await res.json();
    const rawDaySlots: Array<{ time?: string } | string> =
      payload?.data?.slots?.[dateStr] ?? [];

    const calTimes = new Set<string>();
    for (const item of rawDaySlots) {
      const iso = typeof item === "string" ? item : item?.time;
      if (!iso) continue;
      const dt = new Date(iso);
      const ist = new Date(dt.getTime() + IST_OFFSET_MS);
      const hh = String(ist.getUTCHours()).padStart(2, "0");
      const mm = String(ist.getUTCMinutes()).padStart(2, "0");
      calTimes.add(`${hh}:${mm}`);
    }

    const dayOfWeek = getDayOfWeekIst(dateStr);
    if (dayOfWeek === 0 && calTimes.size === 0) {
      return {
        date: dateStr,
        timezone: "Asia/Kolkata",
        provider: "calcom",
        calendarSynced: true,
        closedReason: "No slots available on Sundays.",
        slots: [],
      };
    }

    const base = getLocalStudioAvailability(dateStr);
    const mergedSlots: TimeSlot[] = STUDIO_TIME_SLOTS.map((slot) => {
      const baseSlot = base.slots.find((s) => s.time === slot.time);
      if (baseSlot && !baseSlot.available && baseSlot.reason === "past") {
        return baseSlot;
      }
      if (calTimes.has(slot.time)) {
        return { ...slot, available: true };
      }
      return { ...slot, available: false, reason: "booked" };
    });

    return {
      date: dateStr,
      timezone: "Asia/Kolkata",
      provider: "calcom",
      calendarSynced: true,
      slots: mergedSlots,
    };
  } catch (err) {
    console.error("[Booking Calendar · Cal.com Exception]", err);
    return getLocalStudioAvailability(dateStr);
  }
}

export async function reserveSlot(params: {
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  requirements: string;
}): Promise<CalendarReservationResult> {
  if (isCalComConfigured()) {
    const apiKey = process.env.CALCOM_API_KEY!.trim();
    const eventTypeId = Number(process.env.CALCOM_EVENT_TYPE_ID!.trim());
    const startUtcIso = new Date(
      getSlotUtcTimestamp(params.date, params.time)
    ).toISOString();

    try {
      const res = await fetch("https://api.cal.com/v2/bookings", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "cal-api-version": "2024-08-13",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventTypeId,
          start: startUtcIso,
          attendee: {
            name: params.name,
            email: params.email,
            timeZone: "Asia/Kolkata",
            language: "en",
            phoneNumber: params.phone,
          },
          bookingFieldsResponses: {
            notes: `Topic: ${params.topic}\nPhone: ${params.phone}\n\n${params.requirements}`,
          },
        }),
      });

      if (res.status === 409) {
        return {
          ok: false,
          conflict: true,
          provider: "calcom",
          calendarSynced: true,
          error: "That time slot was just booked. Please pick another slot.",
        };
      }

      if (res.ok) {
        const data = await res.json();
        return {
          ok: true,
          provider: "calcom",
          calendarSynced: true,
          bookingUid: data?.data?.uid,
          meetingUrl: data?.data?.meetingUrl,
        };
      }

      const errText = await res.text();
      console.error("[Booking Calendar · Cal.com Create Error]", res.status, errText);
      return {
        ok: false,
        provider: "calcom",
        calendarSynced: true,
        error: "Unable to confirm slot with the calendar service. Please try again.",
      };
    } catch (err) {
      console.error("[Booking Calendar · Cal.com Create Exception]", err);
      return {
        ok: false,
        provider: "calcom",
        calendarSynced: true,
        error: "Calendar service connection error. Please try again.",
      };
    }
  }

  // Built-in Studio Desk Ledger fallback
  const availability = getLocalStudioAvailability(params.date);
  const slot = availability.slots.find((s) => s.time === params.time);
  if (!slot || !slot.available) {
    return {
      ok: false,
      conflict: true,
      provider: "studio-desk",
      calendarSynced: false,
      error: "That time slot is no longer available. Please pick another slot.",
    };
  }

  let daySet = bookedSlots.get(params.date);
  if (!daySet) {
    daySet = new Set<string>();
    bookedSlots.set(params.date, daySet);
  }
  daySet.add(params.time);

  return {
    ok: true,
    provider: "studio-desk",
    calendarSynced: false,
  };
}

export function releaseLocalSlot(dateStr: string, time: string): void {
  const daySet = bookedSlots.get(dateStr);
  if (daySet) {
    daySet.delete(time);
    if (daySet.size === 0) bookedSlots.delete(dateStr);
  }
}

function toIcsUtcStamp(utcMs: number): string {
  const d = new Date(utcMs);
  return (
    d.getUTCFullYear() +
    String(d.getUTCMonth() + 1).padStart(2, "0") +
    String(d.getUTCDate()).padStart(2, "0") +
    "T" +
    String(d.getUTCHours()).padStart(2, "0") +
    String(d.getUTCMinutes()).padStart(2, "0") +
    String(d.getUTCSeconds()).padStart(2, "0") +
    "Z"
  );
}

function escapeIcsText(val: string): string {
  return val
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function generateIcsInvite(params: {
  referenceId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  topic: string;
  requirements: string;
  meetingUrl?: string;
}): string {
  const startUtcMs = getSlotUtcTimestamp(params.date, params.time);
  const endUtcMs = startUtcMs + CALL_DURATION_MINUTES * 60 * 1000;
  const nowStamp = toIcsUtcStamp(Date.now());
  const organizerEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONFIG.email;

  const description = [
    `Strategy Call with ${SITE_CONFIG.name}`,
    `Reference: ${params.referenceId}`,
    `Topic: ${params.topic}`,
    params.meetingUrl ? `Meeting Link: ${params.meetingUrl}` : "Meeting Link: Confirmed via email / WhatsApp by our team",
    "",
    `Requirements: ${params.requirements}`,
    "",
    `Contact: ${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`,
  ].join("\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Innovative X Digital//Strategy Call Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${params.referenceId}@${SITE_CONFIG.domain}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${toIcsUtcStamp(startUtcMs)}`,
    `DTEND:${toIcsUtcStamp(endUtcMs)}`,
    `SUMMARY:${escapeIcsText(`Free Strategy Call — ${SITE_CONFIG.name} (${params.topic})`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(params.meetingUrl || "Google Meet / Phone (link shared prior to call)")}`,
    `ORGANIZER;CN="${SITE_CONFIG.name}":mailto:${organizerEmail}`,
    `ATTENDEE;CN="${escapeIcsText(params.name)}";RSVP=TRUE:mailto:${params.email}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
