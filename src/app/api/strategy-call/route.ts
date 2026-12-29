import { NextResponse } from "next/server";
import {
  generateIcsInvite,
  getSlotLabel,
  getSlotsForDate,
  isValidDateString,
  releaseLocalSlot,
  reserveSlot,
} from "@/lib/booking-calendar";
import {
  buildEmailTemplate,
  buildUserConfirmationTemplate,
  sendDualEmails,
} from "@/lib/email";
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isValidEmail,
  sanitizeText,
  validateJsonMutationRequest,
} from "@/lib/security";
import { SITE_CONFIG } from "@/lib/site-data";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateStr = (searchParams.get("date") || "").trim();

  if (!isValidDateString(dateStr)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid or missing date parameter (expected YYYY-MM-DD).",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const availability = await getSlotsForDate(dateStr);
  return NextResponse.json(
    { ok: true, ...availability },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  try {
    const guard = validateJsonMutationRequest(request);
    if (!guard.ok) {
      return NextResponse.json(
        { ok: false, error: guard.error },
        { status: guard.status, headers: NO_STORE_HEADERS }
      );
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`booking:${ip}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many booking requests. Please wait a minute and try again.",
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            "Retry-After": String(rate.retryAfterSec),
          },
        }
      );
    }

    const body = await request.json();

    // Honeypot spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId("IXB"),
          message: "Strategy call request received.",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const date = sanitizeText(body.date, 10);
    const time = sanitizeText(body.time, 5);
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 24);
    const topic = sanitizeText(body.topic, 120) || "Free Strategy Call";
    const requirements = sanitizeText(body.requirements, 1500);

    if (!isValidDateString(date)) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid date." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const timeLabel = getSlotLabel(time);
    if (!timeLabel) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid time slot." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const digitCount = phone.replace(/\D/g, "").length;
    if (digitCount < 7) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (requirements.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please share a few words about your goals or requirements.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Re-check live availability right before booking
    const availability = await getSlotsForDate(date);
    const matchingSlot = availability.slots.find((s) => s.time === time);
    if (!matchingSlot || !matchingSlot.available) {
      return NextResponse.json(
        {
          ok: false,
          code: "SLOT_UNAVAILABLE",
          error:
            "That time slot is no longer available. Please select another open slot.",
        },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }

    const reservation = await reserveSlot({
      date,
      time,
      name,
      email,
      phone,
      topic,
      requirements,
    });

    if (!reservation.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: reservation.conflict ? "SLOT_UNAVAILABLE" : "CALENDAR_ERROR",
          error: reservation.error || "Could not reserve this slot.",
        },
        { status: reservation.conflict ? 409 : 502, headers: NO_STORE_HEADERS }
      );
    }

    const referenceId = generateReferenceId("IXB");
    const icsContent = generateIcsInvite({
      referenceId,
      date,
      time,
      name,
      email,
      topic,
      requirements,
      meetingUrl: reservation.meetingUrl,
    });

    const attachments = [
      {
        filename: `innovative-x-digital-call-${referenceId.toLowerCase()}.ics`,
        content: icsContent,
        contentType: "text/calendar; charset=utf-8; method=REQUEST",
      },
    ];

    const agencyHtml = buildEmailTemplate({
      badge: reservation.calendarSynced
        ? "Strategy Call Booked (Cal.com Synced)"
        : "Strategy Call Slot Reserved",
      heading: `${topic} — ${name}`,
      referenceId,
      rows: [
        { label: "Full Name", value: name },
        { label: "Email Address", value: email },
        { label: "Phone Number", value: phone },
        { label: "Date", value: date },
        { label: "Time (IST)", value: `${timeLabel} IST (45 min)` },
        { label: "Topic / Package", value: topic },
        {
          label: "Calendar Sync",
          value: reservation.calendarSynced
            ? `Cal.com UID: ${reservation.bookingUid || "Synced"}`
            : "Studio Desk Ledger (.ics attached — please confirm Meet link)",
        },
      ],
      messageBody: requirements,
    });

    const agencyText = [
      `New Strategy Call Booking (${referenceId})`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Date: ${date}`,
      `Time: ${timeLabel} IST (45 min)`,
      `Topic: ${topic}`,
      "",
      "Business Requirements:",
      requirements,
    ].join("\n");

    const userHtml = buildUserConfirmationTemplate({
      recipientName: name,
      badge: reservation.calendarSynced
        ? "Strategy Call Confirmed"
        : "Strategy Call Slot Reserved",
      headline: reservation.calendarSynced
        ? "Your Strategy Call Is Confirmed"
        : "Your Strategy Call Slot Is Reserved",
      introText: reservation.calendarSynced
        ? `Thank you for booking a 45-minute strategy session with ${SITE_CONFIG.name}. Your calendar invite is attached and synced.`
        : `Thank you for requesting a 45-minute strategy session with ${SITE_CONFIG.name}. We have reserved this time slot and attached a calendar invite (.ics) — our team will follow up via email or WhatsApp to confirm the final Google Meet link.`,
      referenceId,
      summaryRows: [
        { label: "Reference ID", value: referenceId },
        { label: "Date", value: date },
        { label: "Time", value: `${timeLabel} IST (45 min)` },
        { label: "Topic", value: topic },
        {
          label: "Meeting Link",
          value:
            reservation.meetingUrl ||
            "Shared by our team via email / WhatsApp prior to the call",
        },
      ],
      userMessage: requirements,
    });

    const userText = [
      `Dear ${name},`,
      "",
      reservation.calendarSynced
        ? `Your 45-minute strategy call with ${SITE_CONFIG.name} is confirmed.`
        : `We have reserved your preferred 45-minute strategy call slot with ${SITE_CONFIG.name}. Our team will confirm the final Google Meet link via email or WhatsApp.`,
      "",
      `Reference ID: ${referenceId}`,
      `Date: ${date}`,
      `Time: ${timeLabel} IST`,
      `Topic: ${topic}`,
      "",
      `Requirements: ${requirements}`,
      "",
      `Warm regards,`,
      `Team ${SITE_CONFIG.name}`,
      `${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`,
    ].join("\n");

    const { agency, user, smtpConfigured } = await sendDualEmails(
      {
        subject: `[Innovative X Digital · Strategy Call] ${date} ${timeLabel} IST — ${name} (${referenceId})`,
        replyTo: email,
        text: agencyText,
        html: agencyHtml,
        fields: {
          Reference: referenceId,
          Name: name,
          Email: email,
          Phone: phone,
          Date: date,
          Time: `${timeLabel} IST`,
          Topic: topic,
          Requirements: requirements,
        },
        attachments,
      },
      {
        to: email,
        subject: `Strategy Call ${
          reservation.calendarSynced ? "Confirmed" : "Reserved"
        } — ${date} at ${timeLabel} IST (${referenceId})`,
        text: userText,
        html: userHtml,
        attachments,
      }
    );

    if (!agency.delivered && !user.delivered) {
      if (!reservation.calendarSynced) {
        releaseLocalSlot(date, time);
      }
      return NextResponse.json(
        {
          ok: false,
          referenceId,
          smtpConfigured,
          error: smtpConfigured
            ? `Could not send booking confirmation emails (${agency.error || "SMTP error"}). Please call or WhatsApp us at ${SITE_CONFIG.phone}.`
            : `Email service environment variables (SMTP_USER & SMTP_PASS) are not active on this deployment yet. Please call or WhatsApp us at ${SITE_CONFIG.phone}.`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        date,
        time,
        timeLabel,
        timezone: "IST",
        provider: reservation.provider,
        calendarSynced: reservation.calendarSynced,
        meetingUrl: reservation.meetingUrl,
        icsContent,
        message: reservation.calendarSynced
          ? "Your strategy call is confirmed and synced to our calendar. We've emailed your confirmation and .ics calendar invite."
          : "Your slot is reserved and a calendar invite (.ics) has been sent. Our team will confirm the final Google Meet link via email or WhatsApp.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid booking payload. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
