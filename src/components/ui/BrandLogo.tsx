"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({
  size = 44,
  showWordmark = true,
  variant = "dark",
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className="relative shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#0799A5]/40 shadow-[0_0_20px_rgba(7,153,165,0.28)]"
        style={{ width: size, height: size }}
      >
        <Image
          src="/brand/reboot-logo.jpg"
          alt="REBOOT INNOVATIONS Official Logo"
          fill
          sizes={`${size}px`}
          className="object-cover scale-[1.03]"
          priority
        />
      </div>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-[family-name:var(--font-space-grotesk)] text-base sm:text-lg font-extrabold tracking-[0.06em]",
              variant === "dark" ? "text-white" : "text-[#142E50]"
            )}
          >
            R<span className="text-[#70C900]">E</span>BOOT
          </span>
          <span
            className={cn(
              "font-[family-name:var(--font-jetbrains-mono)] text-[9px] sm:text-[10px] font-semibold tracking-[0.26em] mt-0.5",
              variant === "dark" ? "text-[#18C8D4]" : "text-[#0799A5]"
            )}
          >
            INNOVATIONS
          </span>
        </div>
      )}
    </div>
  );
}
