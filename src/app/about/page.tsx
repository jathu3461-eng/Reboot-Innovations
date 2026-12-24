import type { Metadata } from "next";
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { TiltCard } from "@/components/ui/TiltCard";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about REBOOT INNOVATIONS (PVT) LTD — our mission, vision, core values, and engineering approach to futuristic websites, POS, Android apps, ERP, and digital marketing.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We embrace modern web, 3D, mobile, and automation architectures to keep our clients ahead of industry trends.",
    glow: "cyan" as const,
  },
  {
    icon: Cpu,
    title: "Engineering Precision",
    desc: "Clean TypeScript, Python, Java, React, and Flutter architectures built for speed, security, and long-term scale.",
    glow: "blue" as const,
  },
  {
    icon: HeartHandshake,
    title: "Client-Centric Growth",
    desc: "Every pixel and line of code is tied to real business outcomes—more leads, faster billing, and smoother operations.",
    glow: "violet" as const,
  },
  {
    icon: ShieldCheck,
    title: "Dependable Support",
    desc: "We stay with you after launch with proactive updates, training, and fast WhatsApp & technical support.",
    glow: "lime" as const,
  },
];

const APPROACH = [
  {
    step: "01",
    title: "Discover & Strategize",
    desc: "We study your business model, customers, and bottlenecks to define a crystal-clear digital roadmap.",
  },
  {
    step: "02",
    title: "Architect & 3D UI/UX",
    desc: "We craft mobile-first, brand-aligned interfaces and interactive prototypes that feel effortless on every screen.",
  },
  {
    step: "03",
    title: "Build & Automate",
    desc: "Our engineers develop fast, secure web, Android, POS, and ERP systems with automated workflows.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    desc: "We deploy with rigorous QA, boost visibility through digital marketing, and support your continuous growth.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen">
      {/* Dark Cosmic Hero Banner */}
      <section className="relative bg-cosmos bg-circuit-grid-dark pt-36 pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[460px] rounded-full bg-cyan-500/15 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                // About REBOOT INNOVATIONS (PVT) LTD
              </span>
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05]">
                <span className="text-3d-depth">Rebooting How Businesses </span>
                <MetallicText effect="interactive-light" depth interactive>
                  Grow with Technology.
                </MetallicText>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                REBOOT INNOVATIONS (PVT) LTD is a full-service technology studio uniting
                software engineers, 3D web designers, Android developers, and digital
                marketing strategists to transform ambitious ideas into reliable digital
                products.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <TiltCard
                glowColor="cyan"
                className="p-8 flex flex-col items-center text-center gap-5 max-w-sm w-full"
              >
                <BrandLogo size={116} showWordmark={false} />
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xl font-extrabold tracking-wide">
                    <span className="text-metallic-shine">REBOOT INNOVATIONS (PVT) LTD</span>
                  </div>
                  <p className="mt-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs text-cyan-300">
                    Web • Mobile • POS • ERP • Marketing
                  </p>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#040915] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard glowColor="cyan" className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <span className="block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-cyan-300">
                Our Mission
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                Empower every business with futuristic, practical technology.
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                To deliver fast, intuitive, and scalable digital solutions—from
                high-converting websites and digital marketing to rock-solid POS systems,
                Android apps, and business automation—that generate measurable growth from
                day one.
              </p>
            </TiltCard>

            <TiltCard glowColor="violet" className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-400/35 text-violet-300 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <span className="block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-violet-300">
                Our Vision
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                Become the most trusted innovation partner for modern brands.
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                To set a new benchmark for interactive 3D web craft, mobile-first software,
                and connected enterprise ecosystems—helping startups and SMEs compete
                effortlessly on a global stage.
              </p>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#030712] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
              // Company Values
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold">
              <span className="text-3d-depth">What Drives Our </span>
              <MetallicText effect="holographic" depth interactive>
                Engineering Culture
              </MetallicText>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <TiltCard key={val.title} glowColor={val.glow} className="p-6">
                <div className="w-12 h-12 rounded-2xl bg-[#050C1B] border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-5">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {val.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach to Technology */}
      <section className="py-20 bg-deep-space bg-circuit-grid-dark border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Compass className="w-4 h-4 text-[#70C900]" />
                <span>// Our Approach to Technology</span>
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-white">
                From Idea to High-Impact Launch
              </h2>
            </div>
            <MagneticButton href="/contact" variant="primary">
              <span>Work With Us</span>
              <ArrowRight className="w-4 h-4 text-[#020617]" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH.map((item, idx) => (
              <TiltCard
                key={item.step}
                glowColor={idx % 2 === 0 ? "cyan" : "blue"}
                className="p-6 space-y-3"
              >
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-2xl font-extrabold text-[#70C900]">
                  {item.step}
                </span>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
