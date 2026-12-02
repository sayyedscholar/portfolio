"use client";

import { FaPrint } from "react-icons/fa";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-primary no-print"
    >
      <FaPrint className="h-4 w-4" aria-hidden />
      Print / save as PDF
    </button>
  );
}
