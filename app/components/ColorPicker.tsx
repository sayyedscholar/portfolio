"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCopy, FaCheck, FaPalette, FaRedo } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";

export default function ColorPicker() {
  const { t } = useLanguage();
  const [color, setColor] = useState("#6366f1");
  const [copied, setCopied] = useState<string | null>(null);

  // Generate random color
  const generateRandomColor = () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    setColor(randomColor);
  };

  // Convert HEX to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  };

  // Convert HEX to HSL
  const hexToHsl = (hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;

    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
        case gNorm: h = (bNorm - rNorm) / d + 2; break;
        case bNorm: h = (rNorm - gNorm) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  // Generate shades
  const generateShades = () => {
    const shades = [];
    for (let i = 0; i <= 100; i += 10) {
      shades.push({ lightness: i, color: `hsl(${hsl.h}, ${hsl.s}%, ${i}%)` });
    }
    return shades;
  };

  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-lg mx-auto">
      {/* Color Display */}
      <div className="w-full flex flex-col sm:flex-row gap-4">
        {/* Color Preview */}
        <motion.div
          animate={{ backgroundColor: color }}
          className="w-full sm:w-48 h-48 rounded-2xl shadow-lg flex items-center justify-center"
        >
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur px-4 py-2 rounded-lg">
            <span className="font-mono font-bold text-gray-800 dark:text-gray-200">{color.toUpperCase()}</span>
          </div>
        </motion.div>

        {/* Color Values */}
        <div className="flex-1 space-y-3">
          {/* HEX */}
          <button
            onClick={() => copyToClipboard(color.toUpperCase(), "HEX")}
            className="w-full flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FaPalette className="w-5 h-5 text-primary-500" />
              <div className="text-left">
                <div className="text-xs text-gray-500">HEX</div>
                <div className="font-mono font-semibold text-gray-800 dark:text-gray-200">{color.toUpperCase()}</div>
              </div>
            </div>
            {copied === "HEX" ? (
              <FaCheck className="w-5 h-5 text-green-500" />
            ) : (
              <FaCopy className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {/* RGB */}
          <button
            onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, "RGB")}
            className="w-full flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
          >
            <div className="text-left">
              <div className="text-xs text-gray-500">RGB</div>
              <div className="font-mono font-semibold text-gray-800 dark:text-gray-200">rgb({rgb.r}, {rgb.g}, {rgb.b})</div>
            </div>
            {copied === "RGB" ? (
              <FaCheck className="w-5 h-5 text-green-500" />
            ) : (
              <FaCopy className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {/* HSL */}
          <button
            onClick={() => copyToClipboard(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, "HSL")}
            className="w-full flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
          >
            <div className="text-left">
              <div className="text-xs text-gray-500">HSL</div>
              <div className="font-mono font-semibold text-gray-800 dark:text-gray-200">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</div>
            </div>
            {copied === "HSL" ? (
              <FaCheck className="w-5 h-5 text-green-500" />
            ) : (
              <FaCopy className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Color Input */}
      <div className="w-full flex gap-3">
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-16 h-12 rounded-xl cursor-pointer border-2 border-gray-200 dark:border-gray-700"
          aria-label={t("tools.colour.choose")}
        />
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 font-mono text-gray-800 dark:text-gray-200 outline-none focus:border-primary-500"
          maxLength={7}
          aria-label={t("tools.colour.hexValue")}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateRandomColor}
          aria-label={t("tools.colour.random")}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <FaRedo className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Color Shades */}
      <div className="w-full">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t("tools.colour.shades")}</h4>
        <div className="grid grid-cols-11 gap-1">
          {generateShades().map((shade, index) => (
            <button
              key={index}
              onClick={() => {
                const hex = "#" + Math.floor(parseInt(shade.color.slice(4, -1).split(",")[2]) * 2.55).toString(16).padStart(2, "0") + 
                  Math.floor(parseInt(shade.color.slice(4, -1).split(",")[1]) * 2.55).toString(16).padStart(2, "0") +
                  Math.floor(parseInt(shade.color.slice(4, -1).split(",")[0]) * 2.55).toString(16).padStart(2, "0");
                // Simplified - just copy the hsl value
                copyToClipboard(shade.color, `shade-${index}`);
              }}
              className="h-10 rounded-lg relative group"
              style={{ backgroundColor: shade.color }}
              title={`${t("tools.colour.lightness")}: ${shade.lightness}%`}
            >
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-xs font-bold bg-black/50 text-white rounded-lg">
                {shade.lightness}%
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Preset Colors */}
      <div className="w-full">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t("tools.colour.presets")}</h4>
        <div className="flex flex-wrap gap-2">
          {[
            "#ef4444", "#f97316", "#f59e0b", "#84cc16", "#22c55e",
            "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#3b82f6",
            "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899",
            "#f43f5e", "#1f2937", "#374151", "#6b7280", "#9ca3af",
          ].map((presetColor) => (
            <button
              key={presetColor}
              onClick={() => setColor(presetColor)}
              className="w-10 h-10 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:scale-110 transition-transform"
              style={{ backgroundColor: presetColor }}
              aria-label={`${t("tools.colour.choose")} ${presetColor}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
