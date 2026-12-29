import { NextResponse } from "next/server";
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

function normalizeInstagramProfile(
  rawInput: string
): { handle: string; profileUrl: string } | null {
  const input = rawInput.trim();
  if (!input) return null;

  const handlePattern = /^[A-Za-z0-9._]{1,30}$/;

  // Case 1: Full URL
  if (/^https?:\/\//i.test(input) || /^instagram\.com\//i.test(input) || /^www\.instagram\.com\//i.test(input)) {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    try {
      const parsed = new URL(withProto);
      const hostname = parsed.hostname.toLowerCase();
      if (hostname !== "instagram.com" && hostname !== "www.instagram.com") {
        return null;
      }
      const segments = parsed.pathname.split("/").filter(Boolean);
      const candidate = segments[0];
      if (!candidate || ["p", "reel", "reels", "stories", "explore"].includes(candidate.toLowerCase())) {
        return null;
      }
      if (!handlePattern.test(candidate)) return null;
      return {
        handle: `@${candidate}`,
        profileUrl: `https://www.instagram.com/${candidate}/`,
      };
    } catch {
      return null;
    }
  }

  // Case 2: @handle or bare handle
  const stripped = input.startsWith("@") ? input.slice(1) : input;
  if (!handlePattern.test(stripped)) return null;
  return {
    handle: `@${stripped}`,
    profileUrl: `https://www.instagram.com/${stripped}/`,
  };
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
    const rate = checkRateLimit(`ig-audit:${ip}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many audit requests. Please wait a minute and try again.",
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
    if (
      typeof body.companyWebsite === "string" &&
      body.companyWebsite.trim().length > 0
    ) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId("IXA"),
          message: "Instagram audit request received.",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const rawProfile = sanitizeText(body.instagramProfile, 240);
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const businessCategory = sanitizeText(body.businessCategory, 120);

    const normalized = normalizeInstagramProfile(rawProfile);
    if (!normalized) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please enter a valid Instagram profile URL (e.g. https://www.instagram.com/yourhandle/) or @handle.",
        },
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

    if (businessCategory.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please select your business category." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const referenceId = generateReferenceId("IXA");
    const now = new Date();
    const submittedIst = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const agencyHtml = buildEmailTemplate({
      badge: "Free Instagram Audit Request",
      heading: `${normalized.handle} — ${businessCategory}`,
      referenceId,
      rows: [
        { label: "Instagram Handle", value: normalized.handle },
        { label: "Profile URL", value: normalized.profileUrl },
        { label: "Requested By", value: name },
        { label: "Email Address", value: email },
        { label: "Business Category", value: businessCategory },
        { label: "Submitted (IST)", value: submittedIst },
      ],
      messageBody:
        "Please perform a manual review of this profile covering bio & positioning clarity, Reels hooks & content pillars, grid visual consistency, and link-in-bio lead conversion path, then reply directly to the requester within 24–48 working hours.",
    });

    const agencyText = [
      `New Free Instagram Audit Request (${referenceId})`,
      `Handle: ${normalized.handle}`,
      `Profile URL: ${normalized.profileUrl}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Business Category: ${businessCategory}`,
      `Submitted (IST): ${submittedIst}`,
    ].join("\n");

    const userHtml = buildUserConfirmationTemplate({
      recipientName: name,
      badge: "Free Instagram Audit Request",
      headline: `Your Instagram Audit Request Is Queued (${normalized.handle})`,
      introText:
        "Thank you for requesting a free Instagram audit from Innovative X Digital. We do not generate automated fake scores — a strategist from our Hyderabad studio will manually review your profile and email you a personalized breakdown within 24–48 working hours.",
      referenceId,
      summaryRows: [
        { label: "Reference ID", value: referenceId },
        { label: "Instagram Profile", value: normalized.handle },
        { label: "Profile Link", value: normalized.profileUrl },
        { label: "Business Category", value: businessCategory },
        { label: "Submitted On", value: `${submittedIst} IST` },
      ],
      userMessage:
        "What our team will manually review:\n• Bio & Positioning Clarity\n• Reels Hooks & Content Pillars\n• Visual Grid Consistency & Brand Recall\n• Link-in-Bio & Lead Conversion Path",
    });

    const userText = [
      `Dear ${name},`,
      "",
      `We've received your Free Instagram Audit request for ${normalized.handle} (${normalized.profileUrl}).`,
      `Reference ID: ${referenceId}`,
      `Business Category: ${businessCategory}`,
      "",
      "Every profile is manually reviewed by our team (no automated fake scores). Your personalized audit will be emailed within 24–48 working hours.",
      "",
      `Warm regards,`,
      `Team ${SITE_CONFIG.name}`,
      `${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`,
    ].join("\n");

    const { agency, user, smtpConfigured } = await sendDualEmails(
      {
        subject: `[Innovative X Digital · Free Instagram Audit] ${normalized.handle} — ${name} (${referenceId})`,
        replyTo: email,
        text: agencyText,
        html: agencyHtml,
        fields: {
          Reference: referenceId,
          Handle: normalized.handle,
          "Profile URL": normalized.profileUrl,
          Name: name,
          Email: email,
          "Business Category": businessCategory,
        },
      },
      {
        to: email,
        subject: `Instagram Audit Request Received — ${normalized.handle} (${referenceId})`,
        text: userText,
        html: userHtml,
      }
    );

    if (!agency.delivered && !user.delivered) {
      return NextResponse.json(
        {
          ok: false,
          referenceId,
          smtpConfigured,
          error: smtpConfigured
            ? `Email delivery failed (${agency.error || "SMTP error"}). Please WhatsApp your handle to ${SITE_CONFIG.phone}.`
            : `Email service environment variables (SMTP_USER & SMTP_PASS) are not active on this deployment yet. Please WhatsApp your handle to ${SITE_CONFIG.phone}.`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        handle: normalized.handle,
        profileUrl: normalized.profileUrl,
        confirmationSent: user.delivered,
        message:
          "Audit request submitted! No automated scores are generated — our strategy team will manually review your profile and email your personalized audit within 24–48 working hours.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
