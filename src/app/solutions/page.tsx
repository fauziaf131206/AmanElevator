import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { solutionsData } from "@/data/solutions";

export const metadata = {
  title: "Solusi & Produk Elevator | PT. Anugerah Makmur Andalan (AMAN Elevator)",
  description:
    "9 lini produk transportasi vertikal resmi AMAN Elevator: Passenger Elevator (SMR & MRL), Home Elevator, Observation Elevator, Freight Elevator, Automobile Elevator, Escalator, Moving Walk, dan Dumbwaiter.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Header Banner - Light Editorial */}
      <section className="bg-white border-b border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#2563EB] font-semibold mb-4">
            Produk &amp; Layanan (9 Tipe Unit)
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl leading-[1.1] text-[#0A192F]">
            Katalog Lift, Eskalator &amp; Moving Walk AMAN Elevator
          </h1>
          <p className="mt-6 text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed">
            Pilih tipe unit sesuai kebutuhan kapasitas beban, ukuran ruang luncur (hoistway), dan fungsi bangunan Anda—mulai dari gedung perkantoran, hotel, rumah sakit, pabrik, hingga hunian pribadi.
          </p>
        </div>
      </section>

      {/* Solutions Listing */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {solutionsData.map((item, index) => {
          const isReversed = index % 2 === 1;
          return (
            <div
              key={item.id}
              id={item.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-slate-100 last:border-b-0 last:pb-0"
            >
              {/* Product Visual */}
              <Link
                href={item.specsUrl}
                className={`lg:col-span-7 bg-slate-900 border border-slate-200 relative aspect-16/10 flex items-end overflow-hidden group shadow-sm ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="p-6 sm:p-8 relative z-10">
                  <span className="text-xs font-mono text-blue-300 tracking-widest block mb-1">
                    {item.number} / {item.category}
                  </span>
                  <p className="text-lg sm:text-xl font-bold text-white tracking-wide uppercase">
                    {item.title}
                  </p>
                </div>
              </Link>

              {/* Product Info */}
              <div
                className={`lg:col-span-5 space-y-5 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">
                  {item.number} / {item.category}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
                  {item.title}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>

                {item.highlights && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-3 py-1 border border-slate-200"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4">
                  <Link
                    href={item.specsUrl}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0A192F] uppercase tracking-widest hover:text-[#2563EB] group transition-colors"
                  >
                    <span>Lihat Spesifikasi Teknis</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
