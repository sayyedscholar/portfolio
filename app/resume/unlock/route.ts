import { after, NextResponse, type NextRequest } from "next/server";
import { site } from "@/app/site";
import {
  RESUME_ACCESS_COOKIE,
  RESUME_ACCESS_TTL_SECONDS,
} from "@/app/resume/access";
import { emailConfigured, sendResumeAccessEmail } from "@/app/resume/mailer";
import {
  createResumeAccessToken,
  fetchPaidPayment,
  paymentsConfigured,
  verifyPaymentLinkCallback,
  verifyResumeAccessToken,
} from "@/app/resume/payments";

/**
 * Two ways in, both without the owner's password:
 *
 *  - Razorpay redirects here after checkout. The signature is the proof of
 *    payment, so a verified visit unlocks the résumé and emails the buyer a
 *    link they can open on another device.
 *  - The emailed link arrives as `?code=`, a signed token we issued ourselves.
 *
 * No database in either path.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const goToResume = (payment?: string) => {
    const url = new URL("/resume", request.nextUrl.origin);
    if (payment) url.searchParams.set("payment", payment);
    return NextResponse.redirect(url, {
      headers: { "Cache-Control": "no-store" },
    });
  };

  const withAccessCookie = <T extends NextResponse>(response: T, token: string) => {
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
  };

  // Emailed link: the token is its own proof, no gateway callback needed.
  const code = params.get("code");
  if (code) {
    if (!verifyResumeAccessToken(code)) return goToResume("invalid");
    return withAccessCookie(goToResume(), code);
  }

  const status = params.get("razorpay_payment_link_status") ?? "";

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

  const paymentId = params.get("razorpay_payment_id") ?? "";
  const response = withAccessCookie(goToResume(), token);

  // The cookie already opens the document in this browser; the email lets the
  // buyer open it later on any device. Failure here must never block access.
  if (emailConfigured && paymentId) {
    const link = `${site.url}/resume/unlock?code=${encodeURIComponent(token)}`;

    after(async () => {
      try {
        const payment = await fetchPaidPayment(paymentId);
        if (!payment?.email) return;

        await sendResumeAccessEmail({
          to: payment.email,
          link,
          expiresInSeconds: RESUME_ACCESS_TTL_SECONDS,
        });
      } catch (error) {
        console.error("[resume] access email failed:", error);
      }
    });
  }

  return response;
}
