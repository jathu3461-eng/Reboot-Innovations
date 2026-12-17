"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Globe, MonitorSmartphone, Smartphone, TrendingUp } from "lucide-react";
import { TechGlyph } from "@/components/ui/TechGlyph";

const CORE_STACK = [
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "javascript", label: "JavaScript" },
  { id: "react", label: "React" },
  { id: "flutter", label: "Flutter" },
];

const CAPABILITY_TILES = [
  {
    icon: Globe,
    title: "Web & E-Commerce",
    sub: "Next.js • High-SEO Speed",
    accent: "text-[#18C8D4]",
  },
  {
    icon: MonitorSmartphone,
    title: "POS & ERP Systems",
    sub: "Offline-Ready • Multi-Branch",
    accent: "text-[#70C900]",
  },
  {
    icon: Smartphone,
    title: "Android Mobile Apps",
    sub: "Flutter & Kotlin • 60 FPS",
    accent: "text-[#18C8D4]",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    sub: "SEO • Meta & Google Ads",
    accent: "text-[#70C900]",
  },
];

export function HeroShowcasePanel() {
  return (
    <div className="relative w-full rounded-[32px] glass-dark p-6 sm:p-8 border border-[#18C8D4]/22 overflow-hidden">
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#0799A5]/22 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#70C900]/12 blur-[90px]"
      />

      <div className="relative z-10 space-y-6">
        {/* Top Brand Identity Header */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-1 shadow-[0_0_32px_rgba(24,200,212,0.35)] ring-2 ring-[#70C900]/80 shrink-0">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/brand/reboot-logo.jpg"
                  alt="REBOOT INNOVATIONS Official Logo"
                  fill
                  sizes="80px"
                  className="object-cover scale-[1.03]"
                  priority
                />
              </div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#70C900]">
                Full-Stack Technology Partner
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
                REBOOT INNOVATIONS
              </div>
              <div className="text-xs text-slate-300 mt-0.5">
                Web • Mobile • POS • ERP • Growth
              </div>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#70C900]/12 border border-[#70C900]/35 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold text-[#70C900] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#70C900]" />
            READY TO BUILD
          </span>
        </div>

        {/* 4 Core Solution Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CAPABILITY_TILES.map((tile, idx) => (
            <motion.div
              key={tile.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + idx * 0.06 }}
              className="rounded-2xl bg-[#071222]/75 border border-white/10 hover:border-[#18C8D4]/40 p-4 transition-colors flex items-start gap-3.5"
            >
              <div className={`w-10 h-10 rounded-xl bg-[#0D203A] border border-white/10 flex items-center justify-center shrink-0 ${tile.accent}`}>
                <tile.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-white">
                  {tile.title}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{tile.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Engineering Stack Strip */}
        <div className="rounded-2xl bg-[#071222]/80 border border-[#18C8D4]/20 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#18C8D4]">
              Core Engineering Stack
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900]" />
              Production-Proven
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CORE_STACK.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D203A] border border-white/10 px-3 py-1.5"
              >
                <TechGlyph id={item.id} className="w-4 h-4 shrink-0" />
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
