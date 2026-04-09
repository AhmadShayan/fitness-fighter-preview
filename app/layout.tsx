import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fitness-aura-preview.vercel.app"),
  title: "Fitness Aura · Johar Town",
  description: "Fitness Aura Gym in Johar Town, Lahore — rated 4.8★ by 34 members.",
  openGraph: {
    title: "Fitness Aura · Johar Town",
    description: "Johar Town, Lahore's top-rated fitness destination. 34 members strong.",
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