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
  Sliders,
  Cpu,
  Award,
  ChevronDown,
  Quote,
} from "lucide-react";
import { generalFaqs } from "@/data/faq";
import { projectsData } from "@/data/projects";

const stats = [
  { value: "15+", label: "TAHUN PENGALAMAN" },
  { value: "500+", label: "PROYEK SELESAI" },
  { value: "50+", label: "KOTA DILAYANI" },
  { value: "99%", label: "KEPUASAN KLIEN" },
];

const sectors = [
  {
    name: "Residensial",
    desc: "Apartemen & private estate",
    image: "/images/sector-residential.jpg",
  },
  {
    name: "Komersial",
    desc: "Gedung perkantoran & bisnis",
    image: "/images/sector-commercial.jpg",
  },
  {
    name: "Perhotelan",
    desc: "Hotel & resor premium",
    image: "/images/sector-hospitality.jpg",
  },
  {
    name: "Kesehatan",
    desc: "Rumah sakit & fasilitas medis",
    image: "/images/sector-healthcare.jpg",
  },
  {
    name: "Industri",
    desc: "Pabrik & pusat logistik",
    image: "/images/sector-industrial.jpg",
  },
];

const lifecycle = [
  {
    step: "01",
    title: "Installation",
    desc: "Rekayasa presisi dan protokol keselamatan ketat memastikan implementasi sempurna sejak hari pertama.",
  },
  {
    step: "02",
    title: "Maintenance",
    desc: "Program perawatan preventif yang disesuaikan dengan pola penggunaan Anda untuk meminimalkan waktu henti (downtime).",
  },
  {
    step: "03",
    title: "Repair",
    desc: "Tim respon cepat yang dilengkapi dengan komponen orisinal untuk memulihkan layanan dengan cepat dan aman.",
  },
  {
    step: "04",
    title: "Modernization",
    desc: "Tingkatkan sistem lama dengan teknologi terbaru untuk memperbaiki efisiensi, estetika, dan keselamatan.",
  },
];

const technicalStrengths = [
  {
    num: "01",
    title: "Keunggulan Teknis",
    desc: "Praktik rekayasa ketat untuk memastikan keandalan jangka panjang dan operasi yang mulus.",
    icon: Award,
  },
  {
    num: "02",
    title: "Keamanan Utama",
    desc: "Melampaui standar keselamatan internasional dengan sistem perlindungan berlapis.",
    icon: Shield,
  },
  {
    num: "03",
    title: "Efisiensi Energi",
    desc: "Penggerak regeneratif dan mode siaga pintar yang secara signifikan mengurangi konsumsi daya.",
    icon: Zap,
  },
  {
    num: "04",
    title: "Dukungan 24/7",
    desc: "Respons darurat khusus dan pemantauan pemeliharaan proaktif sepanjang waktu.",
    icon: Clock,
  },
  {
    num: "05",
    title: "Kustomisasi Estetika",
    desc: "Pilihan desain kabin yang luas untuk berpadu sempurna dengan arsitektur bangunan Anda.",
    icon: Sliders,
  },
  {
    num: "06",
    title: "Teknologi Pintar",
    desc: "Integrasi IoT dan sistem kontrol tujuan untuk manajemen lalu lintas yang optimal.",
    icon: Cpu,
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<string | null>(generalFaqs[0].id);

  return (
    <div className="bg-white text-slate-900">
      {/* 1. Hero Section (Dark Navy - 2 Columns) */}
      <section className="relative bg-[#060D17] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-32 pb-20 lg:pt-36 lg:pb-24">
            {/* Left Column: Title, Subtitle, CTA */}
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[1.05]">
                ENGINEERED FOR <br />
                BETTER MOVEMENT.
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Solusi elevator dan lift yang dirancang untuk berbagai kebutuhan hunian, komersial, dan industri. Kami membangun untuk ketahanan, keamanan, dan performa tinggi.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/solutions"
                  className="px-7 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-colors inline-flex items-center gap-2"
                >
                  <span>Lihat Solusi</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-7 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold text-xs tracking-wider uppercase transition-colors"
                >
                  Konsultasikan Proyek Anda
                </Link>
              </div>
            </div>

            {/* Right Column: Elevator Image with Left Blend Gradient */}
            <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[540px] w-full bg-slate-800 overflow-hidden">
              <Image
                src="/images/passenger-elevator.jpg"
                alt="AMAN Glass Passenger Elevator"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#060D17] via-[#060D17]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060D17]/80 via-transparent to-[#060D17]/40" />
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

      {/* 3. Client Logos Bar (White) */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 mb-6">
            Dipercaya Oleh Berbagai Perusahaan Terkemuka
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
            {[
              "CORPORATE TOWER",
              "METROPOLIS GROUP",
              "HORIZON RESIDENCE",
              "SUMMIT HOLDINGS",
              "APEX LOGISTICS",
            ].map((client, idx) => (
              <div
                key={idx}
                className="h-10 bg-slate-100 border border-slate-200 flex items-center justify-center font-bold tracking-wider text-[10px] text-slate-500 px-3"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineering Solutions Showcase (White - Bento Grid) */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
              Engineering Solutions
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 max-w-xl">
              Rangkaian sistem transportasi vertikal yang komprehensif, dirancang khusus untuk memenuhi kebutuhan spesifik setiap struktur bangunan.
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] hover:text-[#0A192F] uppercase tracking-widest group shrink-0"
          >
            <span>Lihat Semua Produk</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Left Card: Passenger Elevators */}
          <Link
            href="/solutions/passenger-elevator"
            className="md:col-span-7 bg-slate-700 relative min-h-[380px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group"
          >
            <Image
              src="/images/passenger-elevator.jpg"
              alt="Passenger Elevators"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Passenger Elevators
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-md leading-relaxed">
                Solusi berkecepatan tinggi dan hemat energi untuk gedung komersial dan residensial bertingkat menengah hingga tinggi.
              </p>
            </div>
          </Link>

          {/* Right Column: 2 Stacked Small Cards */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6">
            <div className="bg-slate-600 relative min-h-[180px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group">
              <Image
                src="/images/home-lift.jpg"
                alt="Home Lifts"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="relative z-10 p-6 lg:p-8">
                <h3 className="text-lg font-bold text-white">Home Lifts</h3>
                <p className="text-xs text-slate-200 mt-1">
                  Mobilitas elegan untuk hunian mewah tanpa ruang mesin.
                </p>
              </div>
            </div>

            <div className="bg-slate-600 relative min-h-[180px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group">
              <Image
                src="/images/cargo-elevator.jpg"
                alt="Cargo Elevators"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="relative z-10 p-6 lg:p-8">
                <h3 className="text-lg font-bold text-white">Cargo Elevators</h3>
                <p className="text-xs text-slate-200 mt-1">
                  Kapasitas besar dan daya tahan tinggi untuk kebutuhan industri.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row: 2 Side-by-Side Cards */}
          <div className="md:col-span-6 bg-slate-700 relative min-h-[220px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group">
            <Image
              src="/images/escalator.jpg"
              alt="Escalators & Moving Walks"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8">
              <h3 className="text-xl font-bold text-white">
                Escalators &amp; Moving Walks
              </h3>
              <p className="text-xs text-slate-200 mt-1">
                Transportasi kontinu untuk area dengan volume lalu lintas tinggi.
              </p>
            </div>
          </div>

          <div className="md:col-span-6 bg-slate-700 relative min-h-[220px] flex flex-col justify-end overflow-hidden rounded-lg border border-slate-800/40 group">
            <Image
              src="/images/dumbwaiter.jpg"
              alt="Dumbwaiters"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8">
              <h3 className="text-xl font-bold text-white">Dumbwaiters</h3>
              <p className="text-xs text-slate-200 mt-1">
                Solusi angkut barang ringan efisien untuk perhotelan dan rumah sakit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sektor Yang Kami Layani (White - 5 Vertical Cards) */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-[#0A192F] tracking-tight">
              Sektor Yang Kami Layani
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Solusi mobilitas yang disesuaikan untuk menjawab tuntutan unik dari berbagai lingkungan bangunan.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {sectors.map((sec, i) => (
              <div
                key={i}
                className="relative aspect-3/4 bg-slate-600 overflow-hidden flex flex-col justify-end group"
              >
                <Image
                  src={sec.image}
                  alt={sec.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                <div className="relative z-10 p-5">
                  <h3 className="font-bold text-sm text-white">{sec.name}</h3>
                  <p className="text-[11px] text-slate-200 mt-1">{sec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Lifecycle Services (White - 2x2 Grid) */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="max-w-xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
            Lifecycle Services
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Kami mendukung investasi Anda melalui setiap tahap masa operasionalnya.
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

      {/* 7. Karya Pilihan (White - Asymmetric Grid) */}
      <section className="py-20 sm:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] tracking-tight">
                Karya Pilihan
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-2">
                Pilihan instalasi terbaru yang menunjukkan kemampuan rekayasa teknik kami.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] hover:text-[#0A192F] uppercase tracking-widest group shrink-0"
            >
              <span>Lihat Portofolio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Left Card */}
            {projectsData[0] && (
              <div className="lg:col-span-7 h-full flex flex-col">
                <div className="flex-1 min-h-[300px] sm:min-h-[380px] bg-slate-200 border border-slate-200 relative overflow-hidden">
                  <Image
                    src={projectsData[0].image}
                    alt={projectsData[0].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="pt-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                      {projectsData[0].categoryLabel}
                    </span>
                    <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                      {projectsData[0].location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0A192F]">
                    {projectsData[0].title}
                  </h3>
                </div>
              </div>
            )}

            {/* Right Column: 2 Stacked Small Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {projectsData.slice(1, 3).map((project) => (
                <div key={project.id}>
                  <div className="aspect-16/10 bg-slate-200 border border-slate-200 relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                        {project.categoryLabel}
                      </span>
                      <span className="border border-slate-300 text-[10px] uppercase font-bold text-slate-600 px-2 py-0.5">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0A192F]">
                      {project.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimoni (White - Generous Whitespace) */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-6 h-6 text-[#2563EB]/40 mx-auto mb-6" />
          <blockquote className="text-xl sm:text-2xl font-medium text-[#0A192F] leading-relaxed">
            &ldquo;Dedikasi tim AMAN terhadap standar keselamatan dan ketepatan waktu instalasi sangat luar biasa. Mereka memberikan solusi elevator yang benar-benar mengubah cara bangunan kami beroperasi.&rdquo;
          </blockquote>
          <p className="mt-8 font-bold text-[#0A192F] text-sm">
            Budi Santoso
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Direktur Operasional, Grand Plaza
          </p>
        </div>
      </section>

      {/* 9. Keunggulan Teknis (Dark Navy - 6 Thin Cards) */}
      <section className="bg-[#060D17] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Engineered with purpose. Built for reliability.
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-3">
              Standar tanpa kompromi pada setiap ruang luncur, sangkar, dan komponen yang kami berikan.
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

      {/* 10. Profil Singkat & ISO 9001 (White - 2 Columns) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & Milestones */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A192F] uppercase tracking-tight leading-tight">
              BUILDING THE FUTURE OF VERTICAL MOBILITY.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Anugerah Makmur Andalan (AMAN) didirikan dengan satu visi: untuk meningkatkan standar transportasi vertikal di Indonesia melalui rekayasa superior dan layanan tanpa kompromi.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Kami bermitra dengan para pemimpin teknologi global sembari mempertahankan keahlian lokal yang mendalam, memungkinkan kami untuk memberikan solusi kelas dunia yang disesuaikan dengan kebutuhan spesifik dari iklim dan infrastruktur regional kita.
            </p>

            <div className="border-l-2 border-[#2563EB]/30 pl-5 space-y-4 pt-2">
              <div>
                <p className="text-xs font-bold text-[#2563EB]">2009</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  Pendirian Perusahaan
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2563EB]">2015</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  Ekspansi Komersial High-Rise
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2563EB]">2023</p>
                <p className="text-xs font-semibold text-[#0A192F]">
                  Divisi Smart Elevator
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Technician Photo + ISO 9001 Corner Badge */}
          <div className="lg:col-span-6 relative pb-6 sm:pb-0">
            <div className="aspect-4/3 bg-slate-200 border border-slate-200 relative overflow-hidden">
              <Image
                src="/images/technician-maintenance.jpg"
                alt="Teknisi AMAN melakukan inspeksi panel kontrol elevator"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-white border border-slate-200 shadow-lg rounded-lg p-5 sm:p-6 max-w-[230px] relative sm:absolute sm:-bottom-6 sm:-left-6 mt-4 sm:mt-0">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-lg font-black tracking-wider uppercase text-[#0A192F]">
                  ISO 9001
                </h3>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Sertifikasi Manajemen Mutu untuk perancangan, instalasi, dan servis berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ Section (White - Interactive Accordion) */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] tracking-tight">
              Pertanyaan Umum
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

      {/* 12. Final CTA Banner (Dark Navy) */}
      <section className="bg-[#060D17] text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight">
            MARI WUJUDKAN PROYEK ANDA.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Terhubung dengan tim ahli teknis kami untuk mendiskusikan spesifikasi, jadwal, dan solusi khusus untuk pengembangan Anda berikutnya.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase inline-flex items-center gap-2 transition-colors"
            >
              <span>Konsultasikan Proyek Anda</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/6281234567890"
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
