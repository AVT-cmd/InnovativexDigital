import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site-data";

export interface SendAgencyEmailParams {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
  fields: Record<string, string>;
}

export interface EmailDeliveryResult {
  delivered: boolean;
  provider: "smtp" | "resend" | "formsubmit" | "log-only";
  error?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildEmailTemplate(params: {
  badge: string;
  heading: string;
  referenceId: string;
  rows: Array<{ label: string; value: string }>;
  messageBody?: string;
}): string {
  const rowsHtml = params.rows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:13px;font-weight:600;color:#1B5E38;width:160px;vertical-align:top;">
          ${escapeHtml(r.label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111111;vertical-align:top;">
          ${escapeHtml(r.value)}
        </td>
      </tr>`
    )
    .join("");

  const messageSection = params.messageBody
    ? `
      <div style="margin-top:20px;padding:16px 18px;background:#f4faf6;border-left:4px solid #1B5E38;border-radius:8px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1B5E38;margin-bottom:8px;">
          Message Details
        </div>
        <div style="font-size:14px;line-height:1.7;color:#111111;white-space:pre-wrap;">${escapeHtml(
          params.messageBody
        )}</div>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f7f8f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
      <div style="background:#0d3320;padding:24px 28px;color:#ffffff;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#4ade80;">
          ${escapeHtml(params.badge)}
        </div>
        <h1 style="margin:8px 0 0;font-size:22px;font-weight:700;color:#ffffff;">
          ${escapeHtml(params.heading)}
        </h1>
        <div style="margin-top:6px;font-size:12px;color:rgba(255,255,255,0.72);">
          Reference ID: <strong style="color:#D4922A;">${escapeHtml(params.referenceId)}</strong>
        </div>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          ${rowsHtml}
        </table>
        ${messageSection}
        <p style="margin:24px 0 0;font-size:12px;color:#6b7280;">
          Sent automatically from the ${escapeHtml(SITE_CONFIG.name)} website contact service. Reply directly to this email to respond to the sender.
        </p>
      </div>
    </div>
  </body>
</html>`;
}

export async function sendAgencyEmail(
  params: SendAgencyEmailParams
): Promise<EmailDeliveryResult> {
  const receiver =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONFIG.email;

  // 1. Primary: Gmail SMTP or Custom SMTP via Nodemailer
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  if (smtpUser && smtpPass) {
    try {
      const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${SITE_CONFIG.name} Website" <${smtpUser}>`,
        to: receiver,
        replyTo: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
      });

      return { delivered: true, provider: "smtp" };
    } catch (err) {
      console.error("[Email Service · SMTP Error]", err);
    }
  }

  // 2. Secondary: Resend HTTP API (if RESEND_API_KEY is configured on Vercel)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM?.trim() ||
            `${SITE_CONFIG.name} <onboarding@resend.dev>`,
          to: [receiver],
          reply_to: params.replyTo,
          subject: params.subject,
          html: params.html,
          text: params.text,
        }),
      });

      if (res.ok) {
        return { delivered: true, provider: "resend" };
      }
      const errText = await res.text();
      console.error("[Email Service · Resend Error]", res.status, errText);
    } catch (err) {
      console.error("[Email Service · Resend Exception]", err);
    }
  }

  // 3. Zero-config HTTP Relay via FormSubmit.co (delivers directly to innovativexdigital@gmail.com)
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(receiver)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: SITE_CONFIG.url,
          Referer: `${SITE_CONFIG.url}/contact`,
        },
        body: JSON.stringify({
          _subject: params.subject,
          _template: "table",
          _captcha: "false",
          ...(params.replyTo ? { _replyto: params.replyTo } : {}),
          ...params.fields,
        }),
      }
    );

    if (res.ok) {
      return { delivered: true, provider: "formsubmit" };
    }
    const errText = await res.text();
    console.error("[Email Service · FormSubmit Error]", res.status, errText);
    return {
      delivered: false,
      provider: "log-only",
      error: `Relay HTTP ${res.status}`,
    };
  } catch (err) {
    console.error("[Email Service · FormSubmit Exception]", err);
    return {
      delivered: false,
      provider: "log-only",
      error: err instanceof Error ? err.message : "Email transport failed",
    };
  }
}
