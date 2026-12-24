"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { MetallicText } from "@/components/ui/MetallicText";
import { getWhatsAppUrl } from "@/lib/utils";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#030712] text-white min-h-screen">
      {/* Dark Header */}
      <section className="relative bg-cosmos bg-circuit-grid-dark pt-36 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[320px] rounded-full bg-blue-600/18 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            // 10 Specialized Services
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] max-w-4xl leading-[1.06]">
            <span className="text-3d-depth">Complete Technology Solutions for </span>
            <MetallicText effect="cinematic-glow" depth interactive>
              Modern Growth.
            </MetallicText>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            From interactive 3D websites and digital marketing to touchscreen POS systems,
            Android apps, ERP, and IT support—explore all 10 REBOOT INNOVATIONS capabilities.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] text-[#020617] border-transparent font-bold shadow-[0_0_24px_rgba(34,211,238,0.4)]"
                      : "bg-white/[0.04] text-slate-300 border-white/15 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3D Services Grid */}
      <section className="py-16 sm:py-24 bg-[#040915] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="scroll-mt-28"
              >
                <TiltCard
                  glowColor={idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "blue" : "violet"}
                  className="h-full p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F2447] to-[#061124] border border-cyan-400/35 text-cyan-300 flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
                          <ServiceIcon name={service.iconName} className="w-7 h-7" />
                        </div>
                        <div>
                          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                            {service.number} • {service.category}
                          </span>
                          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-white mt-0.5">
                            {service.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-cyan-300 mb-2">
                      {service.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Key Features &amp; Benefits
                      </div>
                      <ul className="grid grid-cols-1 gap-2">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#70C900] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {service.idealFor.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.05] border border-white/12 px-3 py-1 text-xs font-medium text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="btn-sheen flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#70C900] text-[#020617] px-5 py-2.5 text-xs sm:text-sm font-bold shadow-[0_0_22px_rgba(34,211,238,0.28)] transition-all"
                    >
                      <span>Get a Quotation</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(
                        `Hi REBOOT INNOVATIONS, I would like a quotation for ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#70C900]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
