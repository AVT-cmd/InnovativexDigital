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

const ALLOWED_PLATFORMS = new Set([
  "Instagram",
  "YouTube",
  "LinkedIn",
  "Multi-Platform",
]);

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
    const rate = checkRateLimit(`creator:${ip}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many applications submitted. Please wait a minute.",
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
      typeof body.companyUrl === "string" &&
      body.companyUrl.trim().length > 0
    ) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: generateReferenceId("IXC"),
          message: "Application received.",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const rawPlatform = sanitizeText(body.platform, 40);
    const platform = ALLOWED_PLATFORMS.has(rawPlatform)
      ? rawPlatform
      : "Instagram";
    const handle = sanitizeText(body.handle, 160);
    const niche = sanitizeText(body.niche, 120);
    const goals = sanitizeText(body.goals, 1200);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (handle.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please include your social handle or channel URL.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const referenceId = generateReferenceId("IXC");
    const now = new Date();
    const receivedAtIso = now.toISOString();
    const receivedAtIst = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const agencyHtml = buildEmailTemplate({
      badge: "Creator Program Application",
      heading: `${name} — ${platform}`,
      referenceId,
      rows: [
        { label: "Creator Name", value: name },
        { label: "Email Address", value: email },
        { label: "Primary Platform", value: platform },
        { label: "Handle / Link", value: handle },
        { label: "Content Type", value: niche || "Not specified" },
        { label: "Submitted (IST)", value: receivedAtIst },
      ],
      messageBody: goals,
    });

    const agencyText = [
      `New Creator Program Application (${referenceId})`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Platform: ${platform}`,
      `Handle: ${handle}`,
      `Content Type: ${niche || "Not specified"}`,
      "",
      "Goals:",
      goals,
    ].join("\n");

    const userHtml = buildUserConfirmationTemplate({
      recipientName: name,
      badge: "Creator Program Application",
      headline: "We've Received Your Creator Program Application",
      introText:
        "Thank you for applying to the Innovative X Digital Creator Program. Our talent & creator partnerships team is reviewing your profile and goals and will get back to you within 2–5 working days.",
      referenceId,
      summaryRows: [
        { label: "Reference ID", value: referenceId },
        { label: "Platform", value: platform },
        { label: "Handle", value: handle },
        { label: "Content Type", value: niche || "Creator" },
        { label: "Submitted On", value: `${receivedAtIst} IST` },
      ],
      userMessage: goals,
    });

    const userText = [
      `Dear ${name},`,
      "",
      `Thank you for applying to the ${SITE_CONFIG.name} Creator Program!`,
      `Reference ID: ${referenceId}`,
      `Platform: ${platform} (${handle})`,
      "",
      "Our creator partnerships team reviews every application carefully and will respond within 2-5 working days.",
      "",
      `Warm regards,`,
      `Team ${SITE_CONFIG.name}`,
      `${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`,
    ].join("\n");

    const {
      agency: agencyDelivery,
      user: userDelivery,
      smtpConfigured,
    } = await sendDualEmails(
      {
        subject: `[Innovative X Digital · Creator Program] ${name} (${handle})`,
        replyTo: email,
        text: agencyText,
        html: agencyHtml,
        fields: {
          Reference: referenceId,
          Name: name,
          Email: email,
          Platform: platform,
          Handle: handle,
          "Content Type": niche || "Not specified",
          Goals: goals,
        },
      },
      {
        to: email,
        subject: `Application Received — Innovative X Digital Creator Program (${referenceId})`,
        text: userText,
        html: userHtml,
      }
    );

    console.info("[Innovative X Digital · Creator Program Application]", {
      referenceId,
      name,
      email,
      platform,
      handle,
      smtpConfigured,
      agencyDelivered: agencyDelivery.delivered,
      userConfirmationDelivered: userDelivery.delivered,
      receivedAt: receivedAtIso,
    });

    if (!agencyDelivery.delivered && !userDelivery.delivered) {
      return NextResponse.json(
        {
          ok: false,
          referenceId,
          smtpConfigured,
          error: smtpConfigured
            ? `Email delivery failed (${agencyDelivery.error || "SMTP error"}). Please try again or email ${SITE_CONFIG.email}.`
            : `Email service environment variables (SMTP_USER & SMTP_PASS) are not active on this deployment yet. Please add them in Vercel Settings → Environment Variables and redeploy.`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        emailDelivered: agencyDelivery.delivered,
        confirmationSent: userDelivery.delivered,
        message:
          "Creator Program application submitted! A confirmation email has been sent to your inbox, and our talent team will review it within 2 working days.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid application payload. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
