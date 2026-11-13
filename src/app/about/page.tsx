import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Wrench, RefreshCw, Cpu } from "lucide-react";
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
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-navy-950 text-white py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold mb-4">
            Tentang Perusahaan
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase max-w-4xl leading-tight">
            Building the Future of Vertical Mobility.
          </h1>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                Keunggulan Arsitektural dalam Setiap Pergerakan.
              </h2>
              <div className="w-16 h-1 bg-blue-600 mt-6" />
            </div>
            <div className="lg:col-span-7 space-y-6 text-slate-600 leading-relaxed">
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
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Keahlian Teknis</h2>
            <p className="mt-3 text-slate-600 text-sm">
              Solusi komprehensif untuk siklus hidup mobilitas vertikal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 border border-slate-200 hover:border-blue-600 transition-all hover:shadow-md group"
                >
                  <Icon className="w-8 h-8 text-blue-600 mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xs uppercase tracking-widest font-bold text-slate-900 mb-3">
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

      {/* Jejak Struktural (Timeline) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-slate-900 mb-16">
            Jejak Struktural Kami
          </h2>

          <div className="relative border-l-2 border-blue-600/30 ml-4 md:ml-1/2 space-y-12 pl-6 md:pl-8">
            {timelineData.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow" />
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-navy-950 text-white py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
            Let&apos;s Move Your Project Forward
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-8">
            Konsultasikan kebutuhan teknis infrastruktur vertikal Anda dengan tim engineering kami.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider uppercase transition-all"
          >
            Mulai Konsultasi <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
