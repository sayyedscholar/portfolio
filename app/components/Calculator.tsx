"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";
import { FaCalculator, FaDollarSign, FaRuler, FaWeightHanging, FaTemperatureHigh, FaArrowRightArrowLeft } from "react-icons/fa6";

interface ConversionCategory {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function CalculatorAllInOne() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<"calculator" | "converter">("calculator");
  const [conversionType, setConversionType] = useState("length");
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  // Conversion values
  const [fromValue, setFromValue] = useState("");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");
  const [convertedValue, setConvertedValue] = useState("");

  const categories: ConversionCategory[] = [
    { id: "length", icon: FaRuler },
    { id: "weight", icon: FaWeightHanging },
    { id: "temperature", icon: FaTemperatureHigh },
    { id: "currency", icon: FaDollarSign },
  ];

  const units: Record<string, Record<string, number>> = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, yd: 0.9144, mi: 1609.34 },
    weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495, ton: 1000 },
    temperature: { c: 1, f: 1, k: 1 },
    currency: { usd: 1, eur: 0.85, gbp: 0.73, inr: 82.5, jpy: 150, cny: 7.2, aed: 3.67, sar: 3.75 },
  };

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    if (previousValue !== null && !newNumber) {
      calculate();
    }
    setPreviousValue(parseFloat(display));
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (previousValue === null || operation === null) return;
    const current = parseFloat(display);
    let result = 0;
    switch (operation) {
      case "+":
        result = previousValue + current;
        break;
      case "-":
        result = previousValue - current;
        break;
      case "*":
        result = previousValue * current;
        break;
      case "/":
        result = previousValue / current;
        break;
      case "%":
        result = previousValue % current;
        break;
    }
    setDisplay(result.toString());
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleConvert = () => {
    const val = parseFloat(fromValue);
    if (isNaN(val)) return;

    let result = 0;
    if (conversionType === "temperature") {
      // Temperature conversion
      let celsius = val;
      if (fromUnit === "f") celsius = (val - 32) * 5 / 9;
      else if (fromUnit === "k") celsius = val - 273.15;

      if (toUnit === "c") result = celsius;
      else if (toUnit === "f") result = (celsius * 9 / 5) + 32;
      else if (toUnit === "k") result = celsius + 273.15;
    } else {
      // Other conversions
      const fromRate = units[conversionType][fromUnit];
      const toRate = units[conversionType][toUnit];
      result = (val * fromRate) / toRate;
    }
    setConvertedValue(result.toFixed(4).replace(/\.?0+$/, ""));
  };

  const buttons = [
    { label: "C", value: "C", className: "bg-red-500 text-white" },
    { label: "±", value: "±", className: "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white" },
    { label: "%", value: "%", className: "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white" },
    { label: "÷", value: "/", className: "bg-orange-500 text-white" },
    { label: "7", value: "7", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "8", value: "8", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "9", value: "9", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "×", value: "*", className: "bg-orange-500 text-white" },
    { label: "4", value: "4", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "5", value: "5", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "6", value: "6", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "-", value: "-", className: "bg-orange-500 text-white" },
    { label: "1", value: "1", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "2", value: "2", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "3", value: "3", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "+", value: "+", className: "bg-orange-500 text-white" },
    { label: "0", value: "0", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white col-span-2" },
    { label: ".", value: ".", className: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white" },
    { label: "=", value: "=", className: "bg-green-500 text-white" },
  ];

  return (
    <div className="max-w-md mx-auto">
      {/* Mode Switcher */}
      <div className="flex gap-2 mb-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setMode("calculator")}
          className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
            mode === "calculator"
              ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
              : "bg-gray-200 dark:bg-gray-700"
          }`}
        >
          <FaCalculator className="w-5 h-5" />
          {t("calculator.calculator")}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setMode("converter")}
          className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
            mode === "converter"
              ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
              : "bg-gray-200 dark:bg-gray-700"
          }`}
        >
          <FaArrowRightArrowLeft className="w-5 h-5" />
          {t("calculator.converter")}
        </motion.button>
      </div>

      {mode === "calculator" ? (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 shadow-lg">
          {/* Display */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-4 mb-4 text-right">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              {previousValue !== null ? `${previousValue} ${operation || ""}` : ""}
            </div>
            <div className="text-3xl font-bold text-gray-800 dark:text-white overflow-hidden">
              {display}
            </div>
          </div>

          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-2">
            {buttons.map((btn, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (btn.value === "C") clear();
                  else if (btn.value === "=") calculate();
                  else if (["+", "-", "*", "/", "%"].includes(btn.value)) handleOperation(btn.value);
                  else if (btn.value === "±") setDisplay((parseFloat(display) * -1).toString());
                  else handleNumber(btn.value);
                }}
                className={`${btn.className} ${btn.className.includes("col-span") ? "" : ""} py-4 rounded-xl font-bold text-lg transition-all hover:shadow-md ${
                  btn.className.includes("col-span") ? "col-span-2" : ""
                }`}
              >
                {btn.label}
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 shadow-lg">
          {/* Category Selector */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setConversionType(cat.id);
                    const firstUnit = Object.keys(units[cat.id])[0];
                    const secondUnit = Object.keys(units[cat.id])[1] || firstUnit;
                    setFromUnit(firstUnit);
                    setToUnit(secondUnit);
                    setConvertedValue("");
                  }}
                  className={`p-3 rounded-xl transition-all flex flex-col items-center gap-1 ${
                    conversionType === cat.id
                      ? "bg-primary-500 text-white"
                      : "bg-white dark:bg-gray-700"
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="text-xs font-medium">{t(`calculator.${cat.id}`)}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Conversion Input */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-4">
                <label className="text-sm text-gray-600 dark:text-gray-400">{t("calculator.from")}</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={fromValue}
                    onChange={(e) => setFromValue(e.target.value)}
                    placeholder={t("calculator.value")}
                    className="flex-1 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-lg font-medium"
                  />
                  <select
  value={fromUnit}
  onChange={(e) => setFromUnit(e.target.value)}
  className="p-3 bg-white dark:bg-gray-800 rounded-lg font-medium border"
  aria-label={t("calculator.fromUnit")}
>
                  {Object.keys(units[conversionType]).map((unit) => (
                    <option key={unit} value={unit}>
                      {unit.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleConvert}
                aria-label={t("calculator.convert")}
                className="bg-primary-500 text-white p-3 rounded-full"
              >
                <FaArrowRightArrowLeft className="w-5 h-5" />
              </motion.button>
            </div>

            <label className="text-sm text-gray-600 dark:text-gray-400">{t("calculator.to")}</label>
            <div className="bg-white dark:bg-gray-900 rounded-xl p-4">
              <div className="flex gap-2">
                <div className="flex-1 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-lg font-medium">
                  {convertedValue || "-"}
                </div>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="p-3 bg-white dark:bg-gray-800 rounded-lg font-medium border"
                  aria-label={t("calculator.toUnit")}
                >
                  {Object.keys(units[conversionType]).map((unit) => (
                    <option key={unit} value={unit}>
                      {unit.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
