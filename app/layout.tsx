import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fitness-fighter-preview.vercel.app"),
  title: "Fitness Fighter Club · Gulfishan Colony",
  description: "Fitness Fighter Club in Gulfishan Colony, Lahore — 4.8-star rated community gym.",
  openGraph: {
    title: "Fitness Fighter Club · Gulfishan Colony",
    description: "Gulfishan Colony, Lahore — 4.8★ rated fitness club. 14 members strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}