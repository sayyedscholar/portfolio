import { site } from "@/app/site";

/**
 * Server-only email delivery for résumé access links.
 *
 * EmailJS is the primary sender because the site already uses it for the
 * contact form. It needs one more template whose "To Email" is `{{to_email}}`
 * and whose body prints `{{access_link}}` — the contact-form template delivers
 * to the owner, so it cannot be reused here.
 *
 * Plain SMTP stays as an optional fallback. Without either, payments still
 * unlock the paying browser; the email is a convenience.
 */

const emailjsService =
  process.env.EMAILJS_SERVICE_ID ??
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ??
  "";
const emailjsPublicKey =
  process.env.EMAILJS_PUBLIC_KEY ??
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ??
  "";
const emailjsTemplate = process.env.EMAILJS_RESUME_TEMPLATE_ID ?? "";
const emailjsPrivateKey = process.env.EMAILJS_PRIVATE_KEY ?? "";
const emailjsEndpoint =
  process.env.EMAILJS_API_URL ?? "https://api.emailjs.com/api/v1.0/email/send";

const emailjsConfigured = Boolean(
  emailjsService && emailjsPublicKey && emailjsTemplate,
);

const smtpHost = process.env.SMTP_HOST ?? "smtp.gmail.com";
const smtpPort = Number(process.env.SMTP_PORT ?? 465);
const smtpUser = process.env.SMTP_USER ?? "";
const smtpPass = process.env.SMTP_PASS ?? "";
const smtpFrom =
  process.env.RESUME_EMAIL_FROM ??
  (smtpUser ? `${site.name} <${smtpUser}>` : "");

const smtpConfigured = Boolean(smtpUser && smtpPass && smtpFrom);

/** True when at least one channel can deliver the access link. */
export const emailConfigured = emailjsConfigured || smtpConfigured;

type AccessEmail = {
  to: string;
  /** Signed link that sets the access cookie when opened. */
  link: string;
  /** TTL in seconds, shown to the buyer in days. */
  expiresInSeconds: number;
};

async function sendViaEmailJs({ to, link, expiresInSeconds }: AccessEmail) {
  const response = await fetch(emailjsEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: emailjsService,
      template_id: emailjsTemplate,
      user_id: emailjsPublicKey,
      ...(emailjsPrivateKey ? { accessToken: emailjsPrivateKey } : {}),
      template_params: {
        // EmailJS starter templates use {{email}} for the recipient and
        // {{link}} for the URL; both spellings are sent so either works.
        to_email: to,
        email: to,
        access_link: link,
        link,
        days: Math.max(1, Math.round(expiresInSeconds / 86_400)),
        site_name: site.name,
      },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
  }
}

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char] ?? char,
  );

async function sendViaSmtp({ to, link, expiresInSeconds }: AccessEmail) {
  // Loaded only when SMTP is actually configured.
  const { default: nodemailer } = await import("nodemailer");

  const days = Math.max(1, Math.round(expiresInSeconds / 86_400));
  const subject = `Your résumé access link — ${site.name}`;
  const safeLink = escapeHtml(link);

  const text = [
    `Hi,`,
    ``,
    `Thanks for buying access to ${site.name}'s résumé.`,
    ``,
    `Open it here: ${link}`,
    ``,
    `The link works for ${days} days, on any device. Don't forward it — it is the key.`,
    ``,
    `If you didn't ask for this, ignore the email.`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background:#f4f4f5;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#18181b">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:14px">
      <tr>
        <td style="padding:32px">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#6366f1">Private document</p>
          <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3">Your résumé access link</h1>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#3f3f46">
            Thanks for buying access to ${escapeHtml(site.name)}'s résumé. Use the button below to open it.
          </p>
          <p style="margin:0 0 24px">
            <a href="${safeLink}" style="display:inline-block;padding:12px 22px;border-radius:10px;background:#4f46e5;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600">Open the résumé</a>
          </p>
          <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#52525b">
            The link works for ${days} day${days === 1 ? "" : "s"}, on any device.
            Treat it like a key: don't forward it.
          </p>
          <p style="margin:0;font-size:12px;line-height:1.6;color:#71717a">
            If the button doesn't work, copy this address into your browser:<br />
            <span style="word-break:break-all;color:#4f46e5">${safeLink}</span>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const transport = nodemailer.createTransport({
    host: smtpHost,
    port: Number.isFinite(smtpPort) ? smtpPort : 465,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  await transport.sendMail({ from: smtpFrom, to, subject, text, html });
}

export async function sendResumeAccessEmail(email: AccessEmail) {
  if (emailjsConfigured) {
    try {
      await sendViaEmailJs(email);
      return "emailjs" as const;
    } catch (error) {
      console.error("[resume] EmailJS delivery failed:", error);
      if (!smtpConfigured) return false;
    }
  }

  if (smtpConfigured) {
    try {
      await sendViaSmtp(email);
      return "smtp" as const;
    } catch (error) {
      console.error("[resume] SMTP delivery failed:", error);
    }
  }

  return false;
}
