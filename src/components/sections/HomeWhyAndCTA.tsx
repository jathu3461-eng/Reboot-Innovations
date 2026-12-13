"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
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
    icon: Sparkles,
    metric: "3D + Modern UI",
    title: "Unforgettable First Impression",
    desc: "2026-ready interactive 3D visuals and sleek glassmorphism that instantly elevate your brand credibility.",
  },
  {
    icon: Smartphone,
    metric: "100% Mobile",
    title: "Engineered for Android & iOS",
    desc: "Touch-friendly, zero horizontal scroll, and adaptive GPU performance so mobile users enjoy a flagship experience.",
  },
  {
    icon: Zap,
    metric: "All-in-One",
    title: "Complete Tech Ecosystem",
    desc: "From Websites and Digital Marketing to POS Systems, Android Apps, and ERP—one trusted team handles everything.",
  },
  {
    icon: Headphones,
    metric: "24/7 Care",
    title: "Dedicated Ongoing Support",
    desc: "Direct WhatsApp communication, proactive updates, and dependable technical support whenever your business needs us.",
  },
];

export function HomeWhyAndCTA() {
  return (
    <>
      {/* Why Choose Us (Deep Navy Glass) */}
      <section className="relative bg-[#071222] bg-circuit-grid-dark py-20 sm:py-24 overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/4 w-[420px] h-[420px] rounded-full bg-[#70C900]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-3">
              // 04. Why Choose REBOOT INNOVATIONS
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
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
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  dark
                  glowColor={idx % 2 === 0 ? "teal" : "lime"}
                  className="h-full p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#071222] border border-[#18C8D4]/40 flex items-center justify-center text-[#70C900]">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#18C8D4]">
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
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer Conversion CTA */}
      <section className="relative bg-gradient-to-b from-[#F3F8FC] to-white py-20 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[32px] bg-[#142E50] p-8 sm:p-12 text-center overflow-hidden shadow-[0_24px_70px_rgba(20,46,80,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#70C900]/25 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#0799A5]/30 blur-[90px]"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-widest text-[#70C900]">
                <Clock className="w-3.5 h-3.5" />
                <span>Free Consultation &amp; Quotation</span>
              </span>

              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Ready to Reboot Your{" "}
                <span className="text-reboot-gradient">Digital Future?</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you need a futuristic 3D website, a fast POS system, an Android mobile app, ERP, or a digital marketing growth engine—our team is ready to build it.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-8 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_0_30px_rgba(112,201,0,0.35)] hover:scale-[1.02] transition-all"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-white/10 border border-white/20 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/15 transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-[#70C900]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
