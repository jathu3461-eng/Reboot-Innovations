"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { TechGlyph } from "@/components/ui/TechGlyph";

const HeroRebootScene = dynamic(() => import("./HeroRebootScene"), {
  ssr: false,
  loading: () => null,
});

const FLOATING_EMBLEMS = [
  {
    id: "python",
    label: "Python",
    position: "top-4 left-2 sm:top-8 sm:left-6",
    yAnim: [0, -10, 0],
    duration: 4.8,
  },
  {
    id: "java",
    label: "Java",
    position: "top-6 right-2 sm:top-10 sm:right-6",
    yAnim: [0, 9, 0],
    duration: 5.4,
  },
  {
    id: "javascript",
    label: "JavaScript",
    position: "bottom-12 left-2 sm:bottom-14 sm:left-6",
    yAnim: [0, 8, 0],
    duration: 5.0,
  },
  {
    id: "react",
    label: "React",
    position: "bottom-10 right-2 sm:bottom-12 sm:right-6",
    yAnim: [0, -9, 0],
    duration: 4.5,
  },
  {
    id: "flutter",
    label: "Flutter",
    position: "top-1/2 -translate-y-1/2 right-1 sm:right-3",
    yAnim: [-6, 6, -6],
    duration: 5.8,
  },
];

class WebGLErrorBoundary extends Component<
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

export function Hero3DWrapper() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mqWidth = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    setIsMobile(mqWidth.matches);
    setReducedMotion(mqMotion.matches);

    const onWidth = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqWidth.addEventListener("change", onWidth);
    mqMotion.addEventListener("change", onMotion);

    return () => {
      mqWidth.removeEventListener("change", onWidth);
      mqMotion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Real-time WebGL 3D Rings, Satellites & Particles */}
      {mounted && !reducedMotion && (
        <div className="absolute inset-0 z-0">
          <WebGLErrorBoundary>
            <HeroRebootScene isMobile={isMobile} />
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Fallback subtle rings when reduced-motion is enabled */}
      {(!mounted || reducedMotion) && (
        <>
          <div className="absolute w-52 h-52 sm:w-72 sm:h-72 rounded-full border border-[#18C8D4]/30" />
          <div className="absolute w-36 h-36 sm:w-52 sm:h-52 rounded-full border border-dashed border-[#70C900]/45" />
        </>
      )}

      {/* Crystal-Clear Official REBOOT INNOVATIONS Core Medallion */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white p-1.5 shadow-[0_0_55px_rgba(24,200,212,0.55)] ring-2 ring-[#70C900]/85 select-none"
      >
        <div className="relative w-full h-full rounded-full overflow-hidden">
          <Image
            src="/brand/reboot-logo.jpg"
            alt="REBOOT INNOVATIONS Official Logo"
            fill
            sizes="160px"
            className="object-cover scale-[1.03]"
            priority
          />
        </div>
      </motion.div>

      {/* Crisp Floating 3D-Layered Programming Emblems */}
      {FLOATING_EMBLEMS.map((emblem) => (
        <motion.div
          key={emblem.id}
          animate={reducedMotion ? undefined : { y: emblem.yAnim }}
          transition={{
            duration: emblem.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.08 }}
          className={`absolute z-20 ${emblem.position} flex items-center gap-1.5 sm:gap-2 rounded-2xl bg-[#071222]/88 backdrop-blur-md border border-[#18C8D4]/40 hover:border-[#70C900] px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:shadow-[0_0_24px_rgba(112,201,0,0.4)] transition-colors select-none`}
        >
          <TechGlyph id={emblem.id} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] sm:text-xs font-semibold text-white tracking-wide">
            {emblem.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
