"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Eye,
  Rocket,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/services";
import { TECHNOLOGIES } from "@/data/technologies";
import { PROJECTS } from "@/data/projects";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const STORY_PILLARS = [
  {
    icon: Rocket,
    tag: "01 // DIGITAL VELOCITY",
    title: "Built for Instant Impact",
    desc: "Every website, 3D showcase, and mobile app is crafted to captivate visitors within the first 3 seconds while maintaining blazing speed across every screen.",
    glow: "cyan" as const,
  },
  {
    icon: Cpu,
    tag: "02 // UNIFIED ARCHITECTURE",
    title: "Connected Business Systems",
    desc: "We engineer ecosystems where your POS terminals, Android apps, e-commerce storefront, ERP dashboards, and marketing funnels operate in real-time harmony.",
    glow: "blue" as const,
  },
  {
    icon: Shield,
    tag: "03 // LONG-TERM PRECISION",
    title: "Dependable Engineering Partner",
    desc: "Clean TypeScript, Python, Java, React, and Flutter architectures paired with SLA-backed technical support and proactive scaling long after launch.",
    glow: "violet" as const,
  },
];

// Strictly verified counts grounded in existing REBOOT INNOVATIONS offerings
const VERIFIED_STATS = [
  { value: SERVICES.length, suffix: "", label: "Specialized Tech Services" },
  { value: TECHNOLOGIES.length, suffix: "+", label: "Core Stack Technologies" },
  { value: PROJECTS.length, suffix: "", label: "Featured Production Systems" },
  { value: 100, suffix: "%", label: "Responsive Across Devices" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqMotion.matches) {
      setCount(target);
      return;
    }

    const obj = { val: 0 };
    const anim = gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      paused: true,
      onUpdate: () => setCount(Math.round(obj.val)),
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => anim.play(),
    });

    return () => {
      trigger.kill();
      anim.kill();
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function HomeIntroAndServices() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const aboutRef = useRef<HTMLElement>(null);

  const visibleServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqMotion.matches || !aboutRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ============================================================
          ABOUT US — IMMERSIVE STORYTELLING SECTION
         ============================================================ */}
      <section
        id="about"
        ref={aboutRef}
        className="relative min-h-dvh flex flex-col justify-center bg-[#040915] pt-24 pb-14 sm:pt-28 sm:pb-16 overflow-hidden"
      >
        {/* Ambient Volumetric Lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-0 w-[460px] h-[460px] rounded-full bg-violet-600/14 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-60px] w-[440px] h-[440px] rounded-full bg-blue-600/15 blur-[140px]"
        />

        {/* Floating 3D-Styled Geometric Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-24 right-16 w-28 h-28 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 backdrop-blur-md rotate-12 animate-float-slow"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Intro Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <div className="lg:col-span-8 space-y-5">
              <span className="about-reveal inline-flex items-center gap-2 rounded-full bg-cyan-400/10 border border-cyan-400/25 px-3.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="w-3.5 h-3.5 text-[#70C900]" />
                <span>// 01. About REBOOT INNOVATIONS</span>
              </span>

              <h2 className="about-reveal font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
                <span className="text-3d-depth">Engineering the Next Era of </span>
                <MetallicText effect="holographic" depth interactive>
                  Intelligent Business.
                </MetallicText>
              </h2>

              <p className="about-reveal text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                <strong className="text-white">REBOOT INNOVATIONS (PVT) LTD</strong> is a
                forward-thinking technology studio uniting software architects, 3D web
                engineers, Android developers, and performance marketers to transform
                ambitious concepts into scalable digital products.
              </p>
            </div>

            <div className="about-reveal lg:col-span-4 flex lg:justify-end">
              <MagneticButton href="/about" variant="secondary">
                <span>Our Story &amp; Process</span>
                <ArrowRight className="w-4 h-4 text-cyan-300" />
              </MagneticButton>
            </div>
          </div>

          {/* Interactive Storytelling Mission & Vision Split */}
          <div className="about-reveal grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <TiltCard glowColor="cyan" className="p-7 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-400/40 text-cyan-300 flex items-center justify-center shadow-[0_0_24px_rgba(34,211,238,0.22)]">
                  <Target className="w-6 h-6" />
                </div>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                  Our Mission
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                Empower every brand with futuristic, practical technology.
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                From conversion-engineered 3D websites and digital marketing to offline-ready
                POS systems, native Android apps, and automated ERP workflows—we ship
                systems that deliver measurable growth from day one.
              </p>
            </TiltCard>

            <TiltCard glowColor="violet" className="p-7 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/25 to-blue-600/25 border border-violet-400/40 text-violet-300 flex items-center justify-center shadow-[0_0_24px_rgba(139,92,246,0.22)]">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] text-violet-300">
                  Our Vision
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                Set the benchmark for spatial web &amp; enterprise innovation.
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Helping startups, SMEs, and growing enterprises across Sri Lanka and worldwide
                compete effortlessly on a global stage with resilient software and unforgettable
                digital craft.
              </p>
            </TiltCard>
          </div>

          {/* 3 Interactive Storytelling Pillars */}
          <div className="about-reveal grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {STORY_PILLARS.map((p) => (
              <TiltCard key={p.title} glowColor={p.glow} className="p-6 sm:p-7">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#071429] border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-300 transition-transform duration-300">
                    <p.icon className="w-6 h-6" />
                  </div>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.18em] text-slate-400">
                    {p.tag}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {p.desc}
                </p>
              </TiltCard>
            ))}
          </div>

          {/* Verified Animated Statistics Ribbon */}
          <div className="about-reveal rounded-3xl glass-panel-strong p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {VERIFIED_STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center lg:text-left border-white/10 lg:first:pl-0"
              >
                <div className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-extrabold">
                  <span className="text-metallic-shine">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[11px] sm:text-xs uppercase tracking-[0.14em] text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SERVICES — INTERACTIVE 3D GLASS CARDS (ALL 10 SERVICES)
         ============================================================ */}
      <section
        id="services"
        className="relative min-h-dvh flex flex-col justify-center bg-deep-space bg-circuit-grid-dark pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden border-t border-white/5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] rounded-full bg-blue-600/15 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
                // 02. Core Capabilities
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]">
                <span className="text-3d-depth">End-to-End </span>
                <MetallicText effect="cinematic-glow" depth interactive>
                  Digital Solutions.
                </MetallicText>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Every capability REBOOT INNOVATIONS delivers—transformed into scalable,
                high-performance web, mobile, retail POS, ERP, automation, and growth systems.
              </p>
            </div>

            <MagneticButton href="/services" variant="secondary">
              <span>Full Services Specs</span>
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </MagneticButton>
          </div>

          {/* Interactive Service Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer border ${
                    active
                      ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-[#70C900] text-[#020617] border-transparent font-bold shadow-[0_0_26px_rgba(34,211,238,0.4)]"
                      : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 3D Interactive Service Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((service, idx) => {
              const glow =
                idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "blue" : "violet";

              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                  className="h-full"
                >
                  <TiltCard
                    glowColor={glow}
                    className="h-full p-6 sm:p-7"
                  >
                    <div>
                      {/* 3D Floating Icon Orb + Index */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="relative">
                          <div
                            aria-hidden="true"
                            className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-blue-500/25 to-violet-500/30 blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                          />
                          <div
                            className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F2447] to-[#061124] border border-cyan-400/35 flex items-center justify-center text-cyan-300 shadow-[0_12px_28px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-white group-hover:border-cyan-300"
                            style={{ transform: "translateZ(26px)" }}
                          >
                            <ServiceIcon name={service.iconName} className="w-6 h-6" />
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold text-cyan-300 bg-cyan-400/10 border border-cyan-400/25 px-3 py-1 rounded-full">
                            {service.number}
                          </span>
                          <div className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-wider text-slate-400">
                            {service.category}
                          </div>
                        </div>
                      </div>

                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {service.title}
                      </h3>

                      <p className="mt-1.5 text-xs font-semibold text-cyan-300">
                        {service.tagline}
                      </p>

                      <p className="mt-3 text-sm text-slate-300 leading-relaxed transition-colors duration-300">
                        {service.description}
                      </p>

                      {/* Smooth Feature Highlights */}
                      <ul className="mt-4 space-y-2 pt-3 border-t border-white/8">
                        {service.features.slice(0, 3).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#70C900] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-1 min-h-[40px] text-xs sm:text-sm font-semibold text-slate-300 hover:text-cyan-300 transition-colors"
                      >
                        <span>Explore Details</span>
                      </Link>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="btn-primary-brand btn-sheen inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#84CC16] text-[#020617] px-5 py-2 text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(34,211,238,0.28)] hover:shadow-[0_0_28px_rgba(34,211,238,0.48)] transition-all duration-300 hover:scale-[1.03] shrink-0"
                      >
                        <span>Get Quote</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
