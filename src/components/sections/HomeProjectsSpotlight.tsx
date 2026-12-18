"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";

export function HomeProjectsSpotlight() {
  const spotlightList = PROJECTS.slice(0, 3);
  const [activeId, setActiveId] = useState(spotlightList[0].id);
  const activeProject =
    spotlightList.find((p) => p.id === activeId) || spotlightList[0];

  return (
    <section className="relative bg-white py-18 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-2">
              {"// Featured Solutions"}
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight text-[#142E50]">
              Built for Real Business Results
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-bold text-[#142E50] hover:text-[#0799A5] transition-colors self-start md:self-auto"
          >
            <span>Explore All Solutions</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Clean Pill Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {spotlightList.map((project) => {
            const isActive = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveId(project.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#142E50] text-white border-[#142E50] shadow-sm"
                    : "bg-[#F3F8FC] text-[#142E50] border-[#142E50]/10 hover:border-[#0799A5]"
                }`}
              >
                {project.category}
              </button>
            );
          })}
        </div>

        {/* Compact 2-Column Active Preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl bg-[#F3F8FC] border border-[#142E50]/10 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
          >
            <div className="lg:col-span-6">
              <ProjectMockup project={activeProject} />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#0799A5]/12 text-[#0799A5] px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase tracking-wider">
                {activeProject.industry}
              </span>

              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#142E50]">
                {activeProject.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeProject.tagline}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProject.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white border border-[#142E50]/10 px-3 py-1 text-xs font-semibold text-[#142E50]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href={`/projects?project=${activeProject.id}`}
                  className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3 text-xs sm:text-sm font-bold text-[#071222]"
                >
                  <span>View Architecture</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#142E50]/15 hover:border-[#0799A5] px-5 py-3 text-xs sm:text-sm font-bold text-[#142E50] transition-colors"
                >
                  <span>Request Demo</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
