import { NextResponse } from "next/server";
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isValidEmail,
  sanitizeText,
  validateJsonMutationRequest,
} from "@/lib/security";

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

    console.info("[Innovate X Digital · Creator Program Application]", {
      referenceId,
      name,
      email,
      platform,
      handle,
      niche,
      goalsLength: goals.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Creator Program application submitted! Our talent team reviews applications within 2 working days.",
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
