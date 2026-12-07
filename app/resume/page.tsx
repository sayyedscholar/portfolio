import type { Metadata } from "next";
import { experience, site } from "../site";
import ResumeGate from "./ResumeGate";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role} with ${experience.label} of experience.`,
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  return <ResumeGate />;
}
