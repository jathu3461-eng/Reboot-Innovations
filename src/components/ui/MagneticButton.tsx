"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className,
  ariaLabel,
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setPosition({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = cn(
    "btn-sheen group relative inline-flex items-center justify-center gap-2.5 min-h-[50px] rounded-full font-semibold transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712] disabled:opacity-50 disabled:cursor-not-allowed",
    variant === "primary" &&
      "btn-primary-brand bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#84CC16] text-[#020617] font-bold px-7 py-3.5 shadow-[0_0_32px_rgba(34,211,238,0.38)] hover:shadow-[0_0_48px_rgba(34,211,238,0.62),0_0_24px_rgba(139,92,246,0.3)]",
    variant === "secondary" &&
      "btn-secondary-brand bg-white/[0.06] hover:bg-white/[0.11] text-white backdrop-blur-xl border border-cyan-400/30 hover:border-cyan-300/70 px-7 py-3.5 shadow-[0_0_24px_rgba(37,99,235,0.16)] hover:shadow-[0_0_36px_rgba(34,211,238,0.28)]",
    variant === "ghost" &&
      "btn-ghost-brand bg-transparent hover:bg-white/[0.06] text-slate-200 hover:text-white border border-white/10 hover:border-cyan-400/40 px-5 py-2.5",
    className
  );

  const content = href ? (
    external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={baseStyles}
      >
        {children}
      </a>
    ) : (
      <Link href={href} aria-label={ariaLabel} className={baseStyles}>
        {children}
      </Link>
    )
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseStyles}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.45 }}
      className="inline-flex"
    >
      {content}
    </motion.div>
  );
}
