"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";

export function HomeProjectsSpotlight() {
  const spotlightList = PROJECTS.slice(0, 4);
  const [activeId, setActiveId] = useState(spotlightList[0].id);
  const activeProject =
    spotlightList.find((p) => p.id === activeId) || spotlightList[0];

  return (
    <section className="relative bg-white py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-3">
              <Layers className="w-4 h-4" />
              <span>{"// 03. Solution Blueprints"}</span>
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#142E50]">
              Engineered Reference Architectures
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Explore our customizable POS platforms, Android mobile apps, e-commerce storefronts, and ERP architectures built for speed and scale.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#142E50] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0799A5] transition-colors self-start md:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Split Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Project Showcase */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="h-full rounded-3xl bg-[#F3F8FC] border border-[#142E50]/10 p-5 sm:p-6 flex flex-col justify-between shadow-[0_14px_40px_rgba(20,46,80,0.06)]"
              >
                <ProjectMockup project={activeProject} />

                <div className="pt-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#142E50] text-white px-3 py-1 text-xs font-semibold">
                      {activeProject.category}
                    </span>
                    <span className="rounded-full bg-[#0799A5]/12 text-[#0799A5] px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold">
                      {activeProject.year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#142E50]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white border border-[#142E50]/12 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#142E50]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects?project=${activeProject.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-5 py-2.5 text-xs font-bold text-[#071222] hover:shadow-lg transition-all"
                    >
                      <span>Explore Blueprint</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Selectable Project Stack */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
            <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase tracking-widest text-slate-500 px-1">
              Click a Project to Spotlight
            </div>

            <div className="flex-1 flex flex-col gap-3">
              {spotlightList.map((project) => {
                const isActive = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveId(project.id)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? "bg-[#142E50] text-white border-[#0799A5] shadow-[0_14px_34px_rgba(20,46,80,0.22)]"
                        : "bg-[#F3F8FC] text-[#142E50] border-[#142E50]/10 hover:border-[#0799A5]/50 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? "text-[#70C900]" : "text-[#0799A5]"
                        }`}
                      >
                        {project.category}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          isActive ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {project.year}
                      </span>
                    </div>
                    <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                      {project.title}
                    </div>
                    <p
                      className={`mt-1 text-xs line-clamp-2 ${
                        isActive ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {project.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
