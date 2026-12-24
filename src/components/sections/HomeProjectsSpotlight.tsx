"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { TiltCard } from "@/components/ui/TiltCard";
import { MetallicText } from "@/components/ui/MetallicText";

export function HomeProjectsSpotlight() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const activeProject =
    PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative min-h-dvh flex flex-col justify-center bg-[#040915] pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden border-t border-white/5"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 w-[520px] h-[520px] rounded-full bg-cyan-500/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 w-[480px] h-[480px] rounded-full bg-violet-600/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>// 04. Our Work &amp; Projects</span>
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
              <span className="text-3d-depth">High-Impact </span>
              <MetallicText effect="metallic-shine" depth interactive>
                Digital Showcase.
              </MetallicText>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Full-scale POS platforms, Android logistics apps, next-gen e-commerce,
              enterprise ERP dashboards, 3D web experiences, and growth campaigns.
            </p>
          </div>
        </div>

        {/* Full-Width Interactive Flagship Spotlight */}
        <div className="mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[32px] glass-panel-strong glow-border-animated p-5 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Large 3D Perspective Mockup */}
                <div className="lg:col-span-7">
                  <ProjectMockup project={activeProject} large />
                </div>

                {/* Narrative & Interactive Actions */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-cyan-400/15 border border-cyan-400/35 text-cyan-200 px-3.5 py-1 text-xs font-bold">
                      {activeProject.category}
                    </span>
                    <span className="rounded-full bg-white/[0.06] border border-white/15 text-slate-300 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs">
                      {activeProject.client} • {activeProject.year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                      <MetallicText effect="cinematic-glow" depth>
                        {activeProject.title}
                      </MetallicText>
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-[#70C900]">
                      Engineered Solution
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {activeProject.solution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#050C1B] border border-cyan-400/25 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalProject(activeProject)}
                      className="btn-primary-brand btn-sheen inline-flex items-center gap-2 min-h-[46px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#84CC16] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#020617] shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:shadow-[0_0_34px_rgba(34,211,238,0.55)] transition-all cursor-pointer"
                    >
                      <span className="text-shimmer-cta font-extrabold">Inspect Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[46px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-cyan-400/50 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all"
                      >
                        <span>Live Project</span>
                        <ExternalLink className="w-4 h-4 text-cyan-300" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive 3D Project Selector Cards Grid (All 6 Projects) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, idx) => {
            const isActive = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveId(project.id)}
                className="text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-3xl"
              >
                <TiltCard
                  glowColor={idx % 2 === 0 ? "cyan" : "violet"}
                  className={`h-full p-5 sm:p-6 transition-all ${
                    isActive
                      ? "ring-2 ring-cyan-400/80 shadow-[0_0_35px_rgba(34,211,238,0.22)]"
                      : "opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                      {project.category}
                    </span>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h4>

                  <p className="mt-2 text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#70C900]">
                      {project.impact[0]?.value} {project.impact[0]?.label}
                    </span>
                    <span className="text-xs font-semibold text-cyan-300">
                      {isActive ? "Viewing ●" : "Preview →"}
                    </span>
                  </div>
                </TiltCard>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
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
                onClick={() => setModalProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-400 text-white hover:text-[#020617] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pr-10">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  {modalProject.category} • {modalProject.client}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                  {modalProject.title}
                </h3>
              </div>

              <ProjectMockup project={modalProject} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-cyan-300">
                    The Challenge
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {modalProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-[#70C900]">
                    Our Solution
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {modalProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {modalProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-cyan-400/12 border border-cyan-400/25 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  {modalProject.liveUrl && (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-xs font-bold text-white hover:border-cyan-400"
                    >
                      <span>Live Link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] px-5 py-2.5 text-xs font-bold text-[#020617]"
                  >
                    <span>Build Similar</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
