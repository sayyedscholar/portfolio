"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FaArrowLeft,
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaLockOpen,
  FaQrcode,
  FaShieldAlt,
} from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useProfile } from "../lib/data";
import { site } from "../site";
import {
  RESUME_PASSWORD_HASH,
  RESUME_PRICE,
  RESUME_UNLOCK_KEY,
} from "./access";
import ResumeDocument from "./ResumeDocument";

type Phase = "checking" | "locked" | "opening" | "unlocked";
type Mode = "password" | "pay";

export type PaymentNotice = "pending" | "invalid";

type Props = {
  /** Verified gateway payment, resolved from the signed cookie on the server. */
  paid?: boolean;
  /** True when Razorpay keys are configured; falls back to manual UPI. */
  gateway?: boolean;
  paymentNotice?: PaymentNotice | null;
};

const OPEN_DURATION = 1050;

async function sha256Hex(value: string) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Web Crypto is unavailable in this browser.");
  }
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value.normalize("NFC")),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

/** Length-independent comparison, so a wrong guess does not reveal a prefix. */
function hashesMatch(a: string, b: string) {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let index = 0; index < length; index += 1) {
    diff |= (a.charCodeAt(index) || 0) ^ (b.charCodeAt(index) || 0);
  }
  return diff === 0;
}

export default function ResumeGate({
  paid = false,
  gateway = false,
  paymentNotice = null,
}: Props) {
  const { t, isRTL } = useLanguage();
  const profile = useProfile();
  const reduceMotion = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("checking");
  const [mode, setMode] = useState<Mode>("password");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [shake, setShake] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);
  const [payBusy, setPayBusy] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const focusOnUnlock = useRef(false);

  const isOpen = phase === "opening" || phase === "unlocked";

  const nameWords = profile.name.split(/\s+/).filter(Boolean);
  const initials = (
    (nameWords[0]?.charAt(0) ?? "") +
    (nameWords.length > 1 ? nameWords[nameWords.length - 1].charAt(0) : "")
  ).toUpperCase();

  const price = String(RESUME_PRICE);

  const upiLink = useMemo(() => {
    const params = new URLSearchParams({
      pa: site.upiId,
      pn: site.upiPayee,
      am: price,
      cu: "INR",
      tn: t("resume.gate.upiNote"),
    });
    // UPI apps expect a literal "@" in the handle, not "%40".
    return `upi://pay?${params.toString().replace(/%40/g, "@")}`;
  }, [price, t]);

  const qrSrc = `/api/qr?data=${encodeURIComponent(upiLink)}`;

  const receiptHref = useMemo(() => {
    const subject = t("resume.gate.receiptSubject");
    const body = t("resume.gate.receiptBody").replace("{price}", price);
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [price, t]);

  // A verified payment outranks the per-tab password unlock.
  useEffect(() => {
    if (paid) {
      focusOnUnlock.current = true;
      setPhase("unlocked");
      return;
    }
    try {
      if (sessionStorage.getItem(RESUME_UNLOCK_KEY) === "1") {
        setPhase("unlocked");
        return;
      }
    } catch {
      // Safari private mode and friends — fall through to the lock.
    }
    setPhase("locked");
  }, [paid]);

  useEffect(() => {
    if (phase !== "unlocked" || !focusOnUnlock.current) return;
    // AnimatePresence unmounts the gate before the document commits, so wait
    // for the heading to appear instead of focusing straight away.
    let frame = 0;
    let tries = 0;
    const tryFocus = () => {
      const title = document.getElementById("resume-title");
      if (title) {
        title.focus({ preventScroll: true });
        focusOnUnlock.current = false;
        return;
      }
      if (tries < 40) {
        tries += 1;
        frame = window.requestAnimationFrame(tryFocus);
      }
    };
    frame = window.requestAnimationFrame(tryFocus);
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (mode === "password" && phase === "locked") {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [mode, phase]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const unlock = useCallback(() => {
    try {
      sessionStorage.setItem(RESUME_UNLOCK_KEY, "1");
    } catch {
      // Storage disabled: the page stays open for this visit anyway.
    }
    focusOnUnlock.current = true;
    setPhase("opening");
    timerRef.current = window.setTimeout(
      () => {
        setPhase("unlocked");
        window.scrollTo({ top: 0, behavior: "auto" });
      },
      reduceMotion ? 60 : OPEN_DURATION,
    );
  }, [reduceMotion]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;

    const candidate = password.trim();
    if (!candidate) {
      setError(t("resume.gate.empty"));
      setShake(true);
      inputRef.current?.focus();
      return;
    }

    setBusy(true);
    setError(null);

    try {
      const hash = await sha256Hex(candidate);
      if (hashesMatch(hash, RESUME_PASSWORD_HASH)) {
        setPassword("");
        unlock();
        return;
      }

      // Slows down scripted guessing without punishing an honest typo.
      const penalty = Math.min(attempts * 400, 2400);
      if (penalty > 0) {
        await new Promise((resolve) => setTimeout(resolve, penalty));
      }
      setAttempts((count) => count + 1);
      setError(t("resume.gate.wrong"));
      setShake(true);
      setPassword("");
      inputRef.current?.focus();
    } catch {
      setError(t("resume.gate.unavailable"));
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!shake) return;
    const timeout = window.setTimeout(() => setShake(false), 500);
    return () => window.clearTimeout(timeout);
  }, [shake]);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(site.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const startCheckout = async () => {
    if (payBusy) return;
    setEmailTouched(true);
    if (!emailValid) {
      setPayError(t("resume.gate.emailInvalid"));
      return;
    }
    setPayBusy(true);
    setPayError(null);
    try {
      const response = await fetch("/api/resume/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const data = (await response.json()) as { url?: string };
      if (!data.url) throw new Error("missing_url");
      window.location.assign(data.url);
    } catch {
      setPayError(t("resume.gate.gatewayFailed"));
      setPayBusy(false);
    }
  };

  const manualActions = (
    <>
      <a
        href={upiLink}
        className={`btn w-full ${
          gateway ? "btn-secondary text-sm" : "btn-primary mt-4"
        }`}
        aria-label={t("resume.gate.payButton").replace("{price}", price)}
      >
        {t("resume.gate.payButton").replace("{price}", price)}
      </a>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setShowQr((open) => !open)}
          aria-expanded={showQr}
          className="btn btn-secondary text-sm"
        >
          <FaQrcode className="h-3.5 w-3.5" aria-hidden />
          {showQr ? t("resume.gate.hideQr") : t("resume.gate.showQr")}
        </button>
        <button
          type="button"
          onClick={copyUpi}
          className="btn btn-secondary text-sm"
        >
          {copied ? (
            <FaCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
          ) : (
            <FaCopy className="h-3.5 w-3.5" aria-hidden />
          )}
          {copied ? t("resume.gate.copied") : t("resume.gate.copyUpi")}
        </button>
      </div>

      <p className="mt-2 text-center">
        <code className="font-mono text-xs text-ink-500 dark:text-ink-400">
          {site.upiId}
        </code>
      </p>

      <AnimatePresence initial={false}>
        {showQr && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            className="mt-3 flex flex-col items-center gap-2"
          >
            <div className="rounded-2xl border border-black/[0.06] bg-white p-3 shadow-sm dark:border-white/10">
              <Image
                src={qrSrc}
                alt={t("resume.gate.qrAlt").replace("{price}", price)}
                width={180}
                height={180}
                unoptimized
                className="h-[180px] w-[180px]"
              />
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              {t("resume.gate.scanQr")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={receiptHref}
        className="btn btn-secondary mt-3 w-full text-sm"
      >
        <FaEnvelope className="h-3.5 w-3.5" aria-hidden />
        {t("resume.gate.emailReceipt")}
      </a>

      <p className="mt-3 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
        {t("resume.gate.manualNote")}
      </p>
    </>
  );

  // Avoid flashing the lock for a tab that has already unlocked this session.
  if (phase === "checking") {
    return (
      <div
        className="shell pb-24 pt-24 sm:pt-28"
        aria-busy="true"
        aria-live="polite"
      >
        <div className="mx-auto h-[70vh] max-w-5xl" />
        <noscript>
          <div className="mx-auto max-w-md text-center">
            <h1 className="text-2xl font-bold tracking-tight">
              {t("resume.gate.title")}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              {t("resume.gate.noscript")}
            </p>
          </div>
        </noscript>
      </div>
    );
  }

  return (
    <div className="shell pb-24 pt-24 sm:pt-28">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "unlocked" ? (
          <motion.div
            key="document"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ResumeDocument />
          </motion.div>
        ) : (
          <motion.div
            key="gate"
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.22 }}
            className="no-print mx-auto max-w-5xl"
          >
            <div className="no-print mb-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-primary-600 dark:text-ink-400 dark:hover:text-primary-300"
              >
                <FaArrowLeft className="h-3.5 w-3.5" aria-hidden />
                {t("resume.back")}
              </Link>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[auto_minmax(0,26rem)] lg:justify-center lg:gap-16">
              {/* ── The book ─────────────────────────────────────────── */}
              <motion.div
                animate={
                  reduceMotion || isOpen ? undefined : { y: [0, -7, 0] }
                }
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative mx-auto w-full max-w-xs"
              >
                <div
                  aria-hidden
                  className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.2),transparent_72%)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(129,140,248,0.26),transparent_72%)]"
                />

                <div
                  className="group relative mx-auto aspect-[3/4] w-[min(72vw,19rem)] [perspective:1600px] sm:w-[19rem]"
                  aria-hidden="true"
                >
                  <div
                    className="relative h-full w-full [transform-style:preserve-3d]"
                    style={{ transform: "rotateX(6deg)" }}
                  >
                    {/* Page block, visible once the cover swings away */}
                    <div className="absolute inset-0 overflow-hidden rounded-s-[4px] rounded-e-xl bg-[linear-gradient(105deg,#f7f2e7_0%,#efe7d6_55%,#e6dcc7_100%)] shadow-[0_30px_60px_-24px_rgba(2,6,23,0.55)] dark:bg-[linear-gradient(105deg,#e9e2d2_0%,#ded4c0_100%)]">
                      <div
                        className={`absolute inset-y-0 w-3 ${
                          isRTL
                            ? "right-0 bg-[linear-gradient(270deg,rgba(15,23,42,0.28),transparent)]"
                            : "left-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.28),transparent)]"
                        }`}
                      />
                      <div className="flex h-full flex-col justify-center gap-2.5 px-8">
                        <span className="h-2 w-2/3 rounded-full bg-ink-900/15" />
                        <span className="h-1.5 w-full rounded-full bg-ink-900/10" />
                        <span className="h-1.5 w-5/6 rounded-full bg-ink-900/10" />
                        <span className="mt-4 h-1.5 w-full rounded-full bg-ink-900/10" />
                        <span className="h-1.5 w-4/5 rounded-full bg-ink-900/10" />
                        <span className="h-1.5 w-full rounded-full bg-ink-900/10" />
                        <span className="mt-4 h-1.5 w-3/4 rounded-full bg-ink-900/10" />
                        <span className="h-1.5 w-full rounded-full bg-ink-900/10" />
                        <span className="h-1.5 w-2/3 rounded-full bg-ink-900/10" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-8 pb-6">
                        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-ink-900/30">
                          {t("resume.documentTitle")}
                        </span>
                        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-ink-900/30">
                          {String(RESUME_PRICE)}
                        </span>
                      </div>
                    </div>

                    {/* Page edges */}
                    <div className="absolute inset-y-1.5 -end-1.5 w-3 rounded-e-lg bg-[linear-gradient(90deg,#e7ddc9,#f7f2e7)] shadow-[2px_0_6px_-2px_rgba(2,6,23,0.25)] [transform:translateZ(-4px)]" />
                    <div className="absolute inset-y-3 -end-2.5 w-3 rounded-e-lg bg-[linear-gradient(90deg,#ded2bb,#efe7d6)] [transform:translateZ(-8px)]" />

                    {/* Cover — the door that opens */}
                    <motion.div
                      data-cover="true"
                      className={`absolute inset-0 [transform-style:preserve-3d] ${
                        isRTL ? "origin-right" : "origin-left"
                      }`}
                      initial={false}
                      animate={{ rotateY: isOpen ? (isRTL ? 158 : -158) : 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: OPEN_DURATION / 1000,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      {/* Front */}
                      <div
                        className="absolute inset-0 overflow-hidden rounded-s-[4px] rounded-e-xl border border-white/15 bg-[linear-gradient(135deg,#0a1220_0%,#121f36_42%,#0a1424_78%,#060b14_100%)] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_24px_60px_-20px_rgba(2,6,23,0.75)] dark:shadow-[0_0_0_1px_rgba(148,163,184,0.18),0_28px_70px_-18px_rgba(0,0,0,0.9)]"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <div
                          className={`absolute inset-y-0 w-3 ${
                            isRTL
                              ? "right-0 bg-[linear-gradient(270deg,rgba(0,0,0,0.55),rgba(255,255,255,0.06))]"
                              : "left-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.55),rgba(255,255,255,0.06))]"
                          }`}
                        />
                        <div className="absolute inset-y-0 start-3 w-px bg-white/15" />
                        <div className="absolute inset-[10px] rounded-lg border border-white/15" />
                        <div className="absolute inset-[14px] rounded-md border border-white/[0.06]" />

                        <div className="relative flex h-full flex-col items-center justify-between px-7 py-8 text-center">
                          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.34em] text-primary-200/80">
                            {t("resume.gate.kicker")}
                          </p>

                          <div className="flex flex-col items-center">
                            <span className="relative grid h-20 w-20 place-items-center rounded-full border border-white/20 bg-white/[0.04]">
                              <span className="absolute inset-1.5 rounded-full border border-dashed border-white/15" />
                              <FaLock className="h-6 w-6 text-primary-200" aria-hidden />
                            </span>

                            <span className="mt-6 flex items-center gap-3">
                              <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/35" />
                              <span className="text-[0.5rem] font-semibold uppercase tracking-[0.3em] text-white/45">
                                {initials.split("").join(" ")}
                              </span>
                              <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/35" />
                            </span>

                            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                              {t("resume.documentTitle")}
                            </h2>
                            <p className="mt-1 text-[0.7rem] font-medium tracking-wide text-white/55">
                              {profile.name}
                            </p>
                          </div>

                          <p className="flex items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-white/35">
                            <span className="h-1 w-1 rounded-full bg-primary-300" />
                            {mode === "pay"
                              ? t("resume.gate.openHintPay").replace(
                                  "{price}",
                                  price,
                                )
                              : t("resume.gate.openHint")}
                          </p>
                        </div>

                        {/* Foil sheen */}
                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.10)_46%,transparent_56%)] transition-transform duration-700 group-hover:translate-x-6" />
                      </div>

                      {/* Inside of the cover */}
                      <div
                        className="absolute inset-0 overflow-hidden rounded-s-[4px] rounded-e-xl border border-black/40 bg-[linear-gradient(135deg,#131a2b,#0a0f1a)]"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <div className="absolute inset-3 rounded-lg border border-white/10" />
                        <div className="flex h-full items-center justify-center">
                          <span className="text-[0.55rem] font-semibold uppercase tracking-[0.32em] text-white/25">
                            {t("resume.gate.kicker")}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* ── Unlock panel ─────────────────────────────────────── */}
              <div className="card mx-auto w-full max-w-md p-6 sm:p-8">
                <p className="eyebrow">{t("resume.gate.kicker")}</p>
                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                  {t("resume.gate.title")}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {t("resume.gate.body").replace("{price}", price)}
                </p>

                {paymentNotice && (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-800 dark:text-amber-200"
                  >
                    {t(
                      paymentNotice === "pending"
                        ? "resume.gate.paymentPending"
                        : "resume.gate.paymentInvalid",
                    )}
                  </p>
                )}

                <div
                  role="group"
                  aria-label={t("resume.gate.methodLabel")}
                  className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-black/[0.06] bg-black/[0.03] p-1 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <button
                    type="button"
                    onClick={() => setMode("password")}
                    aria-pressed={mode === "password"}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      mode === "password"
                        ? "bg-white text-ink-900 shadow-sm dark:bg-white/10 dark:text-white"
                        : "text-ink-500 hover:text-ink-800 dark:text-ink-400 dark:hover:text-ink-100"
                    }`}
                  >
                    {t("resume.gate.passwordTab")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("pay")}
                    aria-pressed={mode === "pay"}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      mode === "pay"
                        ? "bg-white text-ink-900 shadow-sm dark:bg-white/10 dark:text-white"
                        : "text-ink-500 hover:text-ink-800 dark:text-ink-400 dark:hover:text-ink-100"
                    }`}
                  >
                    {t("resume.gate.payTab").replace("{price}", price)}
                  </button>
                </div>

                <div className="mt-5">
                  <AnimatePresence mode="wait" initial={false}>
                    {mode === "password" ? (
                      <motion.form
                        key="password"
                        onSubmit={handleSubmit}
                        noValidate
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className={shake ? "shake" : undefined}
                      >
                        <label
                          htmlFor="resume-password"
                          className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400"
                        >
                          {t("resume.gate.passwordLabel")}
                        </label>
                        <div className="relative mt-2">
                          <input
                            ref={inputRef}
                            id="resume-password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => {
                              setPassword(event.target.value);
                              if (error) setError(null);
                            }}
                            placeholder={t("resume.gate.passwordPlaceholder")}
                            autoComplete="off"
                            spellCheck={false}
                            disabled={busy || phase === "opening"}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={error ? "resume-password-error" : undefined}
                            className="field pe-12"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((visible) => !visible)}
                            aria-label={
                              showPassword
                                ? t("resume.gate.hidePassword")
                                : t("resume.gate.showPassword")
                            }
                            aria-pressed={showPassword}
                            className="absolute inset-y-0 end-0 grid w-11 place-items-center rounded-e-xl text-ink-400 transition-colors hover:text-ink-700 dark:hover:text-ink-100"
                          >
                            {showPassword ? (
                              <FaEyeSlash className="h-4 w-4" aria-hidden />
                            ) : (
                              <FaEye className="h-4 w-4" aria-hidden />
                            )}
                          </button>
                        </div>

                        {error && (
                          <p
                            id="resume-password-error"
                            role="alert"
                            className="mt-2 text-sm text-rose-600 dark:text-rose-400"
                          >
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={busy || !password.trim()}
                          className="btn btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <FaLockOpen className="h-4 w-4" aria-hidden />
                          {busy
                            ? t("resume.gate.checking")
                            : t("resume.gate.unlock")}
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="pay"
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        {gateway ? (
                          <>
                            <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                              {t("resume.gate.gatewayBody").replace(
                                "{price}",
                                price,
                              )}
                            </p>

                            <label
                              htmlFor="resume-email"
                              className="mt-4 block text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400"
                            >
                              {t("resume.gate.emailLabel")}
                            </label>
                            <input
                              id="resume-email"
                              type="email"
                              dir="ltr"
                              inputMode="email"
                              autoComplete="email"
                              spellCheck={false}
                              value={email}
                              onChange={(event) => {
                                setEmail(event.target.value);
                                setEmailTouched(false);
                                if (payError) setPayError(null);
                              }}
                              onBlur={() => setEmailTouched(true)}
                              placeholder={t("resume.gate.emailPlaceholder")}
                              aria-invalid={
                                emailTouched && !emailValid ? true : undefined
                              }
                              aria-describedby="resume-email-hint"
                              className="field mt-2"
                              disabled={payBusy}
                            />
                            <p
                              id="resume-email-hint"
                              className={`mt-2 text-xs leading-relaxed ${
                                emailTouched && !emailValid
                                  ? "text-rose-600 dark:text-rose-400"
                                  : "text-ink-500 dark:text-ink-400"
                              }`}
                            >
                              {emailTouched && !emailValid
                                ? t("resume.gate.emailInvalid")
                                : t("resume.gate.emailHint")}
                            </p>

                            <button
                              type="button"
                              onClick={startCheckout}
                              disabled={payBusy || !emailValid}
                              className="btn btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              <FaShieldAlt className="h-4 w-4" aria-hidden />
                              {payBusy
                                ? t("resume.gate.gatewayOpening")
                                : t("resume.gate.gatewayButton").replace(
                                    "{price}",
                                    price,
                                  )}
                            </button>

                            <p className="mt-2 text-xs leading-relaxed text-ink-500 dark:text-ink-400">
                              {t("resume.gate.gatewayNote")}
                            </p>

                            {payError && (
                              <p
                                role="alert"
                                className="mt-2 text-sm text-rose-600 dark:text-rose-400"
                              >
                                {payError}
                              </p>
                            )}

                            <details className="mt-4 border-t border-black/[0.06] pt-3 dark:border-white/10">
                              <summary className="cursor-pointer text-sm font-medium text-ink-600 transition-colors hover:text-ink-900 dark:text-ink-300 dark:hover:text-white">
                                {t("resume.gate.manualToggle")}
                              </summary>
                              <div className="mt-3">{manualActions}</div>
                            </details>
                          </>
                        ) : (
                          <>
                            <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                              {t("resume.gate.payBody").replace("{price}", price)}
                            </p>
                            {manualActions}
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {phase === "opening" ? t("resume.gate.unlocking") : ""}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
