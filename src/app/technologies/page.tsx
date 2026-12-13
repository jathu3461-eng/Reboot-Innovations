"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  TECHNOLOGIES,
  TECH_CATEGORIES,
  type TechCategory,
} from "@/data/technologies";
import { TechConstellationWrapper } from "@/components/three/TechConstellationWrapper";
import { TechGlyph } from "@/components/ui/TechGlyph";
import { TiltCard } from "@/components/ui/TiltCard";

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
    <div className="bg-[#071222] text-white min-h-screen">
      {/* 3D Interactive Tech Hero */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-32 pb-16 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-10">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
              // Engineering Stack
            </span>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Future-Ready{" "}
              <span className="text-reboot-gradient">Technologies in 3D.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We build on proven, high-performance languages and frameworks—Python, Java,
              JavaScript, React, Flutter, Next.js, and cloud infrastructure—engineered for speed
              and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative h-[340px] sm:h-[420px] rounded-3xl glass-dark overflow-hidden">
              <TechConstellationWrapper
                items={featured3D}
                activeId={active3DId}
                onSelect={setActive3DId}
              />
            </div>

            <div className="lg:col-span-5 rounded-3xl glass-dark p-6 sm:p-8 space-y-5 border border-[#18C8D4]/30">
              <div className="flex flex-wrap gap-2">
                {featured3D.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActive3DId(t.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      t.id === active3DId
                        ? "bg-[#70C900] text-[#071222] border-[#70C900]"
                        : "bg-white/5 text-slate-300 border-white/15 hover:border-[#18C8D4]"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="w-14 h-14 rounded-2xl bg-[#071222] border border-[#18C8D4]/40 flex items-center justify-center">
                  <TechGlyph id={activeTech.id} className="w-9 h-9" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                    {activeTech.name}
                  </div>
                  <div className="text-xs text-[#18C8D4] font-medium">
                    {activeTech.role}
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeTech.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                {activeTech.usedFor.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0799A5]/20 border border-[#18C8D4]/30 px-3 py-1 text-xs text-slate-100"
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
      <section className="py-16 sm:py-20 bg-[#F3F8FC] text-[#142E50]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5]">
                // Full Stack Matrix
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold">
                Explore Every Tool We Master
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    cat === activeCategory
                      ? "bg-[#142E50] text-white border-[#142E50]"
                      : "bg-white text-[#142E50] border-[#142E50]/15 hover:border-[#0799A5]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechs.map((tech) => (
              <TiltCard
                key={tech.id}
                glowColor={tech.accentHex === "#70C900" ? "lime" : "teal"}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#071222] flex items-center justify-center">
                      <TechGlyph id={tech.id} className="w-7 h-7" />
                    </div>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-wider text-[#0799A5] bg-[#0799A5]/10 px-2.5 py-1 rounded-full">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                    {tech.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0799A5] mt-0.5">
                    {tech.role}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {tech.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#142E50]/10 flex flex-wrap gap-1.5">
                  {tech.usedFor.map((use) => (
                    <span
                      key={use}
                      className="rounded-full bg-[#F3F8FC] px-2.5 py-1 text-[11px] font-semibold text-[#142E50]"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#142E50] hover:bg-[#0799A5] text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>Discuss Your Tech Stack With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
