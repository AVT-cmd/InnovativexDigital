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

const ALLOWED_INQUIRY_TYPES = new Set([
  "Digital Growth (SEO & Performance Ads)",
  "Personal Branding",
  "Creative Studio (Branding, Video & Design)",
  "Tech + AI (Websites, E-Commerce, Apps, CRM)",
  "Creator Program",
  "Talent Management",
  "Brand Partnership Help",
  "Career / Job Application",
  "Talent & Careers",
  "Brand Collaboration",
  "Performance Marketing & SEO",
  "Content Creation & Video",
  "Content Creation Services",
  "Brand Management",
  "SEO & Google Ads",
  "Website Design & Development",
  "Something Else",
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
    const rate = checkRateLimit(`contact:${ip}`, 6, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions. Please try again in a moment.",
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
          referenceId: generateReferenceId("IXD"),
          message: "Thank you. Your inquiry has been received.",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const company = sanitizeText(body.company, 120);
    const rawType = sanitizeText(body.inquiryType, 80);
    const inquiryType = ALLOWED_INQUIRY_TYPES.has(rawType)
      ? rawType
      : "Digital Growth (SEO & Performance Ads)";
    const message = sanitizeText(body.message, 2000);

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

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please share a few details about your goals or project.",
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const referenceId = generateReferenceId("IXD");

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
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
