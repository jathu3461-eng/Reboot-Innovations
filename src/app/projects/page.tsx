"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { TiltCard } from "@/components/ui/TiltCard";
import { MetallicText } from "@/components/ui/MetallicText";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#030712] text-white min-h-screen">
      {/* Dark Cosmic Header */}
      <section className="relative bg-cosmos bg-circuit-grid-dark pt-36 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 w-[480px] h-[340px] rounded-full bg-cyan-500/15 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            // Portfolio &amp; Case Studies
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] max-w-4xl leading-[1.06]">
            <span className="text-3d-depth">Engineered for </span>
            <MetallicText effect="metallic-shine" depth interactive>
              Real-World Impact.
            </MetallicText>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore our delivered POS systems, Android mobile applications, e-commerce
            platforms, ERP dashboards, 3D websites, and digital marketing campaigns.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  cat === activeCategory
                    ? "bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] text-[#020617] border-transparent font-bold shadow-[0_0_24px_rgba(34,211,238,0.4)]"
                    : "bg-white/[0.04] text-slate-300 border-white/15 hover:border-cyan-400/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 sm:py-24 bg-[#040915] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project, idx) => (
              <TiltCard
                key={project.id}
                glowColor={idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "blue" : "violet"}
                className="p-5 flex flex-col justify-between"
              >
                <div>
                  <ProjectMockup project={project} />

                  <div className="pt-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-[family-name:var(--font-jetbrains-mono)] font-bold uppercase text-cyan-300">
                        {project.category}
                      </span>
                      <span className="text-slate-400 font-semibold">
                        {project.year}
                      </span>
                    </div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/[0.05] border border-cyan-400/20 px-2.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] text-[#020617] px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-300 hover:text-white transition-colors"
                    >
                      <span>Live Link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#020612]/85 backdrop-blur-xl p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl glass-panel-strong p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6 border border-cyan-400/30"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-400 text-white hover:text-[#020617] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pr-10">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-cyan-300">
                  {selectedProject.category} • {selectedProject.client}
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h2>
              </div>

              <ProjectMockup project={selectedProject} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-cyan-300">
                    The Challenge
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-[#70C900]">
                    Our Solution
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-cyan-400/12 border border-cyan-400/25 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] px-5 py-2.5 text-xs font-bold text-[#020617]"
                >
                  <span>Build Something Similar</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
