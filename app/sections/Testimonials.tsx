"use client";

import { FaQuoteLeft } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import SectionHeader from "../components/SectionHeader";
import portfolioData from "../../data/portfolio.json";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
};

const testimonials = portfolioData.testimonials as Testimonial[];

export default function Testimonials() {
  const { t } = useLanguage();

  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-y border-black/[0.06] bg-white/40 py-20 sm:py-24 dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.references")}
          title={t("testimonials.title")}
          highlight={t("testimonials.titleHighlight")}
          subtitle={t("testimonials.subtitle")}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className="card p-6 sm:p-8">
              <FaQuoteLeft
                className="h-5 w-5 text-primary-400/70"
                aria-hidden
              />
              <blockquote className="mt-4 text-[0.975rem] leading-relaxed text-ink-700 dark:text-ink-200">
                {testimonial.content}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-black/[0.06] pt-5 dark:border-white/10">
                <span
                  aria-hidden
                  className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-sm font-bold text-white"
                >
                  {testimonial.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    {testimonial.name}
                  </span>
                  <span className="block text-xs text-ink-500 dark:text-ink-400">
                    {testimonial.role}
                    {testimonial.company ? ` · ${testimonial.company}` : ""}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
