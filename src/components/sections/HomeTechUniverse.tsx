"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { TECHNOLOGIES } from "@/data/technologies";
import { TechConstellationWrapper } from "@/components/three/TechConstellationWrapper";
import { TechGlyph } from "@/components/ui/TechGlyph";

export function HomeTechUniverse() {
  const featured3D = TECHNOLOGIES.filter((t) => t.featured3D);
  const [activeId, setActiveId] = useState(featured3D[0].id);
  const activeTech =
    featured3D.find((t) => t.id === activeId) || featured3D[0];

  return (
    <section className="relative bg-[#071222] bg-circuit-grid-dark py-20 sm:py-24 overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#0799A5]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-3">
              <Cpu className="w-4 h-4" />
              <span>// 02. Interactive 3D Tech Stack</span>
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Powered by{" "}
              <span className="text-reboot-gradient">Modern Engineering</span>
            </h2>
            <p className="mt-3 text-slate-300 text-base">
              Tap or click any floating 3D symbol—Python, Java, JavaScript, React, or Flutter—to inspect how we build fast, scalable systems.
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

        {/* 3D Constellation + Live Inspector HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Stage */}
          <div className="lg:col-span-7 relative h-[320px] sm:h-[400px] rounded-3xl glass-dark overflow-hidden">
            <TechConstellationWrapper
              items={featured3D}
              activeId={activeId}
              onSelect={setActiveId}
            />
            <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#071222]/85 border border-[#18C8D4]/30 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-[#18C8D4]">
              3D Live Orbit • Click Any Emblem
            </div>
          </div>

          {/* Live Tech Inspector Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Quick Selector Chips */}
            <div className="flex flex-wrap gap-2">
              {featured3D.map((tech) => {
                const isSelected = tech.id === activeId;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setActiveId(tech.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#70C900] text-[#071222] border-[#70C900] font-bold shadow-[0_0_20px_rgba(112,201,0,0.4)]"
                        : "bg-white/5 text-slate-300 border-white/15 hover:border-[#18C8D4]/50"
                    }`}
                  >
                    <TechGlyph id={tech.id} className="w-4 h-4" />
                    <span>{tech.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Inspector Panel */}
            <div className="rounded-3xl glass-dark p-6 sm:p-7 space-y-5 border border-[#18C8D4]/30">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#071222] border border-[#18C8D4]/40 flex items-center justify-center shrink-0">
                  <TechGlyph id={activeTech.id} className="w-9 h-9" />
                </div>
                <div>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-widest text-[#70C900]">
                    {activeTech.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                    {activeTech.name}
                  </h3>
                  <p className="text-xs text-[#18C8D4] font-medium">
                    {activeTech.role}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeTech.summary}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-slate-400">
                  Powers These REBOOT Solutions
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeTech.usedFor.map((use) => (
                    <span
                      key={use}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0799A5]/20 border border-[#18C8D4]/30 px-3 py-1 text-xs font-medium text-slate-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900]" />
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
