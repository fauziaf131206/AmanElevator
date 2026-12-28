"use client";

import React, { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { projectsData } from "@/data/projects";

const categories = [
  { id: "all", label: "ALL PROJECTS" },
  { id: "residential", label: "RESIDENTIAL" },
  { id: "commercial", label: "COMMERCIAL" },
  { id: "industrial", label: "INDUSTRIAL" },
];

export default function ProjectsCatalog() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeTab);

  const featuredProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);

  return (
    <>
      {/* Filter Tabs */}
      <section className="border-b border-slate-200 sticky top-20 bg-white/95 backdrop-blur-md z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 sm:gap-10 overflow-x-auto">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`py-4 text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                    isActive
                      ? "border-[#2563EB] text-[#0A192F]"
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

      {/* Projects Editorial Layout */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Featured Full-Width Project */}
        {featuredProject && (
          <article className="group border-b border-slate-200 pb-14">
            <div className="aspect-16/9 sm:aspect-21/9 bg-slate-200 relative overflow-hidden flex items-center justify-center border border-slate-200">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500">
                {featuredProject.title}
              </span>
              {featuredProject.tag && (
                <span className="absolute top-4 left-4 bg-white/95 text-[#0A192F] text-[10px] uppercase font-mono tracking-wider px-3 py-1 border border-slate-200">
                  {featuredProject.tag}
                </span>
              )}
            </div>

            <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="font-mono uppercase tracking-widest text-[#2563EB] font-semibold">
                    {featuredProject.categoryLabel}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {featuredProject.location}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#0A192F] tracking-tight group-hover:text-[#2563EB] transition-colors">
                  {featuredProject.title}
                </h2>
                {featuredProject.description && (
                  <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                    {featuredProject.description}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0A192F] group-hover:text-[#2563EB] transition-colors">
                  <span>VIEW DETAILS</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* 2. Remaining Projects - Staggered 2-Column Editorial Grid */}
        {remainingProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
            {remainingProjects.map((project, index) => (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  index % 2 === 1 ? "md:mt-16" : ""
                }`}
              >
                {/* Clean Gray Image Placeholder */}
                <div className="aspect-16/11 bg-slate-200 relative overflow-hidden flex items-center justify-center border border-slate-200">
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-500">
                    {project.title}
                  </span>
                  {project.tag && (
                    <span className="absolute top-4 left-4 bg-white/95 text-[#0A192F] text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 border border-slate-200">
                      {project.tag}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="pt-6 space-y-3 border-b border-slate-200 pb-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="font-mono uppercase tracking-widest text-[#2563EB] font-semibold">
                      {project.categoryLabel}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {project.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0A192F] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>

                  {project.description && (
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  )}

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0A192F] group-hover:text-[#2563EB] transition-colors">
                      <span>VIEW DETAILS</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Action */}
        <div className="pt-6 text-center">
          <button className="px-8 py-3.5 border border-slate-300 text-[#0A192F] hover:border-[#0A192F] hover:bg-[#0A192F] hover:text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer">
            Muat Proyek Lainnya
          </button>
        </div>
      </section>
    </>
  );
}
