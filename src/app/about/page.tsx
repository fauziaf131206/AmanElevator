import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Wrench, RefreshCw, Cpu } from "lucide-react";
import { timelineData } from "@/data/timeline";

export const metadata = {
  title: "Tentang Kami | PT. Anugerah Makmur Andalan (AMAN Elevator)",
  description:
    "PT. Anugerah Makmur Andalan (AMAN Elevator) berdiri sejak 10 Agustus 2009 (Akta Notaris Eny Sulaksono, SH, No. 2) menyediakan solusi elevator, eskalator, dan perawatan terpadu di Indonesia.",
};

const expertise = [
  {
    icon: Cpu,
    title: "PERANCANGAN TEKNIK",
    description: "Desain mekanikal dan elektrikal presisi tinggi yang disesuaikan dengan struktur bangunan Anda.",
  },
  {
    icon: Wrench,
    title: "PEMASANGAN PRESISI",
    description: "Eksekusi instalasi struktural oleh teknisi berpengalaman dengan standar keselamatan kerja ketat.",
  },
  {
    icon: ShieldCheck,
    title: "PERAWATAN BERKALA",
    description: "Pemeliharaan preventif berkelanjutan dan dukungan darurat 24/7 memastikan operasional tanpa henti.",
  },
  {
    icon: RefreshCw,
    title: "MODERNISASI SISTEM",
    description: "Pembaruan sistem penggerak, panel kontrol VVVF, dan estetika kabin untuk efisiensi energi terkini.",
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
          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.12] text-[#0A192F]">
            Mitra Spesialis Pengadaan &amp; Perawatan Elevator Sejak 2009
          </h1>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] leading-tight">
                Berpengalaman Menangani Proyek Gedung Komersial, Pabrik, hingga Hunian.
              </h2>
              <div className="w-12 h-0.5 bg-[#2563EB] mt-6" />
              <div className="mt-8 p-5 bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p className="font-bold text-[#0A192F] uppercase tracking-wider">
                  Legalitas &amp; Kantor Pusat
                </p>
                <p>PT. Anugerah Makmur Andalan (AMAN Elevator)</p>
                <p>Akta Notaris Eny Sulaksono, SH, No. 2 • 10 Agustus 2009</p>
                <p>Vila Dago Tol Blok I-1 No. 12, Serua, Ciputat, Tangerang Selatan - 15414</p>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Didirikan pada tahun 2009 (Akta Notaris Eny Sulaksono, SH, No. 2 tanggal 10 Agustus 2009), PT. Anugerah Makmur Andalan (AMAN Elevator) bergerak di bidang pengadaan, instalasi, modernisasi, dan pemeliharaan sistem transportasi vertikal. Kami membantu pemilik gedung, kontraktor, dan pengembang mendapatkan solusi lift dan eskalator yang aman, efisien daya, serta sesuai dengan spesifikasi teknis bangunan.
              </p>
              <p>
                Dengan dukungan teknisi lapangan berpengalaman dan ketersediaan suku cadang terjamin, kami telah dipercaya menangani berbagai proyek di gedung perkantoran, perbankan, instansi pemerintah, hotel berbintang, rumah sakit, pabrik manufaktur, hingga hunian pribadi di berbagai kota di Indonesia.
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
              Solusi komprehensif untuk seluruh siklus hidup sistem transportasi vertikal.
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
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
            Butuh Penawaran Pengadaan, Pemasangan, atau Kontrak Servis Lift?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Diskusikan ukuran ruang luncur (hoistway), kapasitas beban, maupun jadwal survei lokasi bersama tim teknis PT. Anugerah Makmur Andalan.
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
