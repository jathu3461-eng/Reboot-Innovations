"use client";

import Link from "next/link";
import { ArrowRight, Headphones, Smartphone, Zap } from "lucide-react";

const WHY_ITEMS = [
  {
    icon: Smartphone,
    title: "Mobile-First & Fast",
    desc: "Built for instant loading and smooth touch navigation across Android, iOS, and desktop.",
  },
  {
    icon: Zap,
    title: "All-in-One Partner",
    desc: "Websites, POS, Android apps, ERP, and digital marketing unified under one reliable team.",
  },
  {
    icon: Headphones,
    title: "Direct Ongoing Care",
    desc: "Fast WhatsApp communication, transparent milestones, and dedicated post-launch support.",
  },
];

export function HomeWhyAndCTA() {
  return (
    <section className="relative bg-[#0B1C33] bg-circuit-grid-dark py-16 sm:py-20 overflow-hidden text-white border-t border-[#18C8D4]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900] mb-2">
              {"// Why REBOOT INNOVATIONS"}
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-4xl font-bold tracking-tight">
              Simple Process.{" "}
              <span className="text-reboot-gradient">Dependable Delivery.</span>
            </h2>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-[#70C900] transition-colors self-start md:self-auto"
          >
            <span>More About Us</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl glass-dark p-6 border border-[#18C8D4]/20 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#071222] border border-[#18C8D4]/35 flex items-center justify-center text-[#70C900] shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base sm:text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
