"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/ui/ThemeProvider";
import type { PointerTarget } from "./ContactWorldMapScene";

const ContactWorldMapScene = dynamic(() => import("./ContactWorldMapScene"), {
  ssr: false,
  loading: () => null,
});

class MapErrorBoundary extends Component<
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

interface ContactWorldMapBackgroundProps {
  /** Ref to the parent Contact <section> so cursor movement over cards/forms still smoothly steers the 3D world map */
  containerRef: React.RefObject<HTMLElement | null>;
}

export function ContactWorldMapBackground({
  containerRef,
}: ContactWorldMapBackgroundProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0, active: false });

  useEffect(() => {
    setMounted(true);
    const mqWidth = window.matchMedia("(max-width: 767px)");
    const mqCoarse = window.matchMedia("(pointer: coarse)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsMobile(mqWidth.matches || mqCoarse.matches);
      setReducedMotion(mqMotion.matches);
    };
    update();

    mqWidth.addEventListener("change", update);
    mqCoarse.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqWidth.removeEventListener("change", update);
      mqCoarse.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  // rAF-throttled pointer tracking across the entire Contact section
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const section = containerRef.current;
    if (!section) return;

    let pendingX = 0;
    let pendingY = 0;
    let hasPending = false;
    let rafId = 0;

    const flush = () => {
      rafId = 0;
      if (!hasPending) return;
      hasPending = false;
      pointerRef.current.x = pendingX;
      pointerRef.current.y = pendingY;
      pointerRef.current.active = true;
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pendingX = Math.max(-1, Math.min(1, nx));
      pendingY = Math.max(-1, Math.min(1, ny));
      hasPending = true;
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef, isMobile, reducedMotion]);

  const isLight = mounted && theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Interactive 3D Curved World Map Canvas blended naturally into the Contact section edges */}
      {mounted && (
        <div
          className="absolute inset-0"
          style={{
            maskImage:
              "radial-gradient(ellipse 92% 88% at 50% 50%, #000 62%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 88% at 50% 50%, #000 62%, transparent 100%)",
          }}
        >
          <MapErrorBoundary>
            <ContactWorldMapScene
              isLight={isLight}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
            />
          </MapErrorBoundary>
        </div>
      )}

      {/* Subtle Top & Bottom Edge Seamless Blend (keeps center world map crystal clear & visible) */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(245,249,253,0.72) 0%, rgba(245,249,253,0.06) 24%, rgba(245,249,253,0.06) 76%, rgba(245,249,253,0.78) 100%)"
            : "linear-gradient(180deg, rgba(3,7,18,0.78) 0%, rgba(3,7,18,0.12) 24%, rgba(3,7,18,0.12) 76%, rgba(3,7,18,0.82) 100%)",
        }}
      />
    </div>
  );
}
