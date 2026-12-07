import type { Metadata } from "next";
import { cookies } from "next/headers";
import { experience, site } from "../site";
import { RESUME_ACCESS_COOKIE } from "./access";
import { paymentsConfigured, verifyResumeAccessToken } from "./payments";
import ResumeGate, { type PaymentNotice } from "./ResumeGate";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role} with ${experience.label} of experience.`,
  robots: { index: false, follow: true },
};

type PageProps = {
  searchParams: Promise<{ payment?: string }>;
};

const NOTICES: PaymentNotice[] = ["pending", "invalid"];

export default async function ResumePage({ searchParams }: PageProps) {
  const [cookieStore, params] = await Promise.all([cookies(), searchParams]);

  const paid = verifyResumeAccessToken(
    cookieStore.get(RESUME_ACCESS_COOKIE)?.value,
  );
  const paymentNotice = NOTICES.find((notice) => notice === params.payment);

  return (
    <ResumeGate
      paid={paid}
      gateway={paymentsConfigured}
      paymentNotice={paymentNotice ?? null}
    />
  );
}
