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
    const now = new Date();
    const receivedAtIso = now.toISOString();
    const receivedAtIst = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 1. Internal notification email to Innovative X Digital
    const agencyHtml = buildEmailTemplate({
      badge: "New Website Inquiry",
      heading: `${inquiryType} — ${name}`,
      referenceId,
      rows: [
        { label: "Full Name", value: name },
        { label: "Email Address", value: email },
        { label: "Enquiry Type", value: inquiryType },
        ...(company ? [{ label: "Category / Role", value: company }] : []),
        { label: "Submitted (IST)", value: receivedAtIst },
      ],
      messageBody: message,
    });

    const agencyText = [
      `New Innovative X Digital Website Inquiry (${referenceId})`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Enquiry Type: ${inquiryType}`,
      company ? `Category / Role: ${company}` : "",
      `Submitted (IST): ${receivedAtIst}`,
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    // 2. Professional confirmation / auto-reply email to the user's entered email
    const userHtml = buildUserConfirmationTemplate({
      recipientName: name,
      badge: "Inquiry Confirmation",
      headline: "Thank You for Reaching Out to Innovative X Digital",
      introText: `We have received your message regarding "${inquiryType}". Our team in Hyderabad is reviewing your details and will connect with you shortly with a tailored next step.`,
      referenceId,
      summaryRows: [
        { label: "Reference ID", value: referenceId },
        { label: "Enquiry Topic", value: inquiryType },
        { label: "Submitted On", value: `${receivedAtIst} IST` },
      ],
      userMessage: message,
    });

    const userText = [
      `Dear ${name},`,
      "",
      `Thank you for contacting ${SITE_CONFIG.name}. We have received your inquiry regarding "${inquiryType}".`,
      "",
      `Reference ID: ${referenceId}`,
      `Submitted On: ${receivedAtIst} IST`,
      "",
      "Copy of Your Message:",
      message,
      "",
      "What Happens Next:",
      "01. Our strategy team reviews your goals and requirements.",
      "02. We respond within 1-2 working days (Mon-Sat, 10:00 AM - 6:00 PM IST).",
      "03. For urgent queries, call or WhatsApp us at +91 8074 951 015.",
      "",
      `Warm regards,`,
      `Team ${SITE_CONFIG.name}`,
      `${SITE_CONFIG.address.full}`,
      `${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`,
    ].join("\n");

    const {
      agency: agencyDelivery,
      user: userDelivery,
      smtpConfigured,
    } = await sendDualEmails(
      {
        subject: `[Innovative X Digital] ${inquiryType} from ${name} (${referenceId})`,
        replyTo: email,
        text: agencyText,
        html: agencyHtml,
        fields: {
          Reference: referenceId,
          Name: name,
          Email: email,
          "Enquiry Type": inquiryType,
          Category: company || "General",
          Message: message,
        },
      },
      {
        to: email,
        subject: `We've Received Your Inquiry — Innovative X Digital (${referenceId})`,
        text: userText,
        html: userHtml,
      }
    );

    console.info("[Innovative X Digital · Contact Inquiry]", {
      referenceId,
      inquiryType,
      name,
      email,
      smtpConfigured,
      agencyProvider: agencyDelivery.provider,
      agencyDelivered: agencyDelivery.delivered,
      agencyError: agencyDelivery.error,
      userConfirmationProvider: userDelivery.provider,
      userConfirmationDelivered: userDelivery.delivered,
      userError: userDelivery.error,
      receivedAt: receivedAtIso,
    });

    if (!agencyDelivery.delivered && !userDelivery.delivered) {
      return NextResponse.json(
        {
          ok: false,
          referenceId,
          smtpConfigured,
          error: smtpConfigured
            ? `Email delivery failed (${agencyDelivery.error || "SMTP error"}). Please call or WhatsApp us at ${SITE_CONFIG.phone}.`
            : `Email service environment variables (SMTP_USER & SMTP_PASS) are not active on this Vercel deployment yet. Please add them in Vercel Settings → Environment Variables for Production & Preview and redeploy, or contact us at ${SITE_CONFIG.email}.`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        smtpConfigured,
        emailDelivered: agencyDelivery.delivered,
        confirmationSent: userDelivery.delivered,
        message: userDelivery.delivered
          ? "Message received! We've sent a confirmation email to your inbox and our team will respond within 1–2 working days (Mon–Sat, 10 AM – 6 PM IST)."
          : "Message received by our team! We will respond within 1–2 working days (Mon–Sat, 10 AM – 6 PM IST).",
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
