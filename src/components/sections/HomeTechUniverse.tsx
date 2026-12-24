"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { TECHNOLOGIES } from "@/data/technologies";
import { TechConstellationWrapper } from "@/components/three/TechConstellationWrapper";
import { TechGlyph } from "@/components/ui/TechGlyph";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HomeTechUniverse() {
  const featured3D = TECHNOLOGIES.filter((t) => t.featured3D);
  const [activeId, setActiveId] = useState(featured3D[0].id);
  const activeTech =
    TECHNOLOGIES.find((t) => t.id === activeId) || featured3D[0];

  return (
    <section
      id="technologies"
      className="relative min-h-dvh flex flex-col justify-center bg-[#030712] bg-circuit-grid-dark pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden text-white border-t border-white/5"
    >
      {/* Ambient Electric Blue & Violet Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-blue-600/16 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[420px] h-[420px] rounded-full bg-violet-600/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              <Cpu className="w-4 h-4 text-[#70C900]" />
              <span>// 03. Technology Showcase</span>
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
              <span className="text-3d-depth">Powered by </span>
              <MetallicText effect="holographic" depth interactive>
                Modern Engineering.
              </MetallicText>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Explore the orbiting 3D constellation and neural technology ecosystem
              behind our high-speed web platforms, Android apps, POS terminals, and ERP suites.
            </p>
          </div>
          <MagneticButton href="/technologies" variant="secondary">
            <span>Explore Full Tech Matrix</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
        </div>

        {/* 3D Orbital Constellation + Futuristic Telemetry Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Stage */}
          <div className="lg:col-span-7 relative h-[350px] sm:h-[440px] rounded-3xl glass-panel-strong glow-border-animated overflow-hidden">
            <TechConstellationWrapper
              items={featured3D}
              activeId={featured3D.some((t) => t.id === activeId) ? activeId : featured3D[0].id}
              onSelect={setActiveId}
            />
            <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#030712]/85 backdrop-blur-md border border-cyan-400/30 px-3.5 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-cyan-300">
              3D Live Orbit • Interactive Nodes
            </div>
          </div>

          {/* Live Tech Inspector HUD */}
          <div className="lg:col-span-5 space-y-5">
            {/* Orbit Selector Chips */}
            <div className="flex flex-wrap gap-2">
              {featured3D.map((tech) => {
                const isSelected = tech.id === activeTech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setActiveId(tech.id)}
                    className={`inline-flex items-center gap-2 min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 cursor-pointer border ${
                      isSelected
                        ? "bg-gradient-to-r from-blue-600 to-cyan-400 text-[#020617] border-transparent font-bold shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                        : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-cyan-400/50 hover:text-white"
                    }`}
                  >
                    <TechGlyph id={tech.id} className="w-4 h-4" />
                    <span>{tech.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Glass Telemetry Panel */}
            <motion.div
              key={activeTech.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="rounded-3xl glass-panel-strong p-6 sm:p-8 space-y-5 border border-cyan-400/25"
            >
              <div className="flex items-center gap-4">
                <div className="w-15 h-15 rounded-2xl bg-[#050C1B] border border-cyan-400/40 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                  <TechGlyph id={activeTech.id} className="w-9 h-9" />
                </div>
                <div>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] text-[#70C900]">
                    {activeTech.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                    {activeTech.name}
                  </h3>
                  <p className="text-xs text-cyan-300 font-medium">
                    {activeTech.role}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeTech.summary}
              </p>

              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Powers These REBOOT Solutions
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeTech.usedFor.map((use) => (
                    <span
                      key={use}
                      className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/12 border border-cyan-400/25 px-3 py-1 text-xs font-medium text-cyan-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900]" />
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Complete Verified Tech Ecosystem Grid (All 12 Technologies) */}
        <div className="mt-12 pt-10 border-t border-white/10">
          <div className="flex items-center justify-between mb-5">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.2em] text-slate-400">
              Complete Verified Engineering Stack — Click Any Node to Inspect
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {TECHNOLOGIES.map((tech) => {
              const selected = tech.id === activeTech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setActiveId(tech.id)}
                  className={`group flex items-center gap-3 rounded-2xl p-3.5 text-left transition-all duration-300 cursor-pointer border ${
                    selected
                      ? "bg-gradient-to-br from-blue-600/25 to-cyan-500/20 border-cyan-400/70 shadow-[0_0_24px_rgba(34,211,238,0.22)]"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-cyan-400/40"
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#050C1B] border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <TechGlyph id={tech.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-bold text-white truncate">
                      {tech.name}
                    </div>
                    <div className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] text-slate-400 truncate">
                      {tech.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
