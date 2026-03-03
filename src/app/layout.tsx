import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Outfit,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const accentFont = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunny Vitamin — Clean Kids Vitamin Powder & Rewards",
  description:
    "A science-backed kids vitamin powder with 0g sugar, clean ingredients, and a built-in rewards program that makes healthy habits exciting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${accentFont.variable} bg-cream-50 text-navy-900`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <CartDrawer />
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

