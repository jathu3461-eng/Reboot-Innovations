"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { Hero3DWrapper } from "@/components/three/Hero3DWrapper";

const HERO_STATS = [
  { value: "10+", label: "Core Tech Solutions" },
  { value: "100%", label: "Mobile-First 3D Craft" },
  { value: "24/7", label: "Dedicated Support" },
];

export function HomeHero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-deep-space bg-circuit-grid-dark pt-24 pb-12 sm:pt-28 sm:pb-16">
      {/* Ambient Brand Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#0799A5]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[380px] h-[380px] rounded-full bg-[#70C900]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0D203A]/90 border border-[#18C8D4]/35 px-4 py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] text-[#18C8D4]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#70C900]" />
              <span>Next-Gen Digital Engineering</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.06] text-white"
            >
              We Reboot Ideas Into{" "}
              <span className="text-reboot-gradient">
                Intelligent Digital Reality.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              <strong className="text-white">REBOOT INNOVATIONS</strong> engineers futuristic
              websites, high-ROI digital marketing, smart POS systems, Android mobile apps,
              ERP, and custom software built to scale your business.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-7 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_0_32px_rgba(112,201,0,0.34)] hover:shadow-[0_0_44px_rgba(112,201,0,0.55)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-white/8 backdrop-blur-md border border-white/20 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/14 hover:border-[#18C8D4]/60 transition-all"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 text-[#70C900]" />
              </Link>
            </motion.div>

            {/* Trust Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-6 mt-4 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg mx-auto lg:mx-0"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-[family-name:var(--font-jetbrains-mono)] text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 3D Spatial Canvas Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-6 relative h-[320px] sm:h-[420px] lg:h-[540px] w-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#0799A5]/22 via-[#142E50]/10 to-transparent blur-2xl"
            />
            <Hero3DWrapper />
            <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#071222]/80 border border-[#18C8D4]/25 px-3.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-widest text-slate-300 uppercase whitespace-nowrap">
              Interactive 3D Core • Move Cursor to Orbit
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#services-showcase"
        aria-label="Scroll to featured services"
        className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.25em] text-slate-400 hover:text-[#70C900] transition-colors uppercase"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
