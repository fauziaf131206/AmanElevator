"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Layers, Box } from "lucide-react";
import { projectsData } from "@/data/projects";

const productFilters = [
  { id: "all", label: "Semua Proyek" },
  { id: "passenger", label: "Passenger Lift" },
  { id: "bed", label: "Bed Lift (Rumah Sakit)" },
  { id: "cargo", label: "Freight / Cargo Lift" },
  { id: "dumbwaiter", label: "Dumbwaiter" },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.productType === activeTab);

  const featuredProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);

  return (
    <div className="bg-white text-slate-900">
      {/* Header Banner - Light Editorial */}
      <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#2563EB] font-semibold mb-3">
                44 Referensi Pekerjaan Resmi
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#0A192F]">
                Referensi Proyek &amp; Instalasi Lapangan AMAN Elevator
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 text-slate-500 text-xs sm:text-sm leading-relaxed">
              Daftar pemasangan resmi PT. Anugerah Makmur Andalan di gedung perkantoran, hotel, rumah sakit, universitas, pabrik, hingga hunian pribadi.
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs by Product Type */}
      <section className="bg-white sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 sm:gap-8 border-b border-slate-200 overflow-x-auto">
            {productFilters.map((tab) => {
              const isActive = activeTab === tab.id;
              const count =
                tab.id === "all"
                  ? projectsData.length
                  : projectsData.filter((p) => p.productType === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 pt-2 text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px ${
                    isActive
                      ? "border-[#2563EB] text-[#2563EB]"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Content */}
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Featured Full-Width Project */}
        {featuredProject && (
          <article className="group relative aspect-16/10 sm:aspect-16/9 bg-slate-200 overflow-hidden mb-14 rounded-lg border border-slate-200">
            <Image
              src={featuredProject.image}
              alt={featuredProject.name}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-white text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {featuredProject.productLabel}
                  </span>
                  <span className="bg-white/90 text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {featuredProject.floors} Lantai
                  </span>
                  <span className="bg-white/90 text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {featuredProject.qty} Unit
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {featuredProject.name}
                </h2>

                <p className="text-xs text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span>{featuredProject.location}</span>
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/40 bg-slate-900/40 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#0A192F] transition-colors"
                >
                  <span>KONSULTASI SERUPA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* 2. Remaining Projects Grid */}
        {remainingProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white border border-slate-200 hover:border-[#2563EB] transition-colors flex flex-col overflow-hidden rounded-lg"
              >
                <div className="aspect-4/3 bg-slate-200 relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block border border-slate-300 bg-slate-50 text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                      {project.productLabel}
                    </span>

                    <h3 className="text-lg font-bold text-[#0A192F] group-hover:text-[#2563EB] transition-colors">
                      {project.name}
                    </h3>

                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{project.location}</span>
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                      {project.floors} Lantai
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Box className="w-3.5 h-3.5 text-[#2563EB]" />
                      Qty: {project.qty} Unit
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-20 pt-12 border-t border-slate-200 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-slate-400 text-[#0A192F] hover:border-[#0A192F] hover:bg-[#0A192F] hover:text-white font-bold text-[11px] uppercase tracking-widest transition-colors"
          >
            <span>Konsultasi Ukuran Shaft &amp; Survei Lokasi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
