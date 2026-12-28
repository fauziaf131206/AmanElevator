import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Wrench, RefreshCw, Cpu } from "lucide-react";
import { timelineData } from "@/data/timeline";

export const metadata = {
  title: "Tentang Kami | PT. Anugerah Makmur Andalan (AMAN)",
  description:
    "Membangun masa depan mobilitas vertikal di Indonesia dengan rekayasa presisi dan keandalan tanpa kompromi.",
};

const expertise = [
  {
    icon: Cpu,
    title: "ENGINEERING",
    description: "Desain mekanikal dan elektrikal presisi tinggi untuk performa optimal.",
  },
  {
    icon: Wrench,
    title: "INSTALLATION",
    description: "Eksekusi instalasi struktural dengan standar toleransi industri nol kesalahan.",
  },
  {
    icon: ShieldCheck,
    title: "MAINTENANCE",
    description: "Pemeliharaan preventif berkelanjutan memastikan operasional tanpa henti.",
  },
  {
    icon: RefreshCw,
    title: "MODERNIZATION",
    description: "Pembaruan sistem retroaktif untuk efisiensi energi dan kepatuhan regulasi terkini.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* Hero Section - Light Editorial */}
      <section className="bg-white border-b border-slate-200 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#2563EB] font-semibold mb-4">
            Tentang Perusahaan
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase max-w-4xl mx-auto leading-[1.08] text-[#0A192F]">
            BUILDING THE FUTURE OF VERTICAL MOBILITY
          </h1>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] leading-tight">
                Keunggulan Arsitektural dalam Setiap Pergerakan.
              </h2>
              <div className="w-12 h-0.5 bg-[#2563EB] mt-6" />
            </div>
            <div className="lg:col-span-7 space-y-6 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Di AMAN, kami memandang mobilitas vertikal lebih dari sekadar fungsi mekanis; ini adalah urat nadi arsitektur modern. Kami merancang, membangun, dan memelihara sistem elevator dan eskalator yang mengintegrasikan rekayasa presisi dengan keandalan absolut, memastikan aliran pergerakan yang mulus dalam struktur paling kompleks sekalipun.
              </p>
              <p>
                Pendekatan kami menolak tren sementara, berfokus pada ketahanan struktural dan standar keselamatan industri tertinggi. Setiap instalasi adalah komitmen jangka panjang terhadap nilai bangunan dan kenyamanan penggunanya. Kami membawa teknologi terdepan untuk memastikan efisiensi energi dan performa operasional tanpa kompromi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Keahlian Teknis Section */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50/70 border border-slate-200 px-6 py-16 sm:px-12 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F]">
              Keahlian Teknis
            </h2>
            <p className="mt-3 text-slate-500 text-xs sm:text-sm">
              Solusi komprehensif untuk siklus hidup mobilitas vertikal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 border border-slate-200 hover:border-[#2563EB] transition-colors group"
                >
                  <Icon className="w-7 h-7 text-[#2563EB] mb-6" />
                  <h3 className="text-[11px] uppercase tracking-widest font-bold text-[#0A192F] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Jejak Struktural (Alternating Editorial Timeline) */}
      <section className="py-24 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0A192F] mb-16">
            Jejak Struktural Kami
          </h2>

          <div className="relative">
            {/* Vertical Center Line (Desktop) & Left Line (Mobile) */}
            <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-slate-200 -translate-x-1/2" />
            <div className="md:hidden absolute left-2 top-2 bottom-2 w-px bg-slate-200" />

            <div className="space-y-12 md:space-y-16">
              {timelineData.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className="relative grid grid-cols-1 md:grid-cols-2 items-start"
                  >
                    {/* Center Node */}
                    <div className="absolute left-2 md:left-1/2 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#2563EB] -translate-x-1/2 z-10" />

                    {isLeft ? (
                      <>
                        <div className="pl-8 md:pl-0 md:pr-12 md:text-right">
                          <span className="text-xs font-semibold text-[#2563EB] tracking-wider block">
                            {item.year}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-[#0A192F] mt-1 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed md:ml-auto max-w-sm">
                            {item.description}
                          </p>
                        </div>
                        <div className="hidden md:block" />
                      </>
                    ) : (
                      <>
                        <div className="hidden md:block" />
                        <div className="pl-8 md:pl-12 md:text-left">
                          <span className="text-xs font-semibold text-[#2563EB] tracking-wider block">
                            {item.year}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-[#0A192F] mt-1 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                            {item.description}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0A192F] text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
            LET&apos;S MOVE YOUR PROJECT FORWARD
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Konsultasikan kebutuhan teknis infrastruktur vertikal Anda dengan tim engineering kami.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs tracking-wider uppercase transition-colors"
          >
            <span>MULAI KONSULTASI</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
