"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { projectsData } from "@/data/projects";

const categories = [
  { id: "all", label: "ALL PROJECTS" },
  { id: "residential", label: "RESIDENTIAL" },
  { id: "commercial", label: "COMMERCIAL" },
  { id: "industrial", label: "INDUSTRIAL" },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeTab);

  const featuredProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);

  return (
    <div className="bg-white text-slate-900">
      {/* Header Banner - Light Editorial */}
      <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[1.05] text-[#0A192F]">
                PROJECTS BUILT FOR THE WAY PEOPLE MOVE.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 text-slate-500 text-xs sm:text-sm leading-relaxed">
              Pilihan instalasi struktural penting kami di berbagai sektor residensial, komersial, dan industri. Rekayasa presisi berpadu dengan visi arsitektur.
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 border-b border-slate-200 overflow-x-auto">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`pb-3 pt-2 text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px ${
                    isActive
                      ? "border-[#2563EB] text-[#2563EB]"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {cat.label}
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
          <article className="group relative aspect-16/10 sm:aspect-16/9 bg-slate-200 overflow-hidden mb-16">
            <Image
              src={featuredProject.image}
              alt={featuredProject.title}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Bottom Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />

            {/* Overlay Content */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-white text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {featuredProject.categoryLabel}
                  </span>
                  {featuredProject.tag && (
                    <span className="bg-white text-[#0A192F] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                      {featuredProject.tag}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {featuredProject.title}
                </h2>

                <p className="text-xs text-slate-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span>{featuredProject.location}</span>
                </p>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/40 bg-slate-900/40 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-widest group-hover:bg-white group-hover:text-[#0A192F] transition-colors">
                  <span>VIEW DETAILS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* 2. Remaining Projects - Staggered 2-Column Editorial Grid */}
        {remainingProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {remainingProjects.map((project, index) => (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  index % 2 === 1 ? "md:mt-16" : ""
                }`}
              >
                {/* Project Image */}
                <div className="aspect-4/3 bg-slate-200 relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Metadata Below Image */}
                <div className="pt-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-slate-300 bg-white text-slate-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                      {project.categoryLabel}
                    </span>
                    {project.tag && (
                      <span className="border border-slate-300 bg-white text-slate-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                        {project.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#0A192F] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{project.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Divider & Load More Action */}
        <div className="mt-20 pt-12 border-t border-slate-200 text-center">
          <button className="px-8 py-3 border border-slate-400 text-[#0A192F] hover:border-[#0A192F] hover:bg-[#0A192F] hover:text-white font-bold text-[11px] uppercase tracking-widest transition-colors cursor-pointer">
            Muat Proyek Lainnya
          </button>
        </div>
      </section>
    </div>
  );
}
