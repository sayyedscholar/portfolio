#!/usr/bin/env node
/**
 * Prints a résumé access link for a buyer who paid by UPI.
 *
 *   npm run access:link -- 7
 *
 * The link embeds a signed token, expires on its own, and never reveals the
 * résumé password. Use the same RESUME_ACCESS_SECRET (or Razorpay key secret)
 * as production — the default is read from `.env.local`.
 */
import { createHmac } from "node:crypto";

try {
  process.loadEnvFile?.(".env.local");
} catch {
  // No local env file — fall back to real environment variables.
}

const secret =
  process.env.RESUME_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;

if (!secret) {
  console.error(
    "Missing secret. Set RESUME_ACCESS_SECRET (or RAZORPAY_KEY_SECRET) in\n" +
      ".env.local to the same value used in Vercel, then run this again.",
  );
  process.exit(1);
}

const days = Number(process.argv[2] ?? 7);
if (!Number.isFinite(days) || days <= 0 || days > 30) {
  console.error("Days must be a number between 1 and 30.");
  process.exit(1);
}

const expires = Math.floor(Date.now() / 1000) + Math.round(days * 86_400);
const signature = createHmac("sha256", secret)
  .update(`resume-access:${expires}`)
  .digest("hex");
const token = `${expires}.${signature}`;

const base = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-amaanullah.vercel.app"
).replace(/\/$/, "");

console.log(`\nAccess link, valid for ${days} day${days === 1 ? "" : "s"}:\n`);
console.log(`${base}/resume/unlock?code=${token}\n`);
console.log("Send this to the buyer instead of the password. The link expires by itself.\n");
