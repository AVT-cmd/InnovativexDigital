import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  isValidEmail,
  sanitizeText,
} from "@/lib/security";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`newsletter:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const body = await request.json();
    const email = sanitizeText(body.email, 254).toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    console.info("[Innovate X Digital · Newsletter Subscription]", {
      email,
      subscribedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Subscribed! You'll receive growth insights from Innovate X Digital.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process subscription. Please try again." },
      { status: 400 }
    );
  }
}
