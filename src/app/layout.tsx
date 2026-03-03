import type { Metadata } from "next";
import { Quicksand, DM_Sans, Baloo_2 } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const baloo2 = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo-2",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sunny Vitamin – Clean Kids Vitamin Powder",
  description:
    "Sunny Vitamin is a clean, delicious vitamin powder for kids with real ingredients, no junk, and a built-in rewards program.",
  metadataBase: new URL("https://sunny-vitamin.example.com"),
  openGraph: {
    title: "Sunny Vitamin – Vitamins That Make Kids Smile",
    description:
      "Clean, delicious vitamin powder made with real ingredients. No gummies, no junk — just sunshine in every scoop.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${quicksand.variable} ${dmSans.variable} ${baloo2.variable} antialiased bg-soft-peach text-deep-navy`}
      >
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <div className="page-container py-10">{children}</div>
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

