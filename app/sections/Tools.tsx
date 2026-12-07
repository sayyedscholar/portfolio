"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { MdCalculate, MdFormatQuote, MdGamepad, MdPalette } from "react-icons/md";
import { FaWrench } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import SectionHeader from "../components/SectionHeader";

const TicTacToe = dynamic(() => import("../components/TicTacToe"), {
  ssr: false,
});
const PasswordGenerator = dynamic(
  () => import("../components/PasswordGenerator"),
  { ssr: false },
);
const ColorPicker = dynamic(() => import("../components/ColorPicker"), {
  ssr: false,
});
const QuoteGenerator = dynamic(() => import("../components/QuoteGenerator"), {
  ssr: false,
});
const Calculator = dynamic(() => import("../components/Calculator"), {
  ssr: false,
});

const tools = [
  {
    id: "tictactoe",
    nameKey: "tools.names.tictactoe",
    icon: MdGamepad,
    component: TicTacToe,
  },
  {
    id: "password",
    nameKey: "tools.names.password",
    icon: FaWrench,
    component: PasswordGenerator,
  },
  {
    id: "colorpicker",
    nameKey: "tools.names.colour",
    icon: MdPalette,
    component: ColorPicker,
  },
  {
    id: "quotes",
    nameKey: "tools.names.quotes",
    icon: MdFormatQuote,
    component: QuoteGenerator,
  },
  {
    id: "calculator",
    nameKey: "tools.names.calculator",
    icon: MdCalculate,
    component: Calculator,
  },
] as const;

export default function Tools() {
  const { t } = useLanguage();
  const [activeTool, setActiveTool] =
    useState<(typeof tools)[number]["id"]>("tictactoe");

  const ActiveComponent =
    tools.find((tool) => tool.id === activeTool)?.component ?? TicTacToe;

  return (
    <section id="tools" className="scroll-mt-24 py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          kicker={t("kicker.playground")}
          title={t("tools.title")}
          highlight={t("tools.titleHighlight")}
          subtitle={t("tools.subtitle")}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[15rem_1fr]">
          <div
            role="tablist"
            aria-label={t("tools.tablist")}
            aria-orientation="vertical"
            className="flex min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isActive = tool.id === activeTool;
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors lg:w-full ${
                    isActive
                      ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-md"
                      : "border border-black/[0.06] bg-white/60 text-ink-600 hover:text-ink-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {t(tool.nameKey)}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="card min-h-[22rem] min-w-0 p-5 sm:p-6"
            aria-label={
              tools.find((tool) => tool.id === activeTool)
                ? t(tools.find((tool) => tool.id === activeTool)!.nameKey)
                : undefined
            }
          >
            <ActiveComponent />
          </div>
        </div>
      </div>
    </section>
  );
}
