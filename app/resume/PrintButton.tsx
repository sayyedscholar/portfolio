"use client";

import { FaPrint } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";

export default function PrintButton() {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-primary no-print"
    >
      <FaPrint className="h-4 w-4" aria-hidden />
      {t("resume.print")}
    </button>
  );
}
