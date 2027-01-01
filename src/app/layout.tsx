import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "AMAN Elevator | PT. Anugerah Makmur Andalan - Rekayasa Presisi untuk Mobilitas Lebih Baik",
  description:
    "PT. Anugerah Makmur Andalan (AMAN Elevator) menyediakan solusi elevator, home lift, freight elevator, eskalator, moving walk, dan dumbwaiter berstandar internasional sejak 2009.",
  keywords: [
    "AMAN Elevator",
    "PT Anugerah Makmur Andalan",
    "elevator Indonesia",
    "passenger elevator",
    "home elevator",
    "freight elevator",
    "eskalator",
    "moving walk",
    "dumbwaiter",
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
      </body>
    </html>
  );
}
