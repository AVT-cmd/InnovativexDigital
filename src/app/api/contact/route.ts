import { NextResponse } from "next/server";
import {
  checkRateLimit,
  generateReferenceId,
  getClientIp,
  isValidEmail,
  sanitizeText,
} from "@/lib/security";

const ALLOWED_INQUIRY_TYPES = new Set([
  "Brand Collaboration",
  "Performance Marketing & SEO",
  "Content Creation & Video",
  "Website Design & Development",
  "Talent & Careers",
]);

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 6, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions. Please try again in a moment.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const body = await request.json();

    // Honeypot spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: generateReferenceId("IXD"),
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const company = sanitizeText(body.company, 120);
    const rawType = sanitizeText(body.inquiryType, 60);
    const inquiryType = ALLOWED_INQUIRY_TYPES.has(rawType)
      ? rawType
      : "Brand Collaboration";
    const message = sanitizeText(body.message, 2000);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please share a few details about your goals or project.",
        },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId("IXD");

    // Structured server-side log ready for CRM / email webhook integration
    console.info("[Innovate X Digital · Contact Inquiry]", {
      referenceId,
      inquiryType,
      name,
      email,
      company,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Inquiry received. Our team responds within 1–2 working days (Mon–Sat, 10 AM – 6 PM IST).",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
