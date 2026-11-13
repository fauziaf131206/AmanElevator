import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutionsData } from "@/data/solutions";

export const metadata = {
  title: "Solusi Rekayasa Elevator | PT. Anugerah Makmur Andalan",
  description:
    "Sistem transportasi vertikal yang memadukan keandalan teknis, efisiensi energi, dan estetika desain kontemporer.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-navy-950 text-white py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold mb-4">
            Rangkaian Solusi
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase max-w-4xl leading-tight">
            Solutions Engineered For Every Vertical Journey.
          </h1>
          <p className="mt-6 text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed">
            Sistem transportasi vertikal yang memadukan keandalan teknis, efisiensi energi, dan estetika desain kontemporer untuk setiap kebutuhan arsitektur.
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
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                isReversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Product Visual Mockup */}
              <div
                className={`lg:col-span-7 bg-slate-900 border border-slate-200 relative aspect-16/10 flex items-center justify-center overflow-hidden group shadow-lg ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="absolute inset-0 engineering-grid opacity-30" />
                <div className="text-center p-8 relative z-10">
                  <span className="text-6xl font-black text-white/10 tracking-widest block mb-2">
                    {item.number}
                  </span>
                  <p className="text-lg font-bold text-white tracking-wider uppercase">
                    {item.title}
                  </p>
                  <p className="text-xs text-blue-400 mt-1 uppercase tracking-widest">
                    Spesifikasi Standar AMAN
                  </p>
                </div>
              </div>

              {/* Product Info */}
              <div
                className={`lg:col-span-5 space-y-5 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                  {item.number} / {item.category}
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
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
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-widest hover:text-blue-600 group transition-colors"
                  >
                    <span>Spesifikasi Teknis</span>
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
