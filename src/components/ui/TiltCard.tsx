"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "teal" | "lime";
  dark?: boolean;
}

export function TiltCard({
  children,
  className,
  glowColor = "teal",
  dark = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x: px, y: py, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const radial =
    glowColor === "lime"
      ? "rgba(112, 201, 0, 0.16)"
      : "rgba(24, 200, 212, 0.16)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1",
        dark
          ? "bg-gradient-to-b from-[#102644]/85 to-[#0A1A31]/85 border border-[#18C8D4]/20 hover:border-[#70C900]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_14px_40px_rgba(0,0,0,0.35)]"
          : "bg-white border border-[#142E50]/10 hover:border-[#0799A5]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_30px_rgba(20,46,80,0.05)] hover:shadow-[0_20px_48px_rgba(7,153,165,0.12)]",
        className
      )}
    >
      {/* Subtle Top Rim Accent on Hover */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 inset-x-8 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300",
          glowColor === "lime"
            ? "bg-gradient-to-r from-transparent via-[#70C900] to-transparent"
            : "bg-gradient-to-r from-transparent via-[#18C8D4] to-transparent"
        )}
      />
      {/* Subtle Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${radial}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
