"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqMotion.matches) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"], a[href^="/#"]'
      );
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      const isRootHash = rawHref.startsWith("/#");
      if (isRootHash && window.location.pathname !== "/") {
        return; // Let Next.js route back to /#section normally
      }

      const hash = isRootHash ? rawHref.slice(1) : rawHref;
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: hash === "#home" ? 0 : -72, duration: 1.1 });
        window.history.replaceState(null, "", hash);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // If arriving on / with a hash (e.g. /#about from another route), glide to it
    if (window.location.pathname === "/" && window.location.hash) {
      const initialTarget = document.querySelector<HTMLElement>(window.location.hash);
      if (initialTarget) {
        setTimeout(() => {
          lenis.scrollTo(initialTarget, {
            offset: window.location.hash === "#home" ? 0 : -72,
            duration: 0.9,
          });
        }, 120);
      }
    }

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Refresh ScrollTrigger measurements after route transitions
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
