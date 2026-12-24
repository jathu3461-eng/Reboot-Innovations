"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "cyan" | "blue" | "violet" | "teal" | "lime";
  dark?: boolean;
  animatedBorder?: boolean;
}

export function TiltCard({
  children,
  className,
  glowColor = "cyan",
  animatedBorder = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 12;
    const rotateX = (0.5 - py) * 12;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`
    );
    setSpotlight({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowMap = {
    cyan: "rgba(34, 211, 238, 0.24)",
    teal: "rgba(24, 200, 212, 0.24)",
    blue: "rgba(59, 130, 246, 0.26)",
    violet: "rgba(139, 92, 246, 0.25)",
    lime: "rgba(112, 201, 0, 0.22)",
  }[glowColor];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl glass-dark transition-all duration-300 hover:shadow-[0_24px_70px_rgba(6,182,212,0.18),0_0_32px_rgba(37,99,235,0.14)]",
        animatedBorder && "glow-border-animated",
        className
      )}
    >
      {/* Dynamic cursor-following volumetric spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, ${glowMap}, transparent 68%)`,
        }}
      />

      {/* Specular diagonal light reflection sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(125deg, transparent 25%, rgba(255,255,255,0.07) ${Math.min(
            80,
            Math.max(20, spotlight.x)
          )}%, transparent 78%)`,
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
