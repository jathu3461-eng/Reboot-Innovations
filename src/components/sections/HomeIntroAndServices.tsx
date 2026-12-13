"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Rocket, Shield } from "lucide-react";
import { SERVICES } from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const INTRO_PILLARS = [
  {
    icon: Rocket,
    title: "Built for Instant Impact",
    desc: "Every website and app is engineered to impress visitors in the first 3 seconds and convert smoothly on mobile.",
  },
  {
    icon: Cpu,
    title: "Connected Business Systems",
    desc: "Unite your POS, Android apps, E-commerce store, ERP, and Digital Marketing into one cohesive ecosystem.",
  },
  {
    icon: Shield,
    title: "Reliable Long-Term Partner",
    desc: "Clean architecture, transparent timelines, and dedicated technical support long after launch day.",
  },
];

export function HomeIntroAndServices() {
  const featuredServices = SERVICES.filter((s) => s.featured);

  return (
    <>
      {/* Section 3: Company Intro (Crisp White) */}
      <section className="relative bg-white py-20 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-3">
              // Who We Are
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#142E50] leading-[1.12]">
              Modern technology built to{" "}
              <span className="text-reboot-gradient-light">
                accelerate ambitious businesses.
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              At <strong>REBOOT INNOVATIONS</strong>, we combine futuristic 3D web design,
              reliable business software, Android mobile engineering, and performance digital
              marketing so your brand stays miles ahead of the competition.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INTRO_PILLARS.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-[#F3F8FC] border border-[#142E50]/8 p-6 hover:border-[#0799A5]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#142E50] text-[#70C900] flex items-center justify-center mb-4 shadow-md">
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#142E50]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Services (Ice Surface + 3D Tilt Cards) */}
      <section
        id="services-showcase"
        className="relative bg-[#F3F8FC] bg-circuit-grid-light py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-3">
                // 01. Core Capabilities
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#142E50]">
                End-to-End Digital Solutions
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                Interactive, scalable solutions across web, mobile, retail POS, automation, and digital growth.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#142E50] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0799A5] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Explore All 10 Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard
                  glowColor={service.accent === "lime" ? "lime" : "teal"}
                  className="h-full p-6 flex flex-col justify-between"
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
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-[#0799A5] bg-[#0799A5]/10 px-2.5 py-1 rounded-full">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2">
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
                      Learn More
                    </Link>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#142E50]/6 hover:bg-[#142E50] text-[#142E50] hover:text-white px-3.5 py-1.5 text-xs font-bold transition-colors"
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
