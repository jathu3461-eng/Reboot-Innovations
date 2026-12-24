"use client";

import React, { Component, useEffect, useRef, useState } from "react";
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
    position: "top-4 left-2 sm:top-8 sm:left-4",
    yAnim: [0, -8, 0],
    duration: 5.0,
    dotColor: "bg-[#18C8D4]",
  },
  {
    id: "java",
    label: "Java",
    position: "top-6 right-2 sm:top-10 sm:right-4",
    yAnim: [0, 8, 0],
    duration: 5.6,
    dotColor: "bg-[#70C900]",
  },
  {
    id: "javascript",
    label: "JavaScript",
    position: "bottom-12 left-2 sm:bottom-14 sm:left-4",
    yAnim: [0, 7, 0],
    duration: 5.2,
    dotColor: "bg-[#70C900]",
  },
  {
    id: "react",
    label: "React",
    position: "bottom-10 right-2 sm:bottom-12 sm:right-4",
    yAnim: [0, -8, 0],
    duration: 4.8,
    dotColor: "bg-[#18C8D4]",
  },
  {
    id: "flutter",
    label: "Flutter",
    position: "top-1/2 -translate-y-1/2 right-0 sm:right-2",
    yAnim: [-5, 5, -5],
    duration: 6.0,
    dotColor: "bg-[#0799A5]",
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
  const stageRef = useRef<HTMLDivElement>(null);
  const medallionRef = useRef<HTMLDivElement>(null);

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

  // Smoothly tilt the central logo medallion in sync with the 3D WebGL rings on desktop
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const stage = stageRef.current;
    const medallion = medallionRef.current;
    if (!stage || !medallion) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentRx += (targetRx - currentRx) * 0.08;
      currentRy += (targetRy - currentRy) * 0.08;
      medallion.style.transform = `perspective(900px) rotateX(${currentRy.toFixed(
        2
      )}deg) rotateY(${currentRx.toFixed(2)}deg)`;

      if (
        Math.abs(targetRx - currentRx) > 0.04 ||
        Math.abs(targetRy - currentRy) > 0.04
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const start = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetRx = px * 16;
      targetRy = -py * 14;
      start();
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      start();
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-full flex items-center justify-center"
    >
      {/* Real-time WebGL 3D Reboot Circuit Reactor (100% matched Navy / Teal / Lime) */}
      {mounted && !reducedMotion && (
        <div className="absolute inset-0 z-0">
          <WebGLErrorBoundary>
            <HeroRebootScene isMobile={isMobile} />
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Fallback concentric brand circuit rings for reduced-motion or pre-hydration */}
      {(!mounted || reducedMotion) && (
        <>
          <div className="absolute w-64 h-64 sm:w-88 sm:h-88 rounded-full border border-[#18C8D4]/30" />
          <div className="absolute w-48 h-48 sm:w-68 sm:h-68 rounded-full border border-dashed border-[#70C900]/40" />
        </>
      )}

      {/* Synchronized 3D-Tilted Official REBOOT INNOVATIONS Logo (replaces inner blue disc directly) */}
      <div ref={medallionRef} className="relative z-10 will-change-transform">
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex items-center justify-center"
        >
          {/* Subtle Ambient Glow Tightly Behind Logo Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#18C8D4]/28 via-[#70C900]/12 to-transparent blur-2xl"
          />

          {/* Official Unmodified Circular Brand Logo Directly Framed with Sleek Luminous Rim */}
          <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full p-[3px] bg-gradient-to-tr from-[#0799A5] via-[#18C8D4] to-[#70C900] shadow-[0_0_45px_rgba(24,200,212,0.34),0_0_85px_rgba(112,201,0,0.16),0_18px_45px_rgba(0,0,0,0.65)] select-none">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
              <Image
                src="/brand/reboot-logo.jpg"
                alt="REBOOT INNOVATIONS (PVT) LTD Official Logo"
                fill
                sizes="240px"
                className="object-cover scale-[1.03]"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Harmonized Brand-Aligned Floating Tech Nodes */}
      {FLOATING_EMBLEMS.map((emblem) => (
        <motion.div
          key={emblem.id}
          animate={reducedMotion ? undefined : { y: emblem.yAnim }}
          transition={{
            duration: emblem.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.07, y: -3 }}
          className={`absolute z-20 ${emblem.position} flex items-center gap-2 rounded-2xl bg-[#051022]/86 backdrop-blur-xl border border-[#18C8D4]/28 hover:border-[#70C900]/70 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_12px_32px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.09)] transition-colors select-none`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${emblem.dotColor} shadow-[0_0_8px_currentColor]`} />
          <TechGlyph id={emblem.id} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] sm:text-xs font-semibold text-slate-100 tracking-wide">
            {emblem.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
