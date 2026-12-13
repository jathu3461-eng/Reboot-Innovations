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
import { getWhatsAppUrl } from "@/lib/utils";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      {/* Dark Header */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-32 pb-16 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            // 10 Specialized Services
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-[1.08]">
            Complete Technology Solutions for{" "}
            <span className="text-reboot-gradient">Modern Growth.</span>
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
                  className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#70C900] text-[#071222] border-[#70C900] font-bold shadow-[0_0_20px_rgba(112,201,0,0.4)]"
                      : "bg-white/8 text-slate-200 border-white/15 hover:border-[#18C8D4]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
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
                  glowColor={service.accent === "lime" ? "lime" : "teal"}
                  className="h-full p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${
                            service.accent === "lime"
                              ? "bg-[#142E50] text-[#70C900]"
                              : "bg-[#142E50] text-[#18C8D4]"
                          }`}
                        >
                          <ServiceIcon name={service.iconName} className="w-7 h-7" />
                        </div>
                        <div>
                          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold uppercase tracking-wider text-[#0799A5]">
                            {service.number} • {service.category}
                          </span>
                          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold text-[#142E50] mt-0.5">
                            {service.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-[#0799A5] mb-2">
                      {service.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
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
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#4E8F00] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {service.idealFor.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F3F8FC] border border-[#142E50]/10 px-3 py-1 text-xs font-medium text-[#142E50]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#142E50]/10 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#142E50] hover:bg-[#0799A5] text-white px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors"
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
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#70C900]/15 hover:bg-[#70C900]/25 text-[#142E50] px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors"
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
    </div>
  );
}
