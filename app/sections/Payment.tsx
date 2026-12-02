"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaCoffee, FaCopy, FaCheck, FaQrcode, FaHeart } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import SectionHeader from "../components/SectionHeader";
import { site } from "../site";

const amounts = [100, 200, 500, 1000];
const MIN_AMOUNT = 100;

export default function Payment() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [amount, setAmount] = useState(MIN_AMOUNT);
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const upiLink = useMemo(() => {
    const params = new URLSearchParams({
      pa: site.upiId,
      pn: site.upiPayee,
      am: String(amount),
      cu: "INR",
      tn: t("support.buyMeCoffee"),
    });
    // URLSearchParams escapes "@" in the UPI handle as %40; UPI apps expect it
    // literal. The QR is generated from this string, so it must be exact.
    return `upi://pay?${params.toString().replace(/%40/g, "@")}`;
  }, [amount, t]);

  // Encoded exactly once: the route decodes it back to the string above.
  const qrSrc = `/api/qr?data=${encodeURIComponent(upiLink)}`;

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(site.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="support" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.optional")}
          title={t("support.title")}
          highlight={t("support.titleHighlight")}
          subtitle={t("support.subtitle")}
        />

        <div className="card mt-10 grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <label className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
              {t("support.amountLabel")}
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value)}
                  aria-pressed={amount === value}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    amount === value
                      ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
                      : "border border-black/[0.06] bg-white/60 text-ink-600 hover:text-ink-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-white"
                  }`}
                >
                  ₹{value}
                </button>
              ))}
              <div className="flex items-center gap-1 rounded-lg border border-black/[0.06] bg-white/60 px-2 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="text-sm text-ink-500 dark:text-ink-400">₹</span>
                <input
                  type="number"
                  min={MIN_AMOUNT}
                  value={amount}
                  onChange={(event) =>
                    setAmount(
                      Math.max(MIN_AMOUNT, Number(event.target.value) || MIN_AMOUNT),
                    )
                  }
                  aria-label={t("payment.customAmount")}
                  className="w-16 bg-transparent py-2 text-sm font-semibold outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <code className="rounded-lg border border-black/[0.06] bg-white/60 px-3 py-1.5 font-mono text-sm dark:border-white/10 dark:bg-white/[0.03]">
                {site.upiId}
              </code>
              <button
                type="button"
                onClick={copyUpi}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.06] bg-white/60 px-2.5 py-1.5 text-xs font-medium text-ink-600 hover:text-primary-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-primary-300"
                aria-label={t("support.copyUPI")}
              >
                {copied ? (
                  <FaCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
                ) : (
                  <FaCopy className="h-3.5 w-3.5" aria-hidden />
                )}
                {copied ? t("support.copied") : t("support.copyUPI")}
              </button>
            </div>

            <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
              {t("support.otherApps")} · {t("support.minimumAmount")}: ₹{MIN_AMOUNT}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={upiLink}
              className="btn btn-primary"
              aria-label={`${t("support.payWith")} ₹${amount} ${t("support.upiId")}`}
            >
              <FaCoffee className="h-4 w-4" aria-hidden />
              {t("support.payWith")} ₹{amount}
            </a>
            <button
              type="button"
              onClick={() => setShowQr((open) => !open)}
              aria-expanded={showQr}
              className="btn btn-secondary text-sm"
            >
              <FaQrcode className="h-3.5 w-3.5" aria-hidden />
              {showQr ? t("support.hideQR") : t("support.showQR")}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {showQr && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              className="mt-4 flex flex-col items-center gap-2"
            >
              <div className="rounded-2xl border border-black/[0.06] bg-white p-3 shadow-sm dark:border-white/10">
                <Image
                  src={qrSrc}
                  alt={`UPI QR code for ₹${amount} to ${site.upiPayee}`}
                  width={200}
                  height={200}
                  unoptimized
                  className="h-[200px] w-[200px]"
                />
              </div>
              <p className="text-xs text-ink-500 dark:text-ink-400">
                {t("support.scanQR")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-500 dark:text-ink-400">
          <FaHeart className="h-3.5 w-3.5 text-rose-500" aria-hidden />
          {t("support.thankYou")}
        </p>
      </div>
    </section>
  );
}
