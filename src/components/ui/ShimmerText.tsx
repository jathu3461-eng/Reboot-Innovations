"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { MetallicText } from "@/components/ui/MetallicText";

interface ShimmerTextProps {
  children: React.ReactNode;
  variant?: "hero" | "accent" | "subtle" | "cta" | "holographic" | "cinematic";
  depth?: boolean;
  interactive?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "div";
  className?: string;
}

export function ShimmerText({
  children,
  variant = "accent",
  depth,
  interactive,
  as: Component = "span",
  className,
}: ShimmerTextProps) {
  if (variant === "cta") {
    return (
      <Component className={cn("inline-block text-shimmer-cta", className)}>
        {children}
      </Component>
    );
  }

  if (variant === "subtle") {
    return (
      <Component className={cn("inline-block text-shimmer-subtle", className)}>
        {children}
      </Component>
    );
  }

  const resolvedEffect =
    variant === "hero"
      ? "metallic-shine"
      : variant === "holographic"
      ? "holographic"
      : "cinematic-glow";

  const resolvedDepth = depth ?? (variant === "hero" || variant === "cinematic");
  const resolvedInteractive = interactive ?? variant === "hero";

  return (
    <MetallicText
      as={Component}
      effect={resolvedEffect}
      depth={resolvedDepth}
      interactive={resolvedInteractive}
      className={className}
    >
      {children}
    </MetallicText>
  );
}
