"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroShowcasePanel } from "@/components/ui/HeroShowcasePanel";

const HERO_STATS = [
  { value: "10", label: "Core Services" },
  { value: "100%", label: "Code Ownership" },
  { value: "<24h", label: "Quote Reply" },
];

export function HomeHero() {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-deep-space bg-circuit-grid-dark pt-28 pb-14 sm:pt-34 sm:pb-20">
      {/* Ambient Brand Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full bg-[#0799A5]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[#70C900]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0D203A]/90 border border-[#18C8D4]/30 px-4 py-1.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-[#18C8D4]"
            >
              <span className="w-2 h-2 rounded-full bg-[#70C900]" />
              <span>Digital Solutions Studio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-white"
            >
              We Reboot Ideas Into{" "}
              <span className="text-reboot-gradient">
                Intelligent Digital Reality.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Websites, POS systems, Android apps, ERP, and digital marketing—built to help
              modern businesses sell faster and scale cleanly.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <Link
                href="/contact"
                className="btn-sheen group inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-8 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_10px_30px_rgba(112,201,0,0.3)] hover:shadow-[0_14px_40px_rgba(112,201,0,0.48)] transition-all duration-300"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-white/[0.07] border border-white/18 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/[0.13] hover:border-[#18C8D4]/60 transition-all"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 text-[#70C900]" />
              </Link>
            </motion.div>

            {/* Minimal Inline Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 border-t border-white/10 max-w-md mx-auto lg:mx-0"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-400">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Compact Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5 w-full"
          >
            <HeroShowcasePanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
