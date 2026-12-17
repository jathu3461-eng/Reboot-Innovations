"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Rocket,
  Shield,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const INTRO_PILLARS = [
  {
    num: "01",
    icon: Rocket,
    title: "Built for Instant Authority",
    desc: "Every website and app is engineered to impress decision-makers in the first 3 seconds and convert effortlessly on mobile.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "Connected Business Systems",
    desc: "Unite your POS, Android apps, E-commerce store, ERP, and Digital Marketing into one synchronized operational ecosystem.",
  },
  {
    num: "03",
    icon: Shield,
    title: "Reliable Long-Term Partner",
    desc: "Clean TypeScript, Python, Java, and Flutter codebases, transparent milestone timelines, and dedicated post-launch support.",
  },
];

const GUARANTEES = [
  "100% Code Ownership",
  "Weekly Live Demos",
  "Direct Engineer Access",
];

export function HomeIntroAndServices() {
  const featuredServices = SERVICES.filter((s) => s.featured);

  return (
    <>
      {/* Section 3: Company Intro — Asymmetric Executive Split (Crisp White) */}
      <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Manifesto */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5]">
                {"// Who We Are"}
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] text-[#142E50] leading-[1.1]">
                Modern technology built to{" "}
                <span className="text-reboot-gradient-light">
                  accelerate ambitious businesses.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-[1.75]">
                At <strong className="text-[#142E50]">REBOOT INNOVATIONS</strong>, we combine
                modern web engineering, dependable business software, Android mobile
                apps, and performance digital marketing so your brand stays miles ahead.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {GUARANTEES.map((g) => (
                  <span
                    key={g}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F8FC] border border-[#142E50]/10 px-3.5 py-1.5 text-xs font-semibold text-[#142E50]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4E8F00]" />
                    <span>{g}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#142E50] hover:text-[#0799A5] transition-colors"
                >
                  <span>Read Our Engineering Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Architectural Pillar Stack */}
            <div className="lg:col-span-7 space-y-4">
              {INTRO_PILLARS.map((p, idx) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-3xl bg-[#F3F8FC] border border-[#142E50]/10 p-6 sm:p-7 hover:bg-white hover:border-[#0799A5]/45 hover:shadow-[0_18px_45px_rgba(20,46,80,0.08)] transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#142E50] text-[#70C900] flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform">
                      <p.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                          {p.title}
                        </h3>
                        <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#0799A5]/80">
                          {p.num}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Featured Services (Ice Surface + Hover Elevation Cards + Mobile Snap Carousel) */}
      <section
        id="services-showcase"
        className="relative bg-[#F3F8FC] bg-circuit-grid-light py-20 sm:py-28 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-3">
                {"// 01. Core Capabilities"}
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#142E50]">
                End-to-End Digital Solutions
              </h2>
              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                Interactive, scalable solutions across web, mobile, retail POS, automation, and digital growth.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#142E50] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0799A5] transition-colors shrink-0 self-start md:self-auto shadow-md"
            >
              <span>Explore All 10 Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="flex md:hidden items-center justify-between text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-500 mb-3">
            <span>Swipe to explore flagship services</span>
            <span className="text-[#0799A5] font-bold">→</span>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {featuredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="w-[84vw] sm:w-[70vw] md:w-auto shrink-0 snap-center"
              >
                <TiltCard
                  glowColor={service.accent === "lime" ? "lime" : "teal"}
                  className="h-full p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${
                          service.accent === "lime"
                            ? "bg-[#142E50] text-[#70C900]"
                            : "bg-[#142E50] text-[#18C8D4]"
                        }`}
                      >
                        <ServiceIcon name={service.iconName} className="w-6 h-6" />
                      </div>
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#0799A5] bg-[#0799A5]/10 px-3 py-1 rounded-full">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#4E8F00] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#142E50]/10 flex items-center justify-between">
                    <Link
                      href={`/services#${service.slug}`}
                      className="text-xs font-bold text-[#142E50] hover:text-[#0799A5] transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#142E50]/8 hover:bg-[#142E50] text-[#142E50] hover:text-white px-3.5 py-1.5 text-xs font-bold transition-colors"
                    >
                      <span>Get Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
