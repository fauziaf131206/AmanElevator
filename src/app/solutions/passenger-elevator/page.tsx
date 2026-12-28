import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";

export const metadata = {
  title: "Passenger Elevator | Rekayasa Presisi AMAN",
  description:
    "Solusi lift penumpang berkinerja tinggi untuk gedung bertingkat tinggi dengan kontrol cerdas, traksi PMSM, dan efisiensi energi terdepan.",
};

const overviewItems = [
  {
    label: "01 / KAPASITAS",
    value: "Mulai dari 450kg hingga 2000kg+",
    tag: "[LOAD DATA]",
  },
  {
    label: "02 / APLIKASI",
    value: "Residensial, Komersial, Fasilitas Publik",
    tag: "[SEGMENTS]",
  },
  {
    label: "03 / KONFIGURASI",
    value: "Machine Room (MR) & Machine Room-Less (MRL)",
    tag: "[SPACE SAVER]",
  },
];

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
    desc: "Sistem pengamanan ganda independen dengan sensor kecepatan presisi tinggi dan pengereman darurat bersertifikasi internasional menjamin proteksi aktif 24/7.",
  },
  {
    num: "02",
    title: "PERFORMANCE",
    desc: "Pergerakan halus dengan tingkat getaran dan kebisingan minimal pada kecepatan akselerasi penuh, memastikan perjalanan kabin yang senyap dan stabil.",
  },
  {
    num: "03",
    title: "EFFICIENCY",
    desc: "Motor traksi hemat energi yang mengurangi konsumsi daya listrik operasional hingga 30% dengan regenerative drive yang mengembalikan energi ke jaringan gedung.",
  },
  {
    num: "04",
    title: "CONTROL SYSTEM",
    desc: "Sistem kontrol cerdas terintegrasi untuk optimalisasi waktu tunggu dan distribusi penumpang pada jam-jam sibuk gedung bertingkat tinggi.",
  },
  {
    num: "05",
    title: "CABIN DESIGN",
    desc: "Struktur modular kokoh dengan fleksibilitas kustomisasi estetika interior arsitektural yang menyatu dengan konsep lobi dan interior bangunan modern.",
  },
  {
    num: "06",
    title: "ACCESSIBILITY",
    desc: "Desain inklusif sesuai standar universal mobilitas, dilengkapi tombol braille, handrail ergonomis, chime akustik, dan audio indikator multibahasa.",
  },
];

const applications = [
  {
    num: "01",
    title: "RESIDENTIAL",
    image: "/images/sector-residential.jpg",
    desc: "Solusi keheningan tinggi untuk hunian apartemen bertingkat dan private residential cluster dengan operasional senyap dan hemat daya.",
  },
  {
    num: "02",
    title: "COMMERCIAL",
    image: "/images/sector-commercial.jpg",
    desc: "Elevator berkinerja tinggi untuk gedung perkantoran, pusat bisnis terpadu, dan menara mixed-use dengan kontrol lalu lintas cerdas.",
  },
  {
    num: "03",
    title: "HOSPITALITY",
    image: "/images/sector-hospitality.jpg",
    desc: "Mobilitas elegan dengan akselerasi halus untuk kenyamanan tamu hotel bintang lima, resor mewah, dan serviced apartment eksklusif.",
  },
  {
    num: "04",
    title: "HEALTHCARE",
    image: "/images/sector-healthcare.jpg",
    desc: "Kabin lapang dengan pergerakan stabil, presisi perataan lantai, dan prioritas darurat khusus untuk rumah sakit dan fasilitas medis.",
  },
];

const customizations = [
  {
    title: "Wall Finishes",
    desc: "Hairline Stainless Steel, Mirror Finish, Textured Bronze, atau Custom Wood Paneling arsitektural.",
    tag: "[MATERIALS]",
  },
  {
    title: "Lighting",
    desc: "Diffused Architectural LED, Cove Lighting, dan Indirect Ambient Panels dengan efisiensi energi tinggi.",
    tag: "[ILLUMINATION]",
  },
  {
    title: "Control Panel",
    desc: "Flush Mount COP dengan layar TFT resolusi tinggi, integrasi access card, dan tombol mekanikal presisi.",
    tag: "[INTERFACE]",
  },
  {
    title: "Door Design",
    desc: "Full Glass Framing, Frameless Architectural, atau Etched Stainless Finish berdetail halus.",
    tag: "[ENTRANCE]",
  },
  {
    title: "Flooring",
    desc: "Marble Inlay-ready subfloor, Anti-slip Granit, atau Seamless Resin Floor berdaya tahan tinggi.",
    tag: "[SURFACE]",
  },
];

const journeySteps = [
  {
    title: "Consultation",
    desc: "Analisis kebutuhan lalu lintas vertikal, kapasitas, dan integrasi awal dengan gambar arsitektur.",
  },
  {
    title: "Engineering & Specification",
    desc: "Perhitungan teknis poros (shaft), beban struktural, dan finalisasi spesifikasi mekanikal-elektrikal.",
  },
  {
    title: "Installation",
    desc: "Proses pemasangan presisi oleh tim teknisi bersertifikat dengan standar keselamatan ketat.",
  },
  {
    title: "Testing & Commissioning",
    desc: "Uji beban komprehensif, kalibrasi sistem keselamatan, dan sertifikasi kelaikan operasi.",
  },
  {
    title: "Maintenance & Support",
    desc: "Dukungan servis berkala preventif dan respon teknis 24/7 untuk memastikan keandalan jangka panjang.",
  },
];

const productFaqs = [
  {
    question: "Apa saja keunggulan Passenger Elevator AMAN dibandingkan elevator konvensional?",
    answer:
      "Passenger Elevator AMAN menggunakan motor traksi gearless PMSM dan kontrol VVVF tertutup yang menghasilkan perjalanan lebih senyap, akurasi leveling milimeter, serta penghematan energi hingga 30% dibanding sistem konvensional.",
  },
  {
    question: "Bagaimana menentukan kapasitas dan jumlah elevator yang ideal untuk sebuah proyek?",
    answer:
      "Tim engineering kami melakukan traffic analysis berdasarkan jumlah lantai, luas bangunan, estimasi populasi penghuni/pengunjung, serta target waktu tunggu pada jam sibuk.",
  },
  {
    question: "Berapa lama estimasi waktu pengadaan dan instalasi passenger elevator?",
    answer:
      "Setelah spesifikasi teknis disetujui dan struktur hoistway siap secara sipil, proses instalasi dan komisioning standar membutuhkan waktu sekitar 4 hingga 8 minggu tergantung jumlah lantai.",
  },
  {
    question: "Apakah desain kabin dan panel kontrol dapat disesuaikan dengan konsep interior arsitek?",
    answer:
      "Ya. Kami menyediakan opsi kustomisasi material dinding, pencahayaan LED, jenis lantai, hingga desain COP/LOP agar selaras dengan interior lobi gedung Anda.",
  },
  {
    question: "Apakah AMAN menyediakan kontrak pemeliharaan (maintenance) rutin setelah masa garansi?",
    answer:
      "Ya. Kami menyediakan paket perawatan preventif berkala serta layanan darurat 24/7 dengan suku cadang orisinal untuk menjaga performa dan sertifikasi keselamatan elevator.",
  },
];

export default function PassengerElevatorPage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero Section (White - 2 Columns) */}
      <section className="bg-white pt-10 pb-16 sm:pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-10 flex items-center gap-2">
            <Link href="/" className="hover:text-[#0A192F] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-[#0A192F] transition-colors">
              Solutions
            </Link>
            <span>/</span>
            <span className="text-[#2563EB]">Passenger Elevator</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#2563EB] font-bold block">
                Passenger Elevator
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[1.05] text-[#0A192F]">
                ENGINEERED FOR EVERY JOURNEY.
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg">
                Solusi elevator yang dirancang untuk mendukung kebutuhan mobilitas pada berbagai jenis bangunan, dengan mempertimbangkan kebutuhan teknis, performa, dan karakter arsitektur.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="px-6 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-[11px] tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <span>KONSULTASIKAN PROYEK</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="#specifications"
                  className="px-6 py-3.5 bg-white border border-slate-300 hover:border-[#0A192F] text-[#0A192F] font-bold text-[11px] tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <span>LIHAT SPESIFIKASI</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] bg-slate-200 border border-slate-200 relative overflow-hidden">
                <Image
                  src="/images/passenger-elevator.jpg"
                  alt="Glass Passenger Elevator AMAN"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview Section (White - 2 Columns) */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-3">
                Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight leading-tight">
                DESIGNED AROUND YOUR BUILDING.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Setiap bangunan memiliki kebutuhan mobilitas yang berbeda. AMAN menghadirkan solusi elevator yang dapat disesuaikan dengan karakter, fungsi, dan kebutuhan teknis proyek.
              </p>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {overviewItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                        {item.label}
                      </span>
                      <p className="text-base sm:text-lg font-bold text-[#0A192F]">
                        {item.value}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0 pt-1">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technical Specifications Table (White) */}
      <section id="specifications" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mb-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#2563EB] font-bold mb-2">
            Technical Specifications
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            BUILT AROUND YOUR REQUIREMENTS.
          </h2>
        </div>

        <div className="border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0A192F] text-white text-[10px] uppercase tracking-widest">
              <tr>
                <th className="py-4 px-6 font-bold w-2/5">SPECIFICATION</th>
                <th className="py-4 px-6 font-bold">DETAILS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {specs.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-[#0A192F] text-xs sm:text-sm">
                    {item.parameter}
                  </td>
                  <td className="py-4 px-6 text-slate-600 text-xs sm:text-sm">
                    {item.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <p className="text-slate-500">
            *Spesifikasi dapat disesuaikan berdasarkan kebutuhan dan kondisi struktural proyek gedung Anda.
          </p>
          <Link
            href="/contact"
            className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] hover:text-[#0A192F] inline-flex items-center gap-1.5 shrink-0"
          >
            <span>MINTA SPESIFIKASI KUSTOM</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. Precision in Every Detail (White - 2 Columns) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-[0.2em] mb-2">
            Engineered with Purpose
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            PRECISION IN EVERY DETAIL.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Vertical Traction Machine */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[380px] bg-slate-200 border border-slate-200 relative overflow-hidden flex flex-col justify-end">
              <Image
                src="/images/core-mechanics.jpg"
                alt="Permanent Magnet Synchronous Traction Unit AMAN"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 text-white">
                <p className="text-[10px] font-mono uppercase tracking-widest text-blue-300 mb-1">
                  CORE MECHANICS
                </p>
                <p className="text-sm font-semibold leading-relaxed">
                  Permanent Magnet Synchronous Traction Unit dengan toleransi kalibrasi mikron.
                </p>
              </div>
            </div>
          </div>

          {/* Right: 6 Numbered Points */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {precisionFeatures.map((f) => (
              <div key={f.num} className="py-5 first:pt-4 last:pb-4">
                <div className="flex items-baseline gap-3 mb-1.5">
                  <span className="text-xs font-mono font-bold text-[#2563EB]">
                    {f.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#0A192F] uppercase tracking-wider">
                    {f.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Applications (White - 4 Vertical Cards) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-[0.2em] mb-2">
            Applications
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            BUILT FOR DIFFERENT BUILDING TYPES.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app) => (
            <div
              key={app.num}
              className="relative aspect-3/4 bg-slate-600 overflow-hidden flex flex-col justify-end group"
            >
              <Image
                src={app.image}
                alt={app.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-transparent" />
              <div className="relative z-10 p-6 text-white space-y-2">
                <span className="text-[10px] font-mono text-blue-300 block">
                  {app.num}
                </span>
                <h3 className="text-base font-bold uppercase tracking-wider">
                  {app.title}
                </h3>
                <p className="text-[11px] text-slate-200 leading-relaxed">
                  {app.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Design & Customization (White - 2 Columns) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-[0.2em] mb-2">
            Design &amp; Customization
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            DESIGNED TO BELONG.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] bg-slate-200 border border-slate-200 relative overflow-hidden">
              <Image
                src="/images/cabin-interior.jpg"
                alt="Desain Interior Kabin Elevator AMAN"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Cara sebuah elevator terlihat dan terasa dapat menjadi bagian penting dari pengalaman sebuah bangunan. Pilihan material, pencahayaan, dan detail interior dapat disesuaikan dengan karakter arsitektur proyek Anda.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {customizations.map((item) => (
                <div key={item.title} className="py-4">
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F]">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Complete Journey (Dark Navy - 5 Horizontal Steps) */}
      <section className="bg-[#060D17] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 mb-2">
              From Specification to Operation
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
              A COMPLETE JOURNEY FROM PLAN TO PERFORMANCE.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {journeySteps.map((step, idx) => (
              <div
                key={idx}
                className="border-t border-white/15 pt-5 space-y-2"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ (White - 2 Columns) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-2">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight leading-tight">
                FREQUENTLY ASKED QUESTIONS.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {productFaqs.map((faq, idx) => (
                <details key={idx} className="group py-5">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-[#0A192F] hover:text-[#2563EB] transition-colors">
                    <span>{faq.question}</span>
                    <Plus className="w-4 h-4 text-slate-400 shrink-0 transition-transform group-open:rotate-45 group-open:text-[#2563EB]" />
                  </summary>
                  <p className="pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final CTA (Dark Navy) */}
      <section className="bg-[#060D17] text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
            READY TO MOVE YOUR PROJECT FORWARD?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Diskusikan kebutuhan elevator dan lift Anda bersama tim engineering AMAN.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2"
            >
              <span>MULAI KONSULTASI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#specifications"
              className="px-7 py-3.5 border border-white/30 hover:border-white text-white font-bold text-xs tracking-wider uppercase transition-colors"
            >
              UNDUH BROSUR TEKNIS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
