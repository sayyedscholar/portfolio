"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MdGamepad, MdPalette, MdFormatQuote, MdCalculate } from "react-icons/md";
import { FaWrench } from "react-icons/fa";
import TicTacToe from "../components/TicTacToe";
import PasswordGenerator from "../components/PasswordGenerator";
import ColorPicker from "../components/ColorPicker";
import QuoteGenerator from "../components/QuoteGenerator";
import CalculatorAllInOne from "../components/Calculator";

const tools = [
  {
    id: "tictactoe",
    name: "Tic-Tac-Toe",
    description: "Play against AI (Unbeatable)",
    icon: MdGamepad,
    component: TicTacToe,
  },
  {
    id: "password",
    name: "Password Generator",
    description: "Strong secure passwords",
    icon: FaWrench,
    component: PasswordGenerator,
  },
  {
    id: "colorpicker",
    name: "Color Picker",
    description: "HEX, RGB, HSL converter",
    icon: MdPalette,
    component: ColorPicker,
  },
  {
    id: "quotes",
    name: "Quote Generator",
    description: "Daily inspiration & motivation",
    icon: MdFormatQuote,
    component: QuoteGenerator,
  },
  {
    id: "calculator",
    name: "Calculator",
    description: "All-in-one calculator & converter",
    icon: MdCalculate,
    component: CalculatorAllInOne,
  },
];

export default function Tools() {
  const [activeTool, setActiveTool] = useState<string | null>("tictactoe");

  const ActiveComponent = tools.find((t) => t.id === activeTool)?.component;

  return (
    <section id="tools" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">
            Fun <span className="gradient-text">Tools</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Take a break and play some games or use handy developer tools
          </p>
        </motion.div>

        {/* Tool Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {tools.map((tool) => {
            const IconComponent = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <motion.button
                key={tool.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTool(tool.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md"
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{tool.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Tool Display */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-800">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </section>
  );
}
