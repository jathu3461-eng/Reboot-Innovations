"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function HomeIntroAndServices() {
  const featuredServices = SERVICES.filter((s) => s.featured);

  return (
    <section
      id="services-showcase"
      className="relative bg-[#F3F8FC] bg-circuit-grid-light py-18 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="max-w-xl">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5] mb-2">
              {"// What We Build"}
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight text-[#142E50]">
              Core Digital Solutions
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#142E50] px-5 py-3 text-sm font-bold text-white hover:bg-[#0799A5] transition-colors self-start md:self-auto"
          >
            <span>View All 10 Services</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Crisp Scannable 6-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {featuredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.04 }}
            >
              <TiltCard
                glowColor={service.accent === "lime" ? "lime" : "teal"}
                className="h-full p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm ${
                        service.accent === "lime"
                          ? "bg-[#142E50] text-[#70C900]"
                          : "bg-[#142E50] text-[#18C8D4]"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#0799A5]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#142E50]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {service.tagline}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#142E50]/8 flex items-center justify-between">
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-xs font-semibold text-slate-500 hover:text-[#142E50] transition-colors"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0799A5] hover:text-[#142E50] transition-colors"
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
  );
}
