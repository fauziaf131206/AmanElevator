"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  Zap,
  Clock,
  Wrench,
  PackageCheck,
  Award,
  ChevronDown,
} from "lucide-react";
import { generalFaqs } from "@/data/faq";
import { projectsData } from "@/data/projects";

const stats = [
  { value: "2009", label: "TAHUN BERDIRI RESMI" },
  { value: "9", label: "JENIS PRODUK UTAMA" },
  { value: "500+", label: "UNIT TERPASANG & TERAWAT" },
  { value: "24/7", label: "LAYANAN PURNA JUAL" },
];

const clientLogos = [
  {
    name: "BNI 46",
    src: "/images/clients/bni.webp",
  },
  {
    name: "Bank Indonesia",
    src: "/images/clients/bi.png",
  },
  {
    name: "Bea dan Cukai",
    src: "/images/clients/beacukai.webp",
  },
  {
    name: "Kemenpora",
    src: "/images/clients/kemenpora.png",
  },
  {
    name: "Mitsubishi Motors",
    src: "/images/clients/mitsubishi (2).svg",
  },
  {
    name: "Aston Hotels & Resorts",
    src: "/images/clients/aston.jpg",
  },
  {
    name: "Alila Hotels and Resorts",
    src: "/images/clients/alila.webp",
  },
  {
    name: "PT. Dai Nippon Plast",
    src: "/images/clients/dnp.png",
  },
  {
    name: "Rabbani",
    src: "/images/clients/rabbani.png",
  },
  {
    name: "Universitas Muhammadiyah",
    src: "/images/clients/muhammadiyah.webp",
  },
];

const sectors = [
  {
    name: "Hunian & Vila",
    desc: "Rumah tinggal pribadi, townhouse & apartemen",
    image: "/images/sector-residential.jpg",
  },
  {
    name: "Perkantoran & Instansi",
    desc: "Gedung kantor, bank & lembaga pemerintah",
    image: "/images/sector-commercial.jpg",
  },
  {
    name: "Hotel & Pusat Belanja",
    desc: "Hotel berbintang, resor & mal modern",
    image: "/images/sector-hospitality.jpg",
  },
  {
    name: "Rumah Sakit",
    desc: "Fasilitas kesehatan & klinik medis",
    image: "/images/sector-healthcare.jpg",
  },
  {
    name: "Pabrik & Gudang",
    desc: "Area manufaktur, logistik & pergudangan",
    image: "/images/sector-industrial.jpg",
  },
  {
    name: "Gedung Parkir & Showroom",
    desc: "Parkir bertingkat, showroom & bengkel otomotif",
    image: "/images/building-automobile.jpeg",
  },
];

const lifecycle = [
  {
    step: "01",
    title: "Pengadaan & Pemasangan Unit Baru",
    desc: "Mulai dari pengukuran ruang luncur (hoistway), pemilihan kapasitas lift/eskalator, hingga pemasangan mekanikal-elektrikal dan uji coba laik operasi.",
  },
  {
    step: "02",
    title: "Perawatan Berkala (Maintenance)",
    desc: "Kontrak servis rutin bulanan untuk pengecekan komponen penggerak, sensor keselamatan, serta pelumasan guna mencegah gangguan operasional gedung.",
  },
  {
    step: "03",
    title: "Perbaikan & Penggantian Komponen",
    desc: "Penanganan kerusakan teknis oleh teknisi berpengalaman dengan ketersediaan suku cadang terjamin agar unit lift segera beroperasi normal kembali.",
  },
  {
    step: "04",
    title: "Modernisasi Lift Lama",
    desc: "Peremajaan panel kontrol VVVF, sistem traksi hemat daya, operator pintu, maupun interior kabin pada unit elevator lama dari berbagai merek.",
  },
];

const technicalStrengths = [
  {
    num: "01",
    title: "Ketepatan Instalasi Lapangan",
    desc: "Pemasangan dilakukan mengikuti gambar kerja dan toleransi teknis yang ketat agar lift beroperasi stabil, senyap, dan presisi di setiap lantai.",
    icon: Wrench,
  },
  {
    num: "02",
    title: "Teknisi Berpengalaman Sejak 2009",
    desc: "Didukung tenaga teknis lapangan yang telah menangani proyek gedung komersial, instansi pemerintah, hotel, rumah sakit, hingga pabrik.",
    icon: Award,
  },
  {
    num: "03",
    title: "Ketersediaan Suku Cadang Terjamin",
    desc: "Pasokan komponen penggerak, papan kontrol, sensor pintu, dan suku cadang perawatan rutin tersedia untuk menjaga kelancaran operasional gedung.",
    icon: PackageCheck,
  },
  {
    num: "04",
    title: "Layanan Purna Jual & Darurat 24/7",
    desc: "Tim layanan purna jual siap merespons kebutuhan pengecekan rutin maupun panggilan darurat 24 jam agar downtime gedung tetap minimal.",
    icon: Clock,
  },
  {
    num: "05",
    title: "Standar Keamanan Tinggi",
    desc: "Dilengkapi sistem pengereman ganda, tirai sensor pintu inframerah, serta Automatic Rescue Device (ARD) saat terjadi pemadaman listrik.",
    icon: Shield,
  },
  {
    num: "06",
    title: "Efisiensi Daya Listrik",
    desc: "Menggunakan motor traksi gearless PMSM dan sistem kontrol VVVF yang menekan konsumsi listrik hingga 40%, serta opsi 220V 1-fasa untuk Home Elevator.",
    icon: Zap,
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<string | null>(generalFaqs[0].id);

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero Section (Dark Navy - Full-Bleed Right Image) */}
      <section className="relative bg-[#060D17] text-white overflow-hidden min-h-[82vh] flex items-center">
        <div className="absolute right-0 inset-y-0 w-full lg:w-[58%] pointer-events-none">
          <Image
            src="/images/passenger-elevator.jpg"
            alt="Lift Penumpang Kaca AMAN Elevator"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#060D17]/55 lg:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D17] via-[#060D17]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D17]/60 via-transparent to-[#060D17]/40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-28 pb-16">
          <div className="max-w-2xl space-y-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-400">
              PT. Anugerah Makmur Andalan • Spesialis Elevator &amp; Eskalator Sejak 2009
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Solusi Lift &amp; Eskalator Andal untuk Berbagai Jenis Bangunan
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Pengadaan, pemasangan, modernisasi, hingga perawatan berkala (maintenance) elevator dan eskalator dengan standar keamanan tinggi dan suku cadang terjamin.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="px-7 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2"
              >
                <span>Konsultasi Proyek</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/solutions"
                className="px-7 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold text-xs tracking-wider uppercase transition-colors"
              >
                Lihat Katalog Produk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics Bar (White) */}
      <section className="bg-white border-b border-slate-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="text-4xl sm:text-5xl font-black text-[#0A192F] tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[10px] tracking-widest text-slate-500 font-bold mt-2 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Logo Resmi Klien (White - Grayscale to Color Hover) */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase font-bold tracking-[0.2em] text-slate-500 mb-8">
            Dipercaya oleh Berbagai Perusahaan &amp; Instansi
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="h-20 px-4 py-3 bg-slate-50/70 border border-slate-200 flex items-center justify-center rounded-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={client.src}
                  alt={client.name}
                  className="h-10 md:h-12 w-auto max-w-full object-contain grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition duration-300"
                />
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 mt-8 max-w-2xl mx-auto leading-relaxed">
            Serta puluhan proyek gedung perkantoran, pabrik, rumah sakit, dan properti komersial lainnya di seluruh Indonesia.
          </p>
        </div>
      </section>

      {/* 4. Produk & Layanan Utama (White - Bento Grid) */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
              Produk &amp; Layanan Elevator
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 max-w-xl">
              9 tipe unit lift, eskalator, dan moving walk yang siap disesuaikan dengan ukuran ruang luncur (shaft) dan kapasitas beban proyek Anda.
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] hover:text-[#0A192F] uppercase tracking-widest group shrink-0"
          >
            <span>Lihat Semua 9 Produk</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Left Card: Passenger Elevator */}
          <Link
            href="/solutions/small-machine-room-passenger-elevator"
            className="md:col-span-7 bg-slate-700 relative min-h-[380px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
          >
            <Image
              src="/images/passenger-elevator.jpg"
              alt="Passenger Elevator"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Passenger Elevator
                </h3>
                <p className="text-xs md:text-sm text-white/80 line-clamp-2 mt-1.5 max-w-lg">
                  Solusi lift penumpang gedung bertingkat dengan pilihan ruang mesin ringkas atau tanpa ruang mesin.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>
          </Link>

          {/* Right Column: 2 Stacked Small Cards */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6">
            <Link
              href="/solutions/home-elevator"
              className="bg-slate-600 relative min-h-[180px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
            >
              <Image
                src="/images/home-lift.jpg"
                alt="Home Elevator"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
              <div className="relative z-10 p-6 lg:p-8 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Home Elevator</h3>
                  <p className="text-xs md:text-sm text-white/80 line-clamp-2 mt-1">
                    Lift pribadi yang senyap dan hemat daya untuk hunian bertingkat maupun vila.
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>
            </Link>

            <Link
              href="/solutions/freight-elevator"
              className="bg-slate-600 relative min-h-[180px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
            >
              <Image
                src="/images/cargo-elevator.jpg"
                alt="Freight Elevator"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
              <div className="relative z-10 p-6 lg:p-8 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Freight Elevator</h3>
                  <p className="text-xs md:text-sm text-white/80 line-clamp-2 mt-1">
                    Lift barang berkapasitas besar yang tangguh untuk pabrik dan gudang logistik.
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>
            </Link>
          </div>

          {/* Bottom Row: 2 Side-by-Side Cards */}
          <Link
            href="/solutions/escalator"
            className="md:col-span-6 bg-slate-700 relative min-h-[220px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
          >
            <Image
              src="/images/escalator.jpg"
              alt="Escalator & Moving Walk"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Escalator &amp; Moving Walk
                </h3>
                <p className="text-xs md:text-sm text-white/80 line-clamp-2 mt-1.5">
                  Eskalator dan travelator hemat energi untuk area publik, bandara, mal, maupun supermarket.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>
          </Link>

          <Link
            href="/solutions/dumbwaiter-elevator"
            className="md:col-span-6 bg-slate-700 relative min-h-[220px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
          >
            <Image
              src="/images/dumbwaiter.jpg"
              alt="Dumbwaiter"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Dumbwaiter</h3>
                <p className="text-xs md:text-sm text-white/80 line-clamp-2 mt-1.5">
                  Lift makanan higienis untuk mempercepat operasional restoran, hotel, dan rumah sakit.
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>
          </Link>
        </div>
      </section>

      {/* 5. Sektor Bangunan Yang Kami Layani (White - 5 Vertical Cards) */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-[#0A192F] tracking-tight">
              Jenis Bangunan yang Kami Tangani
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Spesifikasi unit disesuaikan dengan fungsi gedung, kapasitas penumpang atau barang, dan kondisi lapangan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sec, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-xl aspect-[4/3] min-h-[280px] bg-slate-800 group"
              >
                <Image
                  src={sec.image}
                  alt={sec.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060D17]/90 via-[#060D17]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                  <h3 className="font-bold text-lg text-white leading-snug">
                    {sec.name}
                  </h3>
                  <p className="text-sm text-white/85 mt-1 line-clamp-2">
                    {sec.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Layanan Menyeluruh (White - 2x2 Grid) */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="max-w-xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
            Layanan Pengadaan hingga Maintenance
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Satu mitra teknis untuk seluruh kebutuhan pemasangan baru, perbaikan, maupun kontrak perawatan gedung Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lifecycle.map((serv) => (
            <div
              key={serv.step}
              className="p-8 sm:p-10 bg-slate-50 border border-slate-200 hover:border-[#2563EB] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-black text-slate-300 block mb-4">
                  {serv.step}
                </span>
                <h3 className="text-lg font-bold text-[#0A192F] mb-2">
                  {serv.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {serv.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Portofolio Pilihan (White - Asymmetric Grid) */}
      <section className="py-20 sm:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
                Referensi Proyek Terpasang
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-2">
                Contoh penerapan produk elevator dan eskalator kami di berbagai sektor gedung.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] hover:text-[#0A192F] uppercase tracking-widest group shrink-0"
            >
              <span>Lihat Semua Proyek</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {projectsData[0] && (
              <div className="lg:col-span-7 h-full flex flex-col">
                <div className="flex-1 min-h-[300px] sm:min-h-[380px] bg-slate-200 border border-slate-200 relative overflow-hidden">
                  <Image
                    src={projectsData[0].image}
                    alt={projectsData[0].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="pt-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                      {projectsData[0].productLabel}
                    </span>
                    <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                      {projectsData[0].location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0A192F]">
                    {projectsData[0].name}
                  </h3>
                </div>
              </div>
            )}

            <div className="lg:col-span-5 flex flex-col gap-6">
              {projectsData.slice(1, 3).map((project) => (
                <div key={project.id}>
                  <div className="aspect-16/10 bg-slate-200 border border-slate-200 relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                        {project.productLabel}
                      </span>
                      <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0A192F]">
                      {project.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Keunggulan Teknis & Purna Jual (Dark Navy - 6 Thin Cards) */}
      <section className="bg-[#060D17] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Mengapa Kontraktor &amp; Pemilik Gedung Memilih AMAN Elevator
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-3">
              Fokus pada ketepatan instalasi, dukungan teknisi berpengalaman sejak 2009, ketersediaan suku cadang, dan layanan purna jual 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalStrengths.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white/5 border border-white/10 p-8 hover:border-[#2563EB] transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="w-5 h-5 text-blue-400" />
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Profil Singkat Perusahaan (White - 2 Columns) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight leading-tight">
              Mitra Spesialis Pengadaan &amp; Perawatan Elevator Sejak 2009
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Didirikan pada tahun 2009 (Akta Notaris Eny Sulaksono, SH, No. 2 tanggal 10 Agustus 2009), PT. Anugerah Makmur Andalan (AMAN Elevator) bergerak di bidang pengadaan, instalasi, modernisasi, dan pemeliharaan sistem transportasi vertikal.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Kami membantu pemilik gedung, kontraktor, dan pengembang mendapatkan solusi lift dan eskalator yang aman, efisien daya, serta sesuai dengan spesifikasi teknis bangunan.
            </p>

            <div className="border-l-2 border-[#2563EB]/30 pl-5 space-y-4 pt-2">
              <div>
                <p className="text-xs font-bold text-[#2563EB]">2009</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  Pendirian Resmi Perusahaan (Akta Notaris No. 2, 10 Agustus 2009)
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2563EB]">2013</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  Ekspansi Proyek Gedung Perkantoran, Perbankan, Hotel &amp; Instansi
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2563EB]">Sekarang</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  9 Lini Produk Lengkap, Suku Cadang Terjamin &amp; Teknisi 24/7
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative pb-6 sm:pb-0">
            <div className="aspect-4/3 bg-slate-200 border border-slate-200 relative overflow-hidden">
              <Image
                src="/images/technician-maintenance.jpg"
                alt="Teknisi AMAN Elevator melakukan pengecekan panel kontrol"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-white border border-slate-200 shadow-lg rounded-lg p-5 sm:p-6 max-w-[250px] relative sm:absolute sm:-bottom-6 sm:-left-6 mt-4 sm:mt-0">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-base font-black tracking-wider uppercase text-[#0A192F]">
                  STANDAR KEAMANAN
                </h3>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Instalasi dan perawatan rutin mengacu pada standar keselamatan lift internasional dengan teknisi berpengalaman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section (White - Interactive Accordion) */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {generalFaqs.slice(0, 3).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between text-left font-semibold text-[#0A192F] hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-[#2563EB]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Final CTA Banner (Dark Navy) */}
      <section className="bg-[#060D17] text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Butuh Konsultasi Ukuran Ruang Luncur atau Penawaran Lift?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Diskusikan kebutuhan ukuran hoistway, kapasitas beban, maupun jadwal survei lokasi bersama tim teknis PT. Anugerah Makmur Andalan.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
            >
              <span>Konsultasi Proyek</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/6281585424067"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/30 hover:border-white text-white font-bold text-xs tracking-wider uppercase transition-colors"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
