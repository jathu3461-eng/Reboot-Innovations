"use client";

import Image from "next/image";
import { Globe, MonitorSmartphone, Smartphone, TrendingUp } from "lucide-react";

const CAPABILITY_TILES = [
  {
    icon: Globe,
    title: "Web & E-Commerce",
    sub: "Fast & SEO-Ready",
    accent: "text-[#18C8D4]",
  },
  {
    icon: MonitorSmartphone,
    title: "POS & ERP",
    sub: "Offline + Cloud Sync",
    accent: "text-[#70C900]",
  },
  {
    icon: Smartphone,
    title: "Android Apps",
    sub: "Play Store Ready",
    accent: "text-[#18C8D4]",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    sub: "SEO, Meta & Google",
    accent: "text-[#70C900]",
  },
];

export function HeroShowcasePanel() {
  return (
    <div className="relative w-full rounded-[28px] glass-dark p-5 sm:p-7 border border-[#18C8D4]/22 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#0799A5]/20 blur-[85px]"
      />

      <div className="relative z-10 space-y-5">
        {/* Clean Brand Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-white/10">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1 shadow-[0_0_28px_rgba(24,200,212,0.3)] ring-2 ring-[#70C900]/80 shrink-0">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/brand/reboot-logo.jpg"
                alt="REBOOT INNOVATIONS Official Logo"
                fill
                sizes="64px"
                className="object-cover scale-[1.03]"
                priority
              />
            </div>
          </div>
          <div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white tracking-tight">
              REBOOT INNOVATIONS
            </div>
            <div className="text-xs text-[#18C8D4] font-medium mt-0.5">
              Complete Digital Partner
            </div>
          </div>
        </div>

        {/* 4 Clean Capability Tiles */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {CAPABILITY_TILES.map((tile) => (
            <div
              key={tile.title}
              className="rounded-2xl bg-[#071222]/75 border border-white/10 p-3.5 sm:p-4 flex flex-col gap-2.5"
            >
              <div
                className={`w-9 h-9 rounded-xl bg-[#0D203A] border border-white/10 flex items-center justify-center ${tile.accent}`}
              >
                <tile.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-bold text-white">
                  {tile.title}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{tile.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
