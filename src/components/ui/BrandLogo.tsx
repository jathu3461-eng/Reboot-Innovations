"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  showLegal?: boolean;
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({
  size = 44,
  showWordmark = true,
  showLegal = false,
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className="relative shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-cyan-400/50 shadow-[0_0_26px_rgba(34,211,238,0.38)]"
        style={{ width: size, height: size }}
      >
        <Image
          src="/brand/reboot-logo.jpg"
          alt="REBOOT INNOVATIONS (PVT) LTD Official Logo"
          fill
          sizes={`${size}px`}
          className="object-cover scale-[1.04]"
          priority
        />
      </div>
      {showWordmark && (
        <div className="brand-wordmark flex flex-col leading-none">
          <span className="font-[family-name:var(--font-space-grotesk)] text-base sm:text-lg font-extrabold tracking-[0.07em] drop-shadow-[0_2px_6px_rgba(2,6,23,0.85)]">
            <span className="text-metallic-shine">R</span>
            <span className="text-[#70C900] drop-shadow-[0_0_10px_rgba(112,201,0,0.45)]">E</span>
            <span className="text-metallic-shine">BOOT</span>
          </span>
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] sm:text-[10px] font-semibold tracking-[0.26em] mt-0.5 text-cinematic-glow">
            {showLegal ? "INNOVATIONS (PVT) LTD" : "INNOVATIONS"}
          </span>
        </div>
      )}
    </div>
  );
}
