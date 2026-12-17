"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, ShieldCheck } from "lucide-react";
import { HeroShowcasePanel } from "@/components/ui/HeroShowcasePanel";

const HERO_STATS = [
  { value: "10", label: "Core Tech Solutions", detail: "Web • Mobile • POS • ERP" },
  { value: "100%", label: "Full Code Ownership", detail: "Zero vendor lock-in" },
  { value: "<24h", label: "Proposal Turnaround", detail: "Direct engineer access" },
];

export function HomeHero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-deep-space bg-circuit-grid-dark pt-26 pb-14 sm:pt-30 sm:pb-18">
      {/* Ambient Brand Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-[#0799A5]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-0 w-[420px] h-[420px] rounded-full bg-[#70C900]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0D203A]/90 border border-[#18C8D4]/30 px-4 py-1.5 text-[11px] sm:text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#18C8D4] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#70C900] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#70C900]" />
              </span>
              <span>Next-Gen Digital Engineering Studio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-[family-name:var(--font-space-grotesk)] text-[38px] sm:text-5xl lg:text-[58px] xl:text-[62px] font-bold tracking-[-0.035em] leading-[1.06] text-white"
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
              className="text-base sm:text-lg text-slate-300/95 max-w-xl mx-auto lg:mx-0 leading-[1.7]"
            >
              <strong className="text-white font-semibold">REBOOT INNOVATIONS</strong> engineers
              conversion-focused websites, smart POS systems, native-grade Android apps, ERP
              platforms, and data-driven digital marketing built to scale modern businesses.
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
                className="btn-sheen group inline-flex items-center justify-center gap-2 min-h-[54px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-8 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_10px_34px_rgba(112,201,0,0.34)] hover:shadow-[0_14px_44px_rgba(112,201,0,0.52)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] rounded-full bg-white/[0.07] backdrop-blur-md border border-white/18 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/[0.13] hover:border-[#18C8D4]/60 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 text-[#70C900]" />
              </Link>
            </motion.div>

            {/* Architectural Trust Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-5 max-w-xl mx-auto lg:mx-0"
            >
              <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl bg-[#0D203A]/55 backdrop-blur-md border border-white/10 p-3.5 sm:p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="px-2 sm:px-3.5 text-center lg:text-left">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs font-semibold text-[#18C8D4] mt-0.5 leading-tight">
                      {stat.label}
                    </div>
                    <div className="hidden sm:block text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400 mt-0.5">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#70C900] shrink-0" />
                <span>Free discovery consultation &amp; transparent milestone quotation</span>
              </div>
            </motion.div>
          </div>

          {/* Right Executive Brand & Capability Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-6 w-full"
          >
            <HeroShowcasePanel />
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#services-showcase"
        aria-label="Scroll to featured services"
        className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 left-1/2 -translate-x-1/2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.25em] text-slate-400 hover:text-[#70C900] transition-colors uppercase"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
