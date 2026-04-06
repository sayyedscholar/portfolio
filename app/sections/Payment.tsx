"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCoffee, FaQrcode, FaCopy, FaCheck, FaExternalLinkAlt, FaHeart } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";

// UPI ID and payment details
const UPI_ID = "9503240195@upi";
const PAYEE_NAME = "Amaanullah Sayyed";
const MIN_AMOUNT = 100;

export default function PaymentSection() {
  const { t } = useLanguage();
  const [amount, setAmount] = useState(MIN_AMOUNT);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Generate UPI payment URL
  const generateUPILink = () => {
    const note = t("support.buyMeCoffee") || "Buy me a coffee";
    // Use PAYEE_NAME with space - banking apps should decode %20 properly
    const upiLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
    return upiLink;
  };

  // Copy UPI ID
  const copyUPI = async () => {
    await navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Open payment app or show QR on desktop
  const openPayment = async () => {
    setIsProcessing(true);
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      const upiLink = generateUPILink();
      window.location.href = upiLink;
    } else {
      // On desktop, show QR code instead
      setShowQR(true);
    }
    
    // Reset processing state after a short delay
    setTimeout(() => setIsProcessing(false), 500);
  };

  return (
    <section id="support" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">
            {t("support.title")} <span className="gradient-text">{t("support.titleHighlight")}</span> ☕
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            {t("support.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-800"
        >
          {/* Amount Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              {t("support.selectAmount")}
            </label>
            <div className="flex flex-wrap gap-3 justify-center mb-4">
              {[100, 200, 500, 1000].map((amt) => (
                <motion.button
                  key={amt}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAmount(amt)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    amount === amt
                      ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  ₹{amt}
                </motion.button>
              ))}
            </div>
            
            {/* Custom Amount */}
            <div className="flex items-center justify-center gap-2">
              <label htmlFor="custom-amount" className="text-gray-600 dark:text-gray-400 font-medium">₹</label>
              <input
                id="custom-amount"
                type="number"
                min={MIN_AMOUNT}
                value={amount}
                onChange={(e) => setAmount(Math.max(MIN_AMOUNT, Number(e.target.value)))}
                aria-label="Enter custom amount"
                className="w-24 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-center font-medium"
              />
            </div>
          </div>

          {/* UPI ID Display */}
          <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{t("support.upiId")}</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <code className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg text-lg font-mono">
                  {UPI_ID}
                </code>
                <button
                  onClick={copyUPI}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  title={t("support.copyUPI")}
                >
                  {copied ? <FaCheck className="w-4 h-4 text-green-500" /> : <FaCopy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {t("support.minimumAmount")}: ₹{MIN_AMOUNT}
              </p>
            </div>

            <div className="border-t dark:border-gray-700 pt-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowQR(!showQR)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <FaQrcode className="w-4 h-4" />
                  <span>{showQR ? t("support.hideQR") : t("support.showQR")}</span>
                </button>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-500 mt-4 text-center">
                {t("support.otherApps")}
              </p>
            </div>
          </div>

          {/* QR Code Toggle */}
          <div className="mb-8">
            {showQR && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 flex justify-center"
              >
                <div className="p-4 bg-white rounded-2xl shadow-lg">
                  {/* QR Code using QR Server API */}
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${generateUPILink().replace(/&/g, '%26')}`}
                    alt="Payment QR Code"
                    className="w-48 h-48"
                  />
                  <p className="text-center text-sm text-gray-500 mt-2">{t("support.scanQR")}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Payment Button */}
          <motion.button
            whileHover={{ scale: isProcessing ? 1 : 1.02 }}
            whileTap={{ scale: isProcessing ? 1 : 0.98 }}
            onClick={openPayment}
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <FaCoffee className="w-6 h-6" />
                {t("support.payWith")} ₹{amount}
                <FaExternalLinkAlt className="w-5 h-5" />
              </>
            )}
          </motion.button>

          {/* Note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FaHeart className="w-4 h-4 text-red-500" />
            <span>{t("support.thankYou")}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
