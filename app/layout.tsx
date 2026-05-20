import type { Metadata } from "next";
import { Cormorant_Garamond, Libre_Franklin, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Libre_Franklin({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Sandoval Auto Repair — Fresno's Family Auto Shop Since 1982",
  description:
    "Forty-three years of honest auto repair in Fresno. Sandoval Auto Repair on N Wilson Ave — family-owned and operated since 1982, 4.3 stars across seventy-plus reviews. Transmissions, brakes, diagnostics, electrical, tires.",
  openGraph: {
    title:
      "Sandoval Auto Repair — Fresno's Family Auto Shop Since 1982",
    description:
      "Forty-three years of honest auto repair in Fresno. Family-owned since 1982.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-body paper-grain">{children}</body>
    </html>
  );
}
