"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { TECHNOLOGIES } from "@/data/technologies";
import { TechGlyph } from "@/components/ui/TechGlyph";

export function HomeTechUniverse() {
  const coreStack = TECHNOLOGIES.filter((t) => t.featuredCore);
  const [activeId, setActiveId] = useState(coreStack[0].id);
  const activeTech =
    coreStack.find((t) => t.id === activeId) || coreStack[0];

  return (
    <section className="relative bg-[#071222] bg-circuit-grid-dark py-20 sm:py-28 overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#0799A5]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-3">
              <Cpu className="w-4 h-4" />
              <span>{"// 02. Core Engineering Stack"}</span>
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em]">
              Powered by{" "}
              <span className="text-reboot-gradient">Modern Engineering</span>
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Select any core technology—Python, Java, JavaScript, React, or Flutter—to see how we build fast, maintainable systems.
            </p>
          </div>
          <Link
            href="/technologies"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-[#70C900] hover:bg-white/15 transition-all self-start md:self-auto"
          >
            <span>Full Tech Stack</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#70C900]" />
          </Link>
        </div>

        {/* Clean 2-Column Interactive Stack Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Selectable Core Technologies */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {coreStack.map((tech) => {
              const isSelected = tech.id === activeId;
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setActiveId(tech.id)}
                  className={`w-full text-left rounded-2xl p-4 flex items-center justify-between gap-4 transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#0D203A] border-[#70C900]/75 shadow-[0_12px_32px_rgba(112,201,0,0.16)]"
                      : "bg-[#0B1B33]/65 border-white/10 hover:border-[#18C8D4]/45 hover:bg-[#0D203A]/80"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl bg-[#071222] border flex items-center justify-center shrink-0 ${
                        isSelected ? "border-[#70C900]/60" : "border-white/10"
                      }`}
                    >
                      <TechGlyph id={tech.id} className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
                        {tech.name}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {tech.role}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                      isSelected ? "bg-[#70C900] shadow-[0_0_10px_#70C900]" : "bg-white/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Animated Tech Inspector Panel */}
          <div className="lg:col-span-7 rounded-3xl glass-dark p-6 sm:p-8 border border-[#18C8D4]/30 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#071222] border border-[#18C8D4]/40 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(24,200,212,0.18)]">
                    <TechGlyph id={activeTech.id} className="w-10 h-10" />
                  </div>
                  <div>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-widest text-[#70C900]">
                      {activeTech.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                      {activeTech.name}
                    </h3>
                    <p className="text-sm text-[#18C8D4] font-medium">
                      {activeTech.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeTech.summary}
                </p>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-slate-400">
                    Powers These REBOOT Solutions
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {activeTech.usedFor.map((use) => (
                      <span
                        key={use}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0799A5]/20 border border-[#18C8D4]/30 px-3.5 py-1.5 text-xs font-medium text-slate-100"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900]" />
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-slate-400">
                Planning a project built with {activeTech.name}?
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-5 py-2.5 text-xs font-bold text-[#071222]"
              >
                <span>Discuss Architecture</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
