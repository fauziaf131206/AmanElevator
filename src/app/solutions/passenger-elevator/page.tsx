import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Shield,
  Zap,
  Activity,
  Sliders,
  Sparkles,
  Accessibility,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

export const metadata = {
  title: "Passenger Elevator | Rekayasa Presisi AMAN",
  description:
    "Solusi lift penumpang berkinerja tinggi untuk gedung bertingkat tinggi dengan kontrol cerdas, traksi PMSM, dan efisiensi energi terdepan.",
};

const specs = [
  { parameter: "Capacity (Kapasitas)", details: "450 kg – 2,000 kg+ (6 – 26 Penumpang)" },
  { parameter: "Speed (Kecepatan Operasi)", details: "1.0 m/s – 4.0 m/s" },
  { parameter: "Max Stops / Rise (Lantai / Ketinggian)", details: "Hingga 60 lantai / 180m" },
  { parameter: "Drive System (Sistem Penggerak)", details: "Gearless Permanent Magnet Synchronous Motor (PMSM)" },
  { parameter: "Control System (Sistem Kontrol)", details: "Microprocessor VVVF Closed Loop Intelligence Control" },
  { parameter: "Door Type (Tipe Pintu)", details: "Center Opening / Side Opening Automatic (2-Panel / 4-Panel)" },
  { parameter: "Machine Room (Ruang Mesin)", details: "MR (Compact Machine Room) & MRL (Machine Room-Less)" },
  { parameter: "Application (Aplikasi Gedung)", details: "Commercial, Residential, Mixed-Use, Healthcare, Hospitality" },
];

const precisionFeatures = [
  {
    num: "01",
    title: "SAFETY",
    icon: Shield,
    desc: "Sistem pengamanan ganda independen dengan sensor kecepatan presisi tinggi dan pengereman darurat bersertifikasi internasional menjamin proteksi aktif 24/7.",
  },
  {
    num: "02",
    title: "PERFORMANCE",
    icon: Activity,
    desc: "Pergerakan halus dengan tingkat getaran dan kebisingan minimal pada kecepatan akselerasi penuh, memastikan perjalanan kabin yang senyap dan stabil.",
  },
  {
    num: "03",
    title: "EFFICIENCY",
    icon: Zap,
    desc: "Motor traksi hemat energi yang mengurangi konsumsi daya listrik operasional hingga 30% dengan regenerative drive yang mengembalikan energi ke jaringan gedung.",
  },
  {
    num: "04",
    title: "CONTROL SYSTEM",
    icon: Sliders,
    desc: "Sistem kontrol cerdas terintegrasi untuk optimalisasi waktu tunggu dan distribusi penumpang pada jam-jam sibuk gedung bertingkat tinggi.",
  },
  {
    num: "05",
    title: "CABIN DESIGN",
    icon: Sparkles,
    desc: "Struktur modular kokoh dengan fleksibilitas kustomisasi estetika interior arsitektural yang menyatu dengan konsep lobi dan interior bangunan modern.",
  },
  {
    num: "06",
    title: "ACCESSIBILITY",
    icon: Accessibility,
    desc: "Desain inklusif sesuai standar universal mobilitas, dilengkapi tombol braille, handrail ergonomis, chime akustik, dan audio indikator multibahasa.",
  },
];

export default function PassengerElevatorPage() {
  return (
    <div className="bg-white">
      {/* Breadcrumb & Hero */}
      <section className="bg-navy-950 text-white pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-6 flex gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-white">Solutions</Link>
            <span>/</span>
            <span className="text-blue-400">Passenger Elevator</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold block">
                Passenger Elevator
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase leading-none">
                Engineered for Every Journey.
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Solusi elevator yang dirancang untuk mendukung kebutuhan mobilitas pada berbagai jenis bangunan, dengan mempertimbangkan kebutuhan teknis, performa, dan karakter arsitektur.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/contact"
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider uppercase inline-flex items-center gap-2"
                >
                  Konsultasikan Proyek <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="#specifications"
                  className="px-6 py-3.5 bg-transparent border border-white/30 hover:border-white text-white font-semibold text-xs tracking-wider uppercase transition-colors"
                >
                  Lihat Spesifikasi
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900 border border-white/10 aspect-4/3 relative flex items-center justify-center p-8">
              <div className="text-center">
                <div className="w-16 h-16 border-2 border-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-8 h-8 text-blue-400" />
                </div>
                <p className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  Core Mechanics
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  PMSM Traction Unit
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Toleransi Kalibrasi Mikron
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview 3 Key Pillars */}
      <section className="py-16 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 border border-slate-200">
              <span className="text-xs font-bold text-blue-600 tracking-wider">01 / KAPASITAS</span>
              <p className="text-lg font-bold text-slate-900 mt-2">Mulai dari 450kg hingga 2000kg+</p>
              <p className="text-xs text-slate-500 mt-1">Akomodasi 6 hingga 26+ penumpang per perjalanan.</p>
            </div>
            <div className="bg-white p-6 border border-slate-200">
              <span className="text-xs font-bold text-blue-600 tracking-wider">02 / APLIKASI</span>
              <p className="text-lg font-bold text-slate-900 mt-2">Residensial, Komersial, Fasilitas Publik</p>
              <p className="text-xs text-slate-500 mt-1">Konfigurasi yang dapat disesuaikan untuk berbagai densitas.</p>
            </div>
            <div className="bg-white p-6 border border-slate-200">
              <span className="text-xs font-bold text-blue-600 tracking-wider">03 / KONFIGURASI</span>
              <p className="text-lg font-bold text-slate-900 mt-2">Machine Room (MR) &amp; MRL</p>
              <p className="text-xs text-slate-500 mt-1">Opsi tanpa ruang mesin untuk efisiensi ruang arsitektur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section id="specifications" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-blue-600 font-bold mb-2">Technical Specifications</p>
          <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">
            Built Around Your Requirements.
          </h2>
        </div>

        <div className="border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-semibold w-1/3">Spesifikasi</th>
                <th className="py-4 px-6 font-semibold">Detail Parameter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {specs.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-800 text-xs uppercase tracking-wider">
                    {item.parameter}
                  </td>
                  <td className="py-4 px-6 text-slate-600 text-sm">
                    {item.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-3 italic">
          *Spesifikasi dapat disesuaikan berdasarkan kebutuhan dan kondisi struktural proyek gedung Anda.
        </p>
      </section>

      {/* Precision in Every Detail (6 Cards) */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Engineered with Purpose</p>
            <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">
              Precision in Every Detail.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {precisionFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.num} className="bg-white p-8 border border-slate-200 shadow-sm relative">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 border border-blue-200">
                      {f.num}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-3">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
            Ready to Move Your Project Forward?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-8">
            Diskusikan kebutuhan elevator dan lift Anda bersama tim engineering AMAN.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider uppercase transition-all inline-flex items-center gap-2"
            >
              Mulai Konsultasi <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
