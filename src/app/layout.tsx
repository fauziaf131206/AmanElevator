import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AMAN | PT. Anugerah Makmur Andalan - Engineered for Better Movement",
  description:
    "Solusi elevator, lift, dan eskalator presisi berstandar internasional untuk kebutuhan residensial, komersial, dan industri di seluruh Indonesia.",
  keywords: [
    "elevator Indonesia",
    "passenger elevator",
    "home lift",
    "cargo elevator",
    "eskalator",
    "PT Anugerah Makmur Andalan",
    "servis elevator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
