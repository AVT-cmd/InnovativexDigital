import { NextResponse } from "next/server";
import { buildEmailTemplate, sendAgencyEmail } from "@/lib/email";
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isValidEmail,
  sanitizeText,
  validateJsonMutationRequest,
} from "@/lib/security";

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
    const subscribedAt = new Date().toISOString();

    const html = buildEmailTemplate({
      badge: "Newsletter Subscription",
      heading: "New Subscriber",
      referenceId,
      rows: [
        { label: "Subscriber Email", value: email },
        { label: "Subscribed At", value: subscribedAt },
      ],
    });

    await sendAgencyEmail({
      subject: `[Innovate X Digital] New Newsletter Subscriber: ${email}`,
      replyTo: email,
      text: `New newsletter subscriber: ${email} (${subscribedAt})`,
      html,
      fields: {
        Reference: referenceId,
        Subscriber: email,
        "Subscribed At": subscribedAt,
      },
    });

    console.info("[Innovate X Digital · Newsletter Subscription]", {
      email,
      subscribedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Subscribed! You'll receive growth insights from Innovate X Digital.",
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
