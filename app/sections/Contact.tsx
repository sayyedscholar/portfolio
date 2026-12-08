"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { useProfile } from "../lib/data";
import SectionHeader from "../components/SectionHeader";
import { mailtoHref, site } from "../site";

const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const canSendWithEmailJs = Boolean(
  emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey,
);

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};

type Status = "idle" | "sending" | "sent" | "openedEmail" | "error";

export default function Contact() {
  const { t } = useLanguage();
  const profile = useProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (data: FormValues) => {
    // Honeypot: real people never fill this in.
    if (data.company) return;

    setStatus("sending");

    if (!canSendWithEmailJs) {
      const href = mailtoHref(
        data.subject,
        `${data.message}\n\n— ${data.name}\n${data.email}`,
      );
      window.location.href = href;
      setStatus("openedEmail");
      return;
    }

    try {
      const result = await emailjs.send(
        emailjsConfig.serviceId!,
        emailjsConfig.templateId!,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_name: site.name,
        },
        emailjsConfig.publicKey!,
      );

      if (result.status !== 200) throw new Error(`EmailJS ${result.status}`);
      setStatus("sent");
      reset();
    } catch (error) {
      console.error("EmailJS error", error);
      setStatus("error");
    }
  };

  const contactItems = [
    {
      icon: FaEnvelope,
      label: t("contact.email"),
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: FaPhone,
      label: t("contact.phone"),
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: FaMapMarkerAlt,
      label: t("contact.location"),
      value: profile.location,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-y border-black/[0.06] bg-white/40 py-20 sm:py-24 dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.contact")}
          title={t("contact.title")}
          highlight={t("contact.titleHighlight")}
          subtitle={t("contact.subtitle")}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <div className="space-y-3">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-300">
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-words text-sm font-medium hover:text-primary-600 dark:hover:text-primary-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.06] bg-white/60 px-3 py-2 text-xs font-medium text-ink-600 hover:text-primary-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-primary-300"
              >
                <FaGithub className="h-3.5 w-3.5" aria-hidden /> GitHub
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.06] bg-white/60 px-3 py-2 text-xs font-medium text-ink-600 hover:text-primary-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-primary-300"
              >
                <FaLinkedin className="h-3.5 w-3.5" aria-hidden /> LinkedIn
              </a>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
              {t("contact.createDesc")}
            </p>
          </div>

          <div className="card p-5 sm:p-7">
            {!canSendWithEmailJs && (
              <p className="mb-5 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                {t("contact.form.directNote")}
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-ink-500 dark:text-ink-400"
                  >
                    {t("contact.form.name")}
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder={t("contact.form.namePlaceholder")}
                    aria-invalid={Boolean(errors.name)}
                    className="field"
                    {...register("name", {
                      required: `${t("contact.form.name")} ${t("contact.form.required")}`,
                    })}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-ink-500 dark:text-ink-400"
                  >
                    {t("contact.form.email")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t("contact.form.emailPlaceholder")}
                    aria-invalid={Boolean(errors.email)}
                    className="field"
                    {...register("email", {
                      required: `${t("contact.form.email")} ${t("contact.form.required")}`,
                      pattern: {
                        value: /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/,
                        message: t("contact.form.invalidEmail"),
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium text-ink-500 dark:text-ink-400"
                >
                  {t("contact.form.subject")}
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder={t("contact.form.subjectPlaceholder")}
                  aria-invalid={Boolean(errors.subject)}
                  className="field"
                  {...register("subject", {
                    required: `${t("contact.form.subject")} ${t("contact.form.required")}`,
                  })}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-ink-500 dark:text-ink-400"
                >
                  {t("contact.form.message")}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder={t("contact.form.messagePlaceholder")}
                  aria-invalid={Boolean(errors.message)}
                  className="field resize-none"
                  {...register("message", {
                    required: `${t("contact.form.message")} ${t("contact.form.required")}`,
                  })}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Honeypot */}
              <div className="hidden" aria-hidden>
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("company")}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span
                      aria-hidden
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    />
                    {t("contact.form.sending")}
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="h-4 w-4" aria-hidden />
                    {t("contact.form.send")}
                  </>
                )}
              </button>

              <p aria-live="polite" className="text-center text-xs">
                {status === "sent" && (
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {t("contact.form.successMessage")}
                  </span>
                )}
                {status === "openedEmail" && (
                  <span className="text-ink-500 dark:text-ink-400">
                    {t("contact.form.openedEmail")}{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium text-primary-700 underline dark:text-primary-300"
                    >
                      {site.email}
                    </a>
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-500">
                    {t("contact.form.failed")}{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium underline"
                    >
                      {site.email}
                    </a>
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
