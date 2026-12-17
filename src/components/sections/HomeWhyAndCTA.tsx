"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  MessageCircle,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { getWhatsAppUrl } from "@/lib/utils";

const WHY_ITEMS = [
  {
    num: "01",
    icon: Sparkles,
    metric: "Modern UI/UX",
    title: "Unforgettable First Impression",
    desc: "Clean editorial layouts, crisp typography, and tactile interactions that instantly elevate your brand credibility.",
  },
  {
    num: "02",
    icon: Smartphone,
    metric: "100% Mobile",
    title: "Engineered for Android & iOS",
    desc: "Touch-friendly ergonomics, zero horizontal scroll, and ultra-fast page loads for flagship mobile browsing.",
  },
  {
    num: "03",
    icon: Zap,
    metric: "All-in-One",
    title: "Complete Tech Ecosystem",
    desc: "From Websites and Digital Marketing to POS Systems, Android Apps, and ERP—one trusted engineering team.",
  },
  {
    num: "04",
    icon: Headphones,
    metric: "Dedicated Care",
    title: "Direct Ongoing Support",
    desc: "Direct WhatsApp access, proactive monitoring, security updates, and dependable post-launch support.",
  },
];

const CTA_CHECKS = [
  "Free 30-min discovery call",
  "Transparent milestone quotation",
  "Proposal delivered within 24h",
];

export function HomeWhyAndCTA() {
  return (
    <>
      {/* Why Choose Us (Deep Navy Glass) */}
      <section className="relative bg-[#071222] bg-circuit-grid-dark py-20 sm:py-28 overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/4 w-[440px] h-[440px] rounded-full bg-[#70C900]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-3">
              {"// 03. Why Choose REBOOT INNOVATIONS"}
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em]">
              Precision Engineering.{" "}
              <span className="text-reboot-gradient">Measurable Growth.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  dark
                  glowColor={idx % 2 === 0 ? "teal" : "lime"}
                  className="h-full p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#071222] border border-[#18C8D4]/40 flex items-center justify-center text-[#70C900] shadow-inner">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#18C8D4] bg-[#0799A5]/15 border border-[#18C8D4]/25 px-2.5 py-1 rounded-full">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/8 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-slate-500">
                    PILLAR {item.num}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer Executive Conversion CTA */}
      <section className="relative bg-gradient-to-b from-[#F3F8FC] to-white py-20 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[32px] bg-[#0B1C33] border border-[#18C8D4]/25 p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_28px_80px_rgba(7,18,34,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-circuit-grid-dark opacity-70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#70C900]/22 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#0799A5]/28 blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-widest text-[#70C900]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Free Consultation &amp; Quotation</span>
                </span>

                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.1] tracking-[-0.025em]">
                  Ready to Reboot Your{" "}
                  <span className="text-reboot-gradient">Digital Future?</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Whether you need a high-converting corporate website, a fast POS system, an Android mobile
                  app, ERP, or a digital marketing growth engine—our engineers are ready to build it.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1">
                  {CTA_CHECKS.map((check) => (
                    <span
                      key={check}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#70C900] shrink-0" />
                      <span>{check}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3.5 rounded-3xl bg-[#071222]/75 backdrop-blur-xl border border-white/12 p-6 shadow-xl">
                <Link
                  href="/contact"
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 min-h-[54px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-7 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_0_32px_rgba(112,201,0,0.35)] hover:scale-[1.02] transition-all"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[54px] rounded-full bg-white/10 border border-white/20 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/15 hover:border-[#70C900]/50 transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-[#70C900]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="text-center text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400 pt-1">
                  No obligation • Direct reply from our founders
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
