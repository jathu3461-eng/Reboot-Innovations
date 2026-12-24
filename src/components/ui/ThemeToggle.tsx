"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className={cn(
        "relative inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
        isLight
          ? "bg-[#142E50]/8 border-[#142E50]/20 text-[#142E50] hover:bg-[#0799A5]/15 hover:border-[#0799A5]/50"
          : "bg-white/[0.07] border-white/15 text-cyan-300 hover:bg-cyan-400/18 hover:border-cyan-400/55",
        className
      )}
    >
      <span className="sr-only">
        {isLight ? "Switch to dark mode" : "Switch to light mode"}
      </span>
      {isLight ? (
        <Moon className="w-[18px] h-[18px] transition-transform duration-300 rotate-0" />
      ) : (
        <Sun className="w-[18px] h-[18px] transition-transform duration-300 rotate-0" />
      )}
    </button>
  );
}
