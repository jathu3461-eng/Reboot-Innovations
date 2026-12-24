"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type MetallicEffect =
  | "metallic-shine"
  | "cinematic-glow"
  | "holographic"
  | "chrome-3d"
  | "interactive-light";

interface MetallicTextProps {
  children: React.ReactNode;
  effect?: MetallicEffect;
  depth?: boolean;
  interactive?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "div";
  className?: string;
}

/**
 * Reusable 3D Metallic Typography component:
 * - True layered 3D extrusion depth behind clipped metallic chrome/holographic glyphs
 *   (so dark extrusion never bleeds into transparent background-clip text)
 * - Optional GPU-friendly cursor-responsive specular spotlight & subtle 3D tilt
 *   (zero React re-renders during pointer move; smoothly eases back to neutral on leave)
 * - Full text selection preservation & prefers-reduced-motion compliance
 */
export function MetallicText({
  children,
  effect = "metallic-shine",
  depth = true,
  interactive = false,
  as: Component = "span",
  className,
}: MetallicTextProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const frontRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!interactive) return;
    const wrapper = wrapperRef.current;
    const front = frontRef.current;
    if (!wrapper || !front) return;

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqCoarse = window.matchMedia("(pointer: coarse)");
    if (mqMotion.matches || mqCoarse.matches) return;

    let targetX = 50;
    let targetY = 42;
    let targetIntensity = 0;
    let targetRx = 0;
    let targetRy = 0;

    let currentX = 50;
    let currentY = 42;
    let currentIntensity = 0;
    let currentRx = 0;
    let currentRy = 0;

    let rafId = 0;
    let running = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      currentIntensity += (targetIntensity - currentIntensity) * 0.12;
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;

      front.style.setProperty("--lx", `${currentX.toFixed(1)}%`);
      front.style.setProperty("--ly", `${currentY.toFixed(1)}%`);
      front.style.setProperty("--li", currentIntensity.toFixed(3));
      wrapper.style.transform = `perspective(950px) rotateX(${currentRy.toFixed(2)}deg) rotateY(${currentRx.toFixed(2)}deg)`;

      const settled =
        Math.abs(targetX - currentX) < 0.08 &&
        Math.abs(targetY - currentY) < 0.08 &&
        Math.abs(targetIntensity - currentIntensity) < 0.005 &&
        Math.abs(targetRx - currentRx) < 0.03 &&
        Math.abs(targetRy - currentRy) < 0.03;

      if (!settled) {
        rafId = requestAnimationFrame(animate);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

      targetX = px * 100;
      targetY = py * 100;
      targetIntensity = 1;
      // Subtle, weighty metallic tilt (±4.5deg X, ±3deg Y)
      targetRx = (px - 0.5) * 9;
      targetRy = (0.5 - py) * 6;
      startLoop();
    };

    const handlePointerLeave = () => {
      targetX = 50;
      targetY = 42;
      targetIntensity = 0;
      targetRx = 0;
      targetRy = 0;
      startLoop();
    };

    wrapper.addEventListener("pointermove", handlePointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [interactive]);

  const effectClass = {
    "metallic-shine": interactive ? "text-interactive-light" : "text-metallic-shine",
    "cinematic-glow": "text-cinematic-glow",
    holographic: "text-holographic",
    "chrome-3d": interactive ? "text-interactive-light" : "text-metallic-shine",
    "interactive-light": "text-interactive-light",
  }[effect];

  return (
    <Component
      ref={wrapperRef as React.Ref<never>}
      className={cn(
        "relative will-change-transform",
        interactive && "cursor-default",
        className
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      <span className="relative inline-block">
        {/* Back 3D Extrusion Depth Layer (non-selectable, aria-hidden) */}
        {depth && (
          <span
            aria-hidden="true"
            className="text-3d-extrusion-back absolute inset-0 z-0 select-none pointer-events-none"
          >
            {children}
          </span>
        )}

        {/* Letter-Localized Traveling Cyan-White Glass Glow Layer (strictly follows the light beam across each letter) */}
        <span
          aria-hidden="true"
          className="text-shine-glow-layer absolute inset-0 z-[5] select-none pointer-events-none"
        >
          {children}
        </span>

        {/* Front Polished Clipped Metallic / Holographic / Interactive Light Layer */}
        <span ref={frontRef} className={cn("relative z-10 inline-block", effectClass)}>
          {children}
        </span>
      </span>
    </Component>
  );
}
