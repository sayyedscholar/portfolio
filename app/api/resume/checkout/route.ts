import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { RESUME_PRICE } from "@/app/resume/access";
import {
  paymentsConfigured,
  razorpayKeyId,
  razorpayKeySecret,
} from "@/app/resume/payments";

type PaymentLink = {
  id?: string;
  short_url?: string;
  error?: { description?: string };
};

/**
 * Creates a Razorpay payment link for ₹100 and returns its hosted URL.
 * The signature-verified callback lives at /resume/unlock.
 */
export async function POST(request: NextRequest) {
  if (!paymentsConfigured) {
    return NextResponse.json({ configured: false }, { status: 503 });
  }

  // Same-origin only, so the endpoint cannot be used as a link farm.
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }

  // Razorpay does not ask for an address on a payment link, so the buyer types
  // one on our gate and it is prefilled on the checkout page. Without it there
  // is nowhere to email the access link, and the payment arrives with no email.
  const payload = (await request.json().catch(() => null)) as {
    email?: unknown;
  } | null;
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const emailValid =
    email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const callbackUrl = new URL("/resume/unlock", request.nextUrl.origin);
  const authorization = `Basic ${Buffer.from(
    `${razorpayKeyId}:${razorpayKeySecret}`,
  ).toString("base64")}`;

  let response: Response;
  try {
    response = await fetch("https://api.razorpay.com/v1/payment_links", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authorization,
      },
      body: JSON.stringify({
        amount: RESUME_PRICE * 100,
        currency: "INR",
        accept_partial: false,
        description: "Resume access",
        // Razorpay caps reference_id at 40 characters; a UUID with dashes
        // plus the prefix is 43 and is rejected with "amount: cannot be blank".
        reference_id: `resume-${randomUUID().replaceAll("-", "")}`,
        callback_url: callbackUrl.toString(),
        callback_method: "get",
        notes: { product: "resume-access" },
        ...(emailValid
          ? { customer: { email }, notify: { email: true } }
          : {}),
      }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "network" }, { status: 502 });
  }

  const body = (await response.json().catch(() => ({}))) as PaymentLink;

  if (!response.ok || !body.short_url) {
    console.error(
      "[resume] Razorpay payment link failed:",
      response.status,
      body?.error?.description ?? "unknown error",
    );
    return NextResponse.json({ error: "checkout_failed" }, { status: 502 });
  }

  return NextResponse.json(
    { url: body.short_url, id: body.id },
    { headers: { "Cache-Control": "no-store" } },
  );
}
