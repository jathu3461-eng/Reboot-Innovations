"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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

function ProjectsContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Support deep-linking from homepage spotlight: /projects?project=<id>
  useEffect(() => {
    const projectId = searchParams.get("project");
    if (projectId) {
      const match = PROJECTS.find((p) => p.id === projectId);
      if (match) {
        setSelectedProject(match);
      }
    }
  }, [searchParams]);

  // Accessible modal: Escape close + body scroll lock
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      {/* Header */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-32 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            {"// Solution Blueprints & Work"}
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-[1.08]">
            Engineered for{" "}
            <span className="text-reboot-gradient">Real-World Impact.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore our ready-to-customize POS architectures, Android mobile app blueprints,
            e-commerce storefronts, ERP hubs, corporate websites, and digital marketing systems.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#70C900] text-[#071222] border-[#70C900] font-bold shadow-[0_0_20px_rgba(112,201,0,0.4)]"
                      : "bg-white/8 text-slate-200 border-white/15 hover:border-[#18C8D4]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] ${
                      active
                        ? "bg-[#071222]/15 text-[#071222]"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <TiltCard
                key={project.id}
                glowColor={project.visualTheme.accent === "#70C900" ? "lime" : "teal"}
                className="p-5 flex flex-col justify-between"
              >
                <div>
                  <ProjectMockup project={project} />

                  <div className="pt-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-[family-name:var(--font-jetbrains-mono)] font-bold uppercase text-[#0799A5]">
                        {project.category}
                      </span>
                      <span className="text-slate-500 font-semibold">
                        {project.year}
                      </span>
                    </div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#F3F8FC] border border-[#142E50]/10 px-2.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold text-[#142E50]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#142E50]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#142E50] hover:bg-[#0799A5] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>View Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0799A5] hover:text-[#142E50] transition-colors"
                    >
                      <span>Live Link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0799A5] hover:text-[#142E50] transition-colors"
                    >
                      <span>Request Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#071222]/80 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F3F8FC] hover:bg-[#142E50] text-[#142E50] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pr-10">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-[#0799A5]">
                  {selectedProject.category} • {selectedProject.industry}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#142E50]"
                >
                  {selectedProject.title}
                </h2>
              </div>

              <ProjectMockup project={selectedProject} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F3F8FC] p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-[#0799A5]">
                    Business Challenge Solved
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F3F8FC] p-4 space-y-1.5">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase text-[#4E8F00]">
                    Our Engineering Approach
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#142E50]/8 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold text-[#142E50]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-5 py-2.5 text-xs font-bold text-[#071222]"
                >
                  <span>Build This For Your Business</span>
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

export function ProjectsView() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#071222] flex items-center justify-center text-white">
          Loading solutions...
        </div>
      }
    >
      <ProjectsContent />
    </Suspense>
  );
}
