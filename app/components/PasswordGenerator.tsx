"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCopy, FaRedo, FaCheck, FaShieldAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";

export default function PasswordGenerator() {
  const { t } = useLanguage();
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);

  const generatePassword = () => {
    const chars = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
    };

    let validChars = "";
    if (options.uppercase) validChars += chars.uppercase;
    if (options.lowercase) validChars += chars.lowercase;
    if (options.numbers) validChars += chars.numbers;
    if (options.symbols) validChars += chars.symbols;

    if (validChars === "") {
      setPassword("");
      setStrength(0);
      return;
    }

    let result = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    
    for (let i = 0; i < length; i++) {
      result += validChars[array[i] % validChars.length];
    }

    setPassword(result);
    calculateStrength(result);
  };

  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    setStrength(score);
  };

  const copyToClipboard = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleOption = (key: keyof typeof options) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getStrengthColor = () => {
    if (strength <= 2) return "bg-red-500";
    if (strength <= 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthLabel = () => {
    if (strength <= 2) return t("tools.password.weak");
    if (strength <= 4) return t("tools.password.medium");
    return t("tools.password.strong");
  };

  const optionRows = [
    { key: "uppercase", label: t("tools.password.uppercase"), icon: "AA" },
    { key: "lowercase", label: t("tools.password.lowercase"), icon: "aa" },
    { key: "numbers", label: t("tools.password.numbers"), icon: "12" },
    { key: "symbols", label: t("tools.password.symbols"), icon: "#$" },
  ] as const;

  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-md mx-auto">
      {/* Password Display */}
      <div className="w-full relative">
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700">
          <FaShieldAlt className="w-5 h-5 text-primary-500 flex-shrink-0" />
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            readOnly
            placeholder={t("tools.password.clickGenerate")}
            className="flex-1 bg-transparent text-lg font-mono outline-none text-gray-800 dark:text-gray-200"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
              showPassword ? t("tools.password.hide") : t("tools.password.show")
            }
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {showPassword ? (
              <FaEyeSlash className="w-5 h-5 text-gray-500" />
            ) : (
              <FaEye className="w-5 h-5 text-gray-500" />
            )}
          </button>
          <button
            onClick={copyToClipboard}
            disabled={!password}
            aria-label={t("tools.password.copy")}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
          >
            {copied ? (
              <FaCheck className="w-5 h-5 text-green-500" />
            ) : (
              <FaCopy className="w-5 h-5 text-gray-500" />
            )}
          </button>
        </div>
        
        {/* Strength Bar */}
        {password && (
          <div className="mt-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">{t("tools.password.strength")}:</span>
              <span className={`font-semibold ${
                strength <= 2 ? "text-red-500" : strength <= 4 ? "text-yellow-500" : "text-green-500"
              }`}>
                {getStrengthLabel()}
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(strength / 6) * 100}%` }}
                className={`h-full ${getStrengthColor()}`}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Length Slider */}
      <div className="w-full">
        <div className="flex justify-between mb-2">
          <span className="text-gray-700 dark:text-gray-300 font-medium">{t("tools.password.length")}</span>
          <span className="text-primary-600 dark:text-primary-400 font-bold">{length}</span>
        </div>
        <input
          type="range"
          min="6"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          aria-label={t("tools.password.length")}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>6</span>
          <span>32</span>
        </div>
      </div>

      {/* Options */}
      <div className="w-full grid grid-cols-2 gap-3">
        {optionRows.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => toggleOption(key as keyof typeof options)}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
              options[key as keyof typeof options]
                ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
            }`}
          >
            <div
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                options[key as keyof typeof options]
                  ? "bg-primary-500 border-primary-500"
                  : "border-gray-300 dark:border-gray-600"
              }`}
            >
              {options[key as keyof typeof options] && (
                <FaCheck className="w-3 h-3 text-white" />
              )}
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">{icon}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Generate Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={generatePassword}
        className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all"
      >
        <FaRedo className="w-5 h-5" />
        {t("tools.password.generate")}
      </motion.button>
    </div>
  );
}
