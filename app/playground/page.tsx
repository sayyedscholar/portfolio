import type { Metadata } from "next";
import { site } from "@/app/site";
import Playground from "./Playground";

const title = "Playground — games, generators and converters";
const description =
  "Small experiments built for the joy of it: a tic-tac-toe game, password generator, colour converter, quote generator and calculator.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${site.url}/playground` },
  openGraph: {
    title,
    description,
    url: `${site.url}/playground`,
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function PlaygroundPage() {
  return <Playground />;
}
