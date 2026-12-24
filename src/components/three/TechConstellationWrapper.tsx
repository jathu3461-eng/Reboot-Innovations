"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { TechGlyph } from "@/components/ui/TechGlyph";
import type { TechItem } from "@/data/technologies";

const TechConstellationScene = dynamic(() => import("./TechConstellationScene"), {
  ssr: false,
  loading: () => null,
});

const NODE_POSITIONS = [
  "top-12 left-4 sm:top-14 sm:left-8",
  "top-12 right-4 sm:top-14 sm:right-8",
  "bottom-14 left-4 sm:bottom-16 sm:left-8",
  "bottom-14 right-4 sm:bottom-16 sm:right-8",
  "bottom-4 left-1/2 -translate-x-1/2",
];

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function TechConstellationWrapper({
  items,
  activeId,
  onSelect,
}: {
  items: TechItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mqWidth = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMobile(mqWidth.matches);
    setReducedMotion(mqMotion.matches);
  }, []);

  return (
    <div className="keep-dark relative w-full h-full bg-[#061224]">
      {mounted && !reducedMotion && (
        <div className="absolute inset-0 z-0">
          <ErrorBoundary>
            <TechConstellationScene
              items={items}
              activeId={activeId}
              onSelect={onSelect}
              isMobile={isMobile}
            />
          </ErrorBoundary>
        </div>
      )}

      {/* Interactive Floating Glass Tech Emblems */}
      {items.map((item, idx) => {
        const active = item.id === activeId;
        const pos = NODE_POSITIONS[idx % NODE_POSITIONS.length];
        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            animate={reducedMotion ? undefined : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
            transition={{
              duration: 4.4 + idx * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.07 }}
            className={`absolute z-10 ${pos} flex items-center gap-2 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-xl transition-all cursor-pointer border ${
              active
                ? "bg-gradient-to-r from-[#0F2447]/95 to-[#0A1832]/95 border-cyan-400 scale-105 shadow-[0_0_30px_rgba(34,211,238,0.45)]"
                : "bg-[#050C1B]/80 border-white/15 hover:border-cyan-400/60"
            }`}
          >
            <TechGlyph id={item.id} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] sm:text-xs font-semibold text-white">
              {item.name}
            </span>
            {active && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#70C900] shadow-[0_0_8px_#70C900]" />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
