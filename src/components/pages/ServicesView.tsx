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
import { ENGAGEMENT_MODELS } from "@/data/company";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FaqSection } from "@/components/sections/FaqSection";
import { getWhatsAppUrl } from "@/lib/utils";

export function ServicesView() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      {/* Compact Dark Header */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-28 pb-12 sm:pt-32 sm:pb-14 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            {"// 10 Specialized Services"}
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl leading-[1.08]">
            Technology Solutions Built for{" "}
            <span className="text-reboot-gradient">Business Growth.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
            Filter by category to find the exact web, mobile, retail POS, ERP, or marketing
            solution you need.
          </p>

          {/* Category Filter Pills with Live Counts */}
          <div className="flex flex-wrap gap-2 pt-1">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              const count =
                cat === "All"
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#70C900] text-[#071222] border-[#70C900] font-bold shadow-[0_0_18px_rgba(112,201,0,0.35)]"
                      : "bg-white/8 text-slate-200 border-white/15 hover:border-[#18C8D4]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] ${
                      active
                        ? "bg-[#071222]/15 text-[#071222]"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Scannable Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {filtered.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="scroll-mt-28"
              >
                <TiltCard
                  glowColor={service.accent === "lime" ? "lime" : "teal"}
                  className="h-full p-5 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${
                          service.accent === "lime"
                            ? "bg-[#142E50] text-[#70C900]"
                            : "bg-[#142E50] text-[#18C8D4]"
                        }`}
                      >
                        <ServiceIcon name={service.iconName} className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold uppercase tracking-wider text-[#0799A5]">
                          {service.number} • {service.category}
                        </span>
                        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold text-[#142E50] leading-snug">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.tagline}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {service.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#4E8F00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#142E50]/10 flex items-center gap-2.5">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-full bg-[#142E50] hover:bg-[#0799A5] text-white px-5 py-2 text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Get a Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(
                        `Hi REBOOT INNOVATIONS, I would like a quotation for ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-full bg-[#70C900]/15 hover:bg-[#70C900]/25 text-[#142E50] px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#4E8F00]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Engagement Models */}
      <section className="py-14 sm:py-18 bg-[#071222] bg-circuit-grid-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-2">
              {"// How We Work"}
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-4xl font-bold tracking-tight">
              Clear Engagement Models
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className="rounded-3xl glass-dark p-6 border border-[#18C8D4]/20 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold tracking-widest ${
                      model.accent === "lime"
                        ? "bg-[#70C900]/15 text-[#70C900] border border-[#70C900]/35"
                        : "bg-[#0799A5]/20 text-[#18C8D4] border border-[#18C8D4]/35"
                    }`}
                  >
                    {model.badge}
                  </span>
                  <h3 className="mt-3.5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#18C8D4]">
                    {model.idealFor}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {model.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 pt-3 border-t border-white/10">
                    {model.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 hover:bg-[#70C900] text-white hover:text-[#071222] border border-white/15 hover:border-[#70C900] px-4 py-2.5 text-xs font-bold transition-all"
                >
                  <span>Discuss This Plan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
