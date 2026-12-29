import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site-data";

export interface EmailAttachment {
  filename: string;
  content: string;
  contentType?: string;
}

export interface SendAgencyEmailParams {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
  fields: Record<string, string>;
  attachments?: EmailAttachment[];
}

export interface SendUserConfirmationParams {
  to: string;
  subject: string;
  text: string;
  html: string;
  attachments?: EmailAttachment[];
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

function getSmtpTransporter() {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  if (!smtpUser || !smtpPass) return null;

  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  return {
    smtpUser,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    }),
  };
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.replace(/\s+/g, "").trim()
  );
}

/**
 * Internal agency notification email template (sent to innovativexdigital@gmail.com)
 */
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
      <div style="background:#0d3320;padding:24px 28px;color:#ffffff;border-bottom:3px solid #D4922A;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#4ade80;">
          ${escapeHtml(params.badge)}
        </div>
        <h1 style="margin:8px 0 0;font-size:22px;font-weight:700;color:#ffffff;">
          ${escapeHtml(params.heading)}
        </h1>
        <div style="margin-top:6px;font-size:12px;color:rgba(255,255,255,0.75);">
          Reference ID: <strong style="color:#D4922A;">${escapeHtml(params.referenceId)}</strong>
        </div>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          ${rowsHtml}
        </table>
        ${messageSection}
        <p style="margin:24px 0 0;font-size:12px;color:#6b7280;">
          Sent automatically from the ${escapeHtml(SITE_CONFIG.name)} website. Reply directly to this email to respond to the client.
        </p>
      </div>
    </div>
  </body>
</html>`;
}

/**
 * Professional branded confirmation / auto-reply email sent to the user's entered email address
 */
export function buildUserConfirmationTemplate(params: {
  recipientName: string;
  badge: string;
  headline: string;
  introText: string;
  referenceId: string;
  summaryRows: Array<{ label: string; value: string }>;
  userMessage?: string;
}): string {
  const rowsHtml = params.summaryRows
    .map(
      (r) => `
      <tr>
        <td style="padding:9px 12px;border-bottom:1px solid #dcebe2;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#1B5E38;width:150px;vertical-align:top;">
          ${escapeHtml(r.label)}
        </td>
        <td style="padding:9px 12px;border-bottom:1px solid #dcebe2;font-size:14px;color:#111111;vertical-align:top;">
          ${escapeHtml(r.value)}
        </td>
      </tr>`
    )
    .join("");

  const copySection = params.userMessage
    ? `
      <div style="margin-top:16px;padding:14px 16px;background:#ffffff;border:1px solid #dcebe2;border-radius:10px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">
          Copy of Your Message
        </div>
        <div style="font-size:13.5px;line-height:1.68;color:#333333;white-space:pre-wrap;">${escapeHtml(
          params.userMessage
        )}</div>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px 16px;background:#f4faf6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:18px;overflow:hidden;box-shadow:0 8px 30px rgba(13,51,32,0.08);">
      <!-- Header Banner -->
      <div style="background:linear-gradient(135deg,#0d3320 0%,#1B5E38 100%);padding:30px 32px;color:#ffffff;border-bottom:4px solid #D4922A;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#4ade80;">
          ${escapeHtml(params.badge)}
        </div>
        <h1 style="margin:10px 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:700;line-height:1.25;color:#ffffff;">
          ${escapeHtml(params.headline)}
        </h1>
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:rgba(255,255,255,0.72);">
          Innovative X Digital &middot; We Build Brands That Move.
        </div>
      </div>

      <!-- Body -->
      <div style="padding:30px 32px;">
        <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#111111;">
          Dear <strong>${escapeHtml(params.recipientName)}</strong>,
        </p>
        <p style="margin:0 0 22px;font-size:14.5px;line-height:1.75;color:#4b5563;">
          ${escapeHtml(params.introText)}
        </p>

        <!-- Reference Summary Card -->
        <div style="background:#f4faf6;border-left:4px solid #1B5E38;border-radius:12px;padding:18px 20px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#1B5E38;margin-bottom:10px;">
            Submission Summary &middot; Ref: <span style="color:#b87a22;">${escapeHtml(params.referenceId)}</span>
          </div>
          <table style="width:100%;border-collapse:collapse;">
            ${rowsHtml}
          </table>
          ${copySection}
        </div>

        <!-- What Happens Next -->
        <div style="margin-top:24px;padding-top:20px;border-top:1px solid #e5e7eb;">
          <div style="font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#1B5E38;margin-bottom:12px;">
            What Happens Next
          </div>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;font-size:13.5px;color:#374151;line-height:1.6;">
                <strong style="color:#1B5E38;">01. Review:</strong> Our strategy team reviews your goals and requirements.
              </td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:13.5px;color:#374151;line-height:1.6;">
                <strong style="color:#1B5E38;">02. Response:</strong> We get back to you within <strong>1&ndash;2 working days</strong> (Mon&ndash;Sat, 10:00 AM &ndash; 6:00 PM IST).
              </td>
            </tr>
            <tr>
              <td style="padding:6px 0;font-size:13.5px;color:#374151;line-height:1.6;">
                <strong style="color:#1B5E38;">03. Strategy Call:</strong> We connect for a tailored growth roadmap built around your brand.
              </td>
            </tr>
          </table>
        </div>

        <!-- Direct Action Buttons -->
        <div style="margin-top:26px;">
          <a href="${escapeHtml(SITE_CONFIG.whatsappHref)}" style="display:inline-block;background:#1B5E38;color:#ffffff;text-decoration:none;font-size:13.5px;font-weight:600;padding:12px 22px;border-radius:9px;margin-right:10px;margin-bottom:8px;">
            WhatsApp Studio Desk &rarr;
          </a>
          <a href="${escapeHtml(SITE_CONFIG.instagramUrl)}" style="display:inline-block;background:#fdf3e3;color:#b87a22;border:1px solid #D4922A;text-decoration:none;font-size:13.5px;font-weight:600;padding:11px 20px;border-radius:9px;margin-bottom:8px;">
            Follow ${escapeHtml(SITE_CONFIG.instagramHandle)}
          </a>
        </div>

        <!-- Signature -->
        <div style="margin-top:28px;padding-top:20px;border-top:1px solid #e5e7eb;font-size:14px;line-height:1.7;color:#374151;">
          Warm regards,<br />
          <strong style="color:#111111;">Team ${escapeHtml(SITE_CONFIG.name)}</strong><br />
          <span style="font-size:12.5px;color:#6b7280;">Strategy &times; Creativity &times; Technology &times; Performance</span>
        </div>
      </div>

      <!-- Footer -->
      <div style="background:#111111;padding:20px 32px;color:rgba(255,255,255,0.65);font-size:12px;line-height:1.7;">
        <div style="color:#ffffff;font-weight:600;margin-bottom:4px;">${escapeHtml(SITE_CONFIG.name)}</div>
        <div>${escapeHtml(SITE_CONFIG.address.full)}</div>
        <div style="margin-top:4px;">
          Phone: <a href="${escapeHtml(SITE_CONFIG.phoneHref)}" style="color:#4ade80;text-decoration:none;">${escapeHtml(SITE_CONFIG.phone)}</a>
          &nbsp;&middot;&nbsp;
          Email: <a href="mailto:${escapeHtml(SITE_CONFIG.email)}" style="color:#D4922A;text-decoration:none;">${escapeHtml(SITE_CONFIG.email)}</a>
          &nbsp;&middot;&nbsp;
          Web: <a href="${escapeHtml(SITE_CONFIG.url)}" style="color:#ffffff;text-decoration:none;">${escapeHtml(SITE_CONFIG.domain)}</a>
        </div>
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
  const fromAddress =
    process.env.SMTP_FROM?.trim() ||
    (process.env.SMTP_USER?.trim()
      ? `"${SITE_CONFIG.name} Website" <${process.env.SMTP_USER.trim()}>`
      : undefined);

  // 1. Primary: Gmail SMTP or Custom SMTP via Nodemailer
  const smtp = getSmtpTransporter();
  if (smtp) {
    try {
      await smtp.transporter.sendMail({
        from: fromAddress || `"${SITE_CONFIG.name} Website" <${smtp.smtpUser}>`,
        to: receiver,
        replyTo: params.replyTo,
        subject: params.subject,
        text: params.text,
        html: params.html,
        ...(params.attachments ? { attachments: params.attachments } : {}),
      });

      return { delivered: true, provider: "smtp" };
    } catch (err) {
      console.error("[Email Service · Agency SMTP Error]", err);
    }
  }

  // 2. Secondary: Resend HTTP API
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
      console.error("[Email Service · Agency Resend Error]", res.status, errText);
    } catch (err) {
      console.error("[Email Service · Agency Resend Exception]", err);
    }
  }

  // 3. Zero-config HTTP Relay via FormSubmit.co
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

/**
 * Sends a professional confirmation email from Innovative X Digital to the user's entered email address.
 */
export async function sendUserConfirmationEmail(
  params: SendUserConfirmationParams
): Promise<EmailDeliveryResult> {
  const companyEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONFIG.email;

  // 1. Primary: Gmail SMTP via Nodemailer
  const smtp = getSmtpTransporter();
  if (smtp) {
    try {
      await smtp.transporter.sendMail({
        from:
          process.env.SMTP_FROM?.trim() ||
          `"${SITE_CONFIG.name}" <${smtp.smtpUser}>`,
        to: params.to,
        replyTo: companyEmail,
        subject: params.subject,
        text: params.text,
        html: params.html,
        ...(params.attachments ? { attachments: params.attachments } : {}),
      });

      return { delivered: true, provider: "smtp" };
    } catch (err) {
      console.error("[Email Service · User Confirmation SMTP Error]", err);
    }
  }

  // 2. Secondary: Resend HTTP API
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
          to: [params.to],
          reply_to: companyEmail,
          subject: params.subject,
          html: params.html,
          text: params.text,
        }),
      });

      if (res.ok) {
        return { delivered: true, provider: "resend" };
      }
      const errText = await res.text();
      console.error(
        "[Email Service · User Confirmation Resend Error]",
        res.status,
        errText
      );
    } catch (err) {
      console.error("[Email Service · User Confirmation Resend Exception]", err);
    }
  }

  return {
    delivered: false,
    provider: "log-only",
    error: "SMTP_USER/SMTP_PASS or RESEND_API_KEY not configured",
  };
}

/**
 * Sends both the internal agency notification AND the branded user confirmation
 * over a single shared Gmail SMTP connection (preventing concurrent login throttling).
 */
export async function sendDualEmails(
  agencyParams: SendAgencyEmailParams,
  userParams: SendUserConfirmationParams
): Promise<{
  agency: EmailDeliveryResult;
  user: EmailDeliveryResult;
  smtpConfigured: boolean;
}> {
  const receiver =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONFIG.email;
  const smtp = getSmtpTransporter();

  if (smtp) {
    let agency: EmailDeliveryResult = {
      delivered: false,
      provider: "smtp",
    };
    let user: EmailDeliveryResult = {
      delivered: false,
      provider: "smtp",
    };

    try {
      await smtp.transporter.sendMail({
        from:
          process.env.SMTP_FROM?.trim() ||
          `"${SITE_CONFIG.name} Website" <${smtp.smtpUser}>`,
        to: receiver,
        replyTo: agencyParams.replyTo,
        subject: agencyParams.subject,
        text: agencyParams.text,
        html: agencyParams.html,
        ...(agencyParams.attachments
          ? { attachments: agencyParams.attachments }
          : {}),
      });
      agency = { delivered: true, provider: "smtp" };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Agency SMTP failed";
      console.error("[Email Service · Dual Agency SMTP Error]", msg);
      agency = { delivered: false, provider: "smtp", error: msg };
    }

    try {
      await smtp.transporter.sendMail({
        from:
          process.env.SMTP_FROM?.trim() ||
          `"${SITE_CONFIG.name}" <${smtp.smtpUser}>`,
        to: userParams.to,
        replyTo: receiver,
        subject: userParams.subject,
        text: userParams.text,
        html: userParams.html,
        ...(userParams.attachments
          ? { attachments: userParams.attachments }
          : {}),
      });
      user = { delivered: true, provider: "smtp" };
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "User confirmation SMTP failed";
      console.error("[Email Service · Dual User SMTP Error]", msg);
      user = { delivered: false, provider: "smtp", error: msg };
    }

    smtp.transporter.close();
    return { agency, user, smtpConfigured: true };
  }

  // Fallback if SMTP_USER / SMTP_PASS are not set in this environment
  const [agency, user] = await Promise.all([
    sendAgencyEmail(agencyParams),
    sendUserConfirmationEmail(userParams),
  ]);

  return { agency, user, smtpConfigured: false };
}
