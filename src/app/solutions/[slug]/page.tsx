import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { solutionsData } from "@/data/solutions";
import { generalFaqs } from "@/data/faq";

export function generateStaticParams() {
  return solutionsData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionsData.find((item) => item.slug === slug);

  if (!solution) {
    return {
      title: "Produk Tidak Ditemukan | AMAN Elevator",
    };
  }

  return {
    title: `${solution.title} | PT. Anugerah Makmur Andalan (AMAN Elevator)`,
    description: solution.description,
  };
}

const applications = [
  {
    num: "01",
    title: "RESIDENTIAL",
    label: "Hunian & Apartemen",
    image: "/images/sector-residential.jpg",
    desc: "Mobilitas senyap dan nyaman untuk hunian pribadi, vila mewah, maupun kompleks apartemen bertingkat.",
  },
  {
    num: "02",
    title: "COMMERCIAL",
    label: "Perkantoran & Bisnis",
    image: "/images/sector-commercial.jpg",
    desc: "Performa tinggi dan efisiensi energi untuk gedung perkantoran, perbankan, instansi pemerintah, dan pusat bisnis.",
  },
  {
    num: "03",
    title: "HOSPITALITY",
    label: "Hotel & Pusat Belanja",
    image: "/images/sector-hospitality.jpg",
    desc: "Desain elegan dengan akselerasi halus untuk kenyamanan tamu hotel berbintang, resor, dan mal modern.",
  },
  {
    num: "04",
    title: "HEALTHCARE & INDUSTRI",
    label: "Medis & Logistik",
    image: "/images/sector-industrial.jpg",
    desc: "Kapasitas angkut andal dengan perataan lantai presisi untuk rumah sakit, pabrik manufaktur, dan gudang.",
  },
];

const customizations = [
  {
    title: "Material Dinding Kabin",
    desc: "Hairline Stainless Steel, Mirror Finish, Kaca Pengaman Laminasi, atau Panel Kayu Arsitektural.",
    tag: "MATERIAL",
  },
  {
    title: "Pencahayaan Kabin",
    desc: "Diffused Architectural LED, Cove Lighting, dan Panel Ambient hemat energi.",
    tag: "PENCAHAYAAN",
  },
  {
    title: "Panel Operasi (COP & LOP)",
    desc: "Layar indikator digital resolusi tinggi, tombol braille ergonomis, serta opsi integrasi kartu akses.",
    tag: "KONTROL",
  },
  {
    title: "Desain Pintu",
    desc: "Center Opening, Side Opening, Through Type (depan-belakang), atau Vertical Bi-Parting.",
    tag: "AKSES",
  },
  {
    title: "Material Lantai",
    desc: "Granit, Marmer, PVC Anti-Selip, hingga Checkered Steel Plate untuk beban industri.",
    tag: "LANTAI",
  },
];

const journeySteps = [
  {
    title: "Konsultasi Teknis",
    desc: "Analisis kebutuhan kapasitas, ukuran shaft, dan kesesuaian tipe unit dengan gambar arsitektur.",
  },
  {
    title: "Perancangan & Spesifikasi",
    desc: "Finalisasi gambar kerja, perhitungan beban struktur, dan kebutuhan daya listrik gedung.",
  },
  {
    title: "Pemasangan Presisi",
    desc: "Instalasi mekanikal dan elektrikal oleh tim teknisi bersertifikat dengan protokol keselamatan ketat.",
  },
  {
    title: "Uji Coba & Komisioning",
    desc: "Pengujian beban, kalibrasi sensor keselamatan, dan verifikasi kelayakan operasional menyeluruh.",
  },
  {
    title: "Perawatan & Dukungan 24/7",
    desc: "Layanan pemeliharaan rutin preventif serta tim respons darurat siap siaga sepanjang waktu.",
  },
];

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutionsData.find((item) => item.slug === slug);

  if (!solution) {
    notFound();
  }

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero Section (White - 2 Columns) */}
      <section className="bg-white pt-10 pb-16 sm:pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-10 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#0A192F] transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-[#0A192F] transition-colors">
              Produk &amp; Layanan
            </Link>
            <span>/</span>
            <span className="text-[#2563EB]">{solution.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#2563EB] font-bold block">
                {solution.number} / {solution.category}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-[1.08] text-[#0A192F]">
                {solution.title}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg">
                {solution.description}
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
                  src={solution.image}
                  alt={solution.title}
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
                Ringkasan Produk
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight leading-tight">
                {solution.tagline}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {solution.overviewText}
              </p>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {solution.overviewItems.map((item) => (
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
                      [{item.tag}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technical Specifications Table (White) */}
      <section
        id="specifications"
        className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200"
      >
        <div className="mb-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#2563EB] font-bold mb-2">
            Spesifikasi Teknis
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            DIRANCANG SESUAI KEBUTUHAN BANGUNAN ANDA.
          </h2>
        </div>

        <div className="border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0A192F] text-white text-[10px] uppercase tracking-widest">
              <tr>
                <th className="py-4 px-6 font-bold w-2/5">PARAMETER</th>
                <th className="py-4 px-6 font-bold">DETAIL SPESIFIKASI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {solution.specs.map((item, i) => (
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
            *Spesifikasi teknis dapat disesuaikan berdasarkan ukuran ruang luncur (shaft) dan kebutuhan proyek Anda.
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

      {/* 4. Keunggulan Teknis Produk (White - 2 Columns) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mb-12">
          <p className="text-[10px] font-bold text-[#2563EB] uppercase tracking-[0.2em] mb-2">
            Keunggulan Teknis
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            PRESISI DI SETIAP DETAIL.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[360px] bg-slate-200 border border-slate-200 relative overflow-hidden flex flex-col justify-end">
              <Image
                src="/images/core-mechanics.jpg"
                alt="Sistem Mekanikal & Traksi AMAN Elevator"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 text-white">
                <p className="text-[10px] font-mono uppercase tracking-widest text-blue-300 mb-1">
                  MEKANIKA INTI
                </p>
                <p className="text-sm font-semibold leading-relaxed">
                  Komponen penggerak presisi tinggi untuk kestabilan operasional dan efisiensi energi jangka panjang.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {solution.features.map((f) => (
              <div key={f.num} className="py-6 first:pt-4 last:pb-4">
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
            Aplikasi Sektor
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            DIRANCANG UNTUK BERBAGAI TIPE BANGUNAN.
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
                alt={app.label}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-transparent" />
              <div className="relative z-10 p-6 text-white space-y-2">
                <span className="text-[10px] font-mono text-blue-300 block">
                  {app.num} • {app.title}
                </span>
                <h3 className="text-base font-bold uppercase tracking-wider">
                  {app.label}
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
            Desain &amp; Kustomisasi
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight">
            MENYATU DENGAN ARSITEKTUR GEDUNG.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] bg-slate-200 border border-slate-200 relative overflow-hidden">
              <Image
                src="/images/cabin-interior.jpg"
                alt="Desain Interior Kabin AMAN Elevator"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap bangunan memiliki identitas visualnya sendiri. Pilihan material kabin, pencahayaan, dan panel kontrol dapat disesuaikan dengan konsep interior proyek Anda.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {customizations.map((item) => (
                <div key={item.title} className="py-4">
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F]">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">
                      [{item.tag}]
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
              Dari Spesifikasi Hingga Operasional
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
              LAYANAN MENYELURUH DARI PERENCANAAN HINGGA PERAWATAN.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {journeySteps.map((step, idx) => (
              <div key={idx} className="border-t border-white/15 pt-5 space-y-2">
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
                Tanya Jawab
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] uppercase tracking-tight leading-tight">
                PERTANYAAN YANG SERING DIAJUKAN.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {generalFaqs.map((faq) => (
                <details key={faq.id} className="group py-5">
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
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Butuh Penawaran atau Pengecekan Ukuran Ruang Luncur (Hoistway)?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Konsultasikan spesifikasi {solution.title}, kapasitas beban, hingga jadwal survei lokasi bersama tim teknis PT. Anugerah Makmur Andalan.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2"
            >
              <span>MULAI KONSULTASI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/solutions"
              className="px-7 py-3.5 border border-white/30 hover:border-white text-white font-bold text-xs tracking-wider uppercase transition-colors"
            >
              LIHAT PRODUK LAINNYA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
