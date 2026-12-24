"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { Hero3DWrapper } from "@/components/three/Hero3DWrapper";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const HERO_METRICS = [
  { value: "10", label: "Core Tech Solutions" },
  { value: "12+", label: "Modern Frameworks" },
  { value: "100%", label: "Mobile-First 3D Craft" },
];

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqMotion.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (stageRef.current) {
        gsap.to(stageRef.current, {
          yPercent: 10,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (textRef.current) {
        gsap.to(textRef.current, {
          yPercent: 6,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-dvh flex flex-col justify-center overflow-hidden bg-cosmos bg-circuit-grid-dark pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Volumetric Ambient Lighting Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-80px] w-[480px] h-[480px] rounded-full bg-cyan-500/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[440px] h-[440px] rounded-full bg-violet-600/16 blur-[140px]"
      />

      {/* Subtle Floating Geometric Accent Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 right-12 w-24 h-24 rounded-2xl border border-cyan-400/15 rotate-12 animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-24 left-10 w-16 h-16 rounded-full border border-violet-400/20 animate-float-slow"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Typography & CTAs */}
          <div
            ref={textRef}
            className="lg:col-span-6 text-center lg:text-left space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] backdrop-blur-xl border border-cyan-400/30 px-4 py-1.5 text-[11px] sm:text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] shadow-[0_0_24px_rgba(34,211,238,0.16)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#70C900]" />
              <span className="text-cinematic-glow font-bold">
                REBOOT INNOVATIONS (PVT) LTD
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Soft Volumetric Electric-Blue Backlight behind 3D Chrome Headline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full bg-radial from-cyan-400/18 via-blue-600/10 to-transparent blur-3xl"
              />
              <h1 className="relative font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.9rem,7.2vw,5.75rem)] uppercase">
                <MetallicText
                  effect="metallic-shine"
                  depth
                  interactive
                  className="block"
                >
                  WE REBOOT
                </MetallicText>
                <MetallicText
                  effect="interactive-light"
                  depth
                  interactive
                  className="block pb-2"
                >
                  THE FUTURE.
                </MetallicText>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Transforming ideas into{" "}
              <span className="text-holographic font-semibold">
                intelligent digital experiences
              </span>{" "}
              through innovation, technology, and creativity.
            </motion.p>

            {/* Two Premium Magnetic CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <MagneticButton
                href="#services"
                variant="primary"
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                <span className="text-shimmer-cta font-extrabold tracking-wide">
                  Explore Our Services
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#020617] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="secondary"
                className="w-full sm:w-auto text-sm sm:text-base"
              >
                <span className="text-shine font-bold">
                  Let&apos;s Build Something
                </span>
                <ArrowRight className="w-4 h-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
            </motion.div>

            {/* Verified Capability Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-7 mt-4 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg mx-auto lg:mx-0"
            >
              {HERO_METRICS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold tabular-nums">
                    <span className="text-metallic-shine">{stat.value}</span>
                  </div>
                  <div className="text-[11px] sm:text-xs font-[family-name:var(--font-jetbrains-mono)] text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive 3D Quantum Core Canvas */}
          <motion.div
            ref={stageRef}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative h-[340px] sm:h-[450px] lg:h-[580px] w-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#18C8D4]/18 via-[#0799A5]/10 to-transparent blur-3xl"
            />
            <Hero3DWrapper />
            <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#051022]/88 backdrop-blur-xl border border-[#18C8D4]/30 px-4 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] text-[#A5F3FC] uppercase whitespace-nowrap shadow-lg">
              Interactive 3D Circuit Core • Move Cursor to Orbit
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About REBOOT INNOVATIONS"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.28em] text-slate-400 hover:text-cyan-300 transition-colors uppercase"
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400" />
      </a>
    </section>
  );
}
