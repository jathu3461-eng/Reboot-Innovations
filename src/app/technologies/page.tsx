"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  TECHNOLOGIES,
  TECH_CATEGORIES,
  type TechCategory,
} from "@/data/technologies";
import { TechConstellationWrapper } from "@/components/three/TechConstellationWrapper";
import { TechGlyph } from "@/components/ui/TechGlyph";
import { TiltCard } from "@/components/ui/TiltCard";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function TechnologiesPage() {
  const featured3D = TECHNOLOGIES.filter((t) => t.featured3D);
  const [active3DId, setActive3DId] = useState(featured3D[0].id);
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All");

  const activeTech =
    featured3D.find((t) => t.id === active3DId) || featured3D[0];
  const filteredTechs =
    activeCategory === "All"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === activeCategory);

  return (
    <div className="bg-[#030712] text-white min-h-screen">
      {/* 3D Interactive Tech Hero */}
      <section className="relative bg-cosmos bg-circuit-grid-dark pt-36 pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-1/4 w-[480px] h-[360px] rounded-full bg-violet-600/16 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5 mb-12">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              // Engineering Stack
            </span>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
              <span className="text-3d-depth">Future-Ready </span>
              <MetallicText effect="holographic" depth interactive>
                Technologies in 3D.
              </MetallicText>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We build on proven, high-performance languages and frameworks—Python, Java,
              JavaScript, React, Flutter, Next.js, and cloud infrastructure—engineered for
              speed and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative h-[350px] sm:h-[440px] rounded-3xl glass-panel-strong glow-border-animated overflow-hidden">
              <TechConstellationWrapper
                items={featured3D}
                activeId={active3DId}
                onSelect={setActive3DId}
              />
            </div>

            <div className="lg:col-span-5 rounded-3xl glass-panel-strong p-6 sm:p-8 space-y-5 border border-cyan-400/25">
              <div className="flex flex-wrap gap-2">
                {featured3D.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActive3DId(t.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      t.id === active3DId
                        ? "bg-gradient-to-r from-blue-600 to-cyan-400 text-[#020617] border-transparent"
                        : "bg-white/[0.04] text-slate-300 border-white/15 hover:border-cyan-400/50"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="w-14 h-14 rounded-2xl bg-[#050C1B] border border-cyan-400/40 flex items-center justify-center">
                  <TechGlyph id={activeTech.id} className="w-9 h-9" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                    {activeTech.name}
                  </div>
                  <div className="text-xs text-cyan-300 font-medium">
                    {activeTech.role}
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeTech.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                {activeTech.usedFor.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/12 border border-cyan-400/25 px-3 py-1 text-xs text-cyan-100"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Categorized Tech Matrix */}
      <section className="py-20 bg-[#040915] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
                // Full Stack Matrix
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-white">
                Explore Every Tool We Master
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    cat === activeCategory
                      ? "bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] text-[#020617] border-transparent"
                      : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechs.map((tech, idx) => (
              <TiltCard
                key={tech.id}
                glowColor={idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "blue" : "violet"}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#050C1B] border border-cyan-400/30 flex items-center justify-center">
                      <TechGlyph id={tech.id} className="w-7 h-7" />
                    </div>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-2.5 py-1 rounded-full">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                    {tech.name}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-300 mt-0.5">
                    {tech.role}
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {tech.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {tech.usedFor.map((use) => (
                    <span
                      key={use}
                      className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>

          <div className="mt-14 text-center">
            <MagneticButton href="/contact" variant="primary">
              <span>Discuss Your Tech Stack With Us</span>
              <ArrowRight className="w-4 h-4 text-[#020617]" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
