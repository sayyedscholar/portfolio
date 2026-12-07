import { NextResponse, type NextRequest } from "next/server";
import {
  RESUME_ACCESS_COOKIE,
  RESUME_ACCESS_TTL_SECONDS,
} from "@/app/resume/access";
import {
  createResumeAccessToken,
  paymentsConfigured,
  verifyPaymentLinkCallback,
} from "@/app/resume/payments";

/**
 * Razorpay redirects here after checkout. The signature is the proof of
 * payment, so a verified visit unlocks the résumé for a week without any
 * database or manual step.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const status = params.get("razorpay_payment_link_status") ?? "";

  const goToResume = (payment?: string) => {
    const url = new URL("/resume", request.nextUrl.origin);
    if (payment) url.searchParams.set("payment", payment);
    return NextResponse.redirect(url, {
      headers: { "Cache-Control": "no-store" },
    });
  };

  if (!paymentsConfigured) return goToResume("unavailable");
  if (status !== "paid") return goToResume("pending");

  const valid = verifyPaymentLinkCallback({
    paymentLinkId: params.get("razorpay_payment_link_id") ?? "",
    referenceId: params.get("razorpay_payment_link_reference_id") ?? "",
    status,
    paymentId: params.get("razorpay_payment_id") ?? "",
    signature: params.get("razorpay_signature") ?? "",
  });

  if (!valid) return goToResume("invalid");

  const token = createResumeAccessToken();
  if (!token) return goToResume("invalid");

  const response = goToResume();
  const forwardedProto = request.headers.get("x-forwarded-proto");
  response.cookies.set(RESUME_ACCESS_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure:
      forwardedProto === "https" || request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: RESUME_ACCESS_TTL_SECONDS,
  });

  return response;
}
