"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { projectsData } from "@/data/projects";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "industrial", label: "Industrial" },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeTab);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-navy-950 text-white py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold mb-4">
                Portofolio Proyek
              </p>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase leading-tight">
                Projects Built for the Way People Move.
              </h1>
            </div>
            <div className="lg:col-span-4 text-slate-300 text-sm leading-relaxed">
              Pilihan instalasi struktural penting kami di berbagai sektor residensial, komersial, dan industri. Rekayasa presisi berpadu dengan visi arsitektur.
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="border-b border-slate-200 sticky top-20 bg-white/95 backdrop-blur-md z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 sm:gap-6 overflow-x-auto py-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === cat.id
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-slate-200 overflow-hidden flex flex-col group hover:shadow-lg transition-all"
            >
              {/* Image / Graphic box */}
              <div className="aspect-16/11 bg-slate-900 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 engineering-grid opacity-30 group-hover:scale-105 transition-transform duration-500" />
                <div className="text-center p-6 relative z-10">
                  <span className="text-xs uppercase font-mono tracking-widest text-blue-400 block mb-1">
                    {project.categoryLabel}
                  </span>
                  <p className="text-white font-bold text-lg">{project.title}</p>
                </div>

                {project.tag && (
                  <span className="absolute top-4 left-4 bg-slate-900/90 text-white text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 border border-white/20">
                    {project.tag}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider group-hover:text-blue-600 transition-colors">
                    Lihat Detail
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Action */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3.5 border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold text-xs uppercase tracking-widest transition-colors">
            Muat Proyek Lainnya
          </button>
        </div>
      </section>
    </div>
  );
}
