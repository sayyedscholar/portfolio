import { createHmac, timingSafeEqual } from "node:crypto";
import { RESUME_ACCESS_TTL_SECONDS, RESUME_PRICE } from "./access";

/**
 * Server-only payment helpers.
 *
 * Two different signatures are involved:
 *  - Razorpay signs the payment-link callback (key secret).
 *  - We sign our own access cookie (RESUME_ACCESS_SECRET, falling back to the
 *    Razorpay key secret) so it cannot be forged in the browser.
 *
 * Nothing here is imported by a client component.
 */

export const razorpayKeyId = process.env.RAZORPAY_KEY_ID ?? "";
export const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET ?? "";

const accessSecret = process.env.RESUME_ACCESS_SECRET || razorpayKeySecret;

/** Both key halves are required before the gateway option is offered. */
export const paymentsConfigured = Boolean(razorpayKeyId && razorpayKeySecret);

const hmac = (value: string, secret: string) =>
  createHmac("sha256", secret).update(value).digest("hex");

/** Constant-time compare that also tolerates different lengths. */
const sameSignature = (expected: string, received: string) => {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(received, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
};

export function createResumeAccessToken(now = Date.now()): string | null {
  if (!accessSecret) return null;
  const expires = Math.floor(now / 1000) + RESUME_ACCESS_TTL_SECONDS;
  return `${expires}.${hmac(`resume-access:${expires}`, accessSecret)}`;
}

export function verifyResumeAccessToken(
  token: string | undefined | null,
  now = Date.now(),
): boolean {
  if (!token || !accessSecret) return false;
  const [expiresRaw, signature] = token.split(".");
  if (!expiresRaw || !signature) return false;

  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || expires * 1000 <= now) return false;

  return sameSignature(hmac(`resume-access:${expires}`, accessSecret), signature);
}

type PaymentLinkCallback = {
  paymentLinkId: string;
  referenceId: string;
  status: string;
  paymentId: string;
  signature: string;
};

/**
 * Razorpay payment-link signature:
 * HMAC-SHA256(`${link_id}|${reference_id}|${status}|${payment_id}`, key_secret)
 * https://razorpay.com/docs/payments/payment-links/apis/
 */
export function verifyPaymentLinkCallback({
  paymentLinkId,
  referenceId,
  status,
  paymentId,
  signature,
}: PaymentLinkCallback): boolean {
  if (!razorpayKeySecret) return false;
  if (!paymentLinkId || !status || !paymentId || !signature) return false;
  // Only links this site created count. Other links on the same Razorpay
  // account use a different reference prefix, so their callbacks cannot be
  // replayed here.
  if (!referenceId.startsWith("resume-")) return false;

  const payload = [paymentLinkId, referenceId, status, paymentId].join("|");
  return sameSignature(hmac(payload, razorpayKeySecret), signature);
}

type RazorpayPayment = {
  status?: string;
  amount?: number;
  currency?: string;
  email?: string;
};

/**
 * Reads the payer's email back from Razorpay. The callback only carries a
 * payment id, and the buyer's address lives on the payment itself. Matching
 * amount and currency keeps a call from any other link out of this flow.
 */
export async function fetchPaidPayment(paymentId: string) {
  if (!paymentsConfigured || !paymentId) return null;

  const authorization = `Basic ${Buffer.from(
    `${razorpayKeyId}:${razorpayKeySecret}`,
  ).toString("base64")}`;

  try {
    const response = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`,
      {
        headers: { Authorization: authorization },
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!response.ok) return null;

    const payment = (await response.json()) as RazorpayPayment;
    if (payment.status !== "captured") return null;
    if (payment.currency !== "INR" || payment.amount !== RESUME_PRICE * 100) {
      return null;
    }

    const email = payment.email?.trim().toLowerCase();
    return { email: email && email.includes("@") ? email : null };
  } catch {
    return null;
  }
}
