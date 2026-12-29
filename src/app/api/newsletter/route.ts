import { NextResponse } from "next/server";
import {
  buildEmailTemplate,
  buildUserConfirmationTemplate,
  sendAgencyEmail,
  sendUserConfirmationEmail,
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
    const rate = checkRateLimit(`newsletter:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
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
    const email = sanitizeText(body.email, 254).toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const referenceId = generateReferenceId("IXN");
    const now = new Date();
    const subscribedAt = now.toISOString();
    const subscribedIst = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const agencyHtml = buildEmailTemplate({
      badge: "Newsletter Subscription",
      heading: "New Subscriber",
      referenceId,
      rows: [
        { label: "Subscriber Email", value: email },
        { label: "Subscribed (IST)", value: subscribedIst },
      ],
    });

    const userHtml = buildUserConfirmationTemplate({
      recipientName: "There",
      badge: "Newsletter Confirmed",
      headline: "Welcome to Innovative X Digital",
      introText:
        "You're officially subscribed! Expect actionable digital growth strategies, personal branding playbooks, and creative marketing insights directly from our Hyderabad studio.",
      referenceId,
      summaryRows: [
        { label: "Subscription ID", value: referenceId },
        { label: "Email", value: email },
        { label: "Subscribed On", value: `${subscribedIst} IST` },
      ],
    });

    await Promise.all([
      sendAgencyEmail({
        subject: `[Innovative X Digital] New Newsletter Subscriber: ${email}`,
        replyTo: email,
        text: `New newsletter subscriber: ${email} (${subscribedIst} IST)`,
        html: agencyHtml,
        fields: {
          Reference: referenceId,
          Subscriber: email,
          "Subscribed At": subscribedAt,
        },
      }),
      sendUserConfirmationEmail({
        to: email,
        subject: `Welcome to ${SITE_CONFIG.name} — Subscription Confirmed`,
        text: `Welcome to ${SITE_CONFIG.name}! You're subscribed with ${email}.`,
        html: userHtml,
      }),
    ]);

    console.info("[Innovative X Digital · Newsletter Subscription]", {
      email,
      subscribedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Subscribed! Check your inbox for your welcome confirmation from Innovative X Digital.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process subscription. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
