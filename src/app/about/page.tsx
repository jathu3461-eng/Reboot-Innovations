import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about REBOOT INNOVATIONS — our mission, vision, core values, and engineering approach to futuristic websites, POS, Android apps, ERP, and digital marketing.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We embrace modern web, mobile, cloud, and automation technologies to keep our clients ahead of industry trends.",
  },
  {
    icon: Cpu,
    title: "Engineering Precision",
    desc: "Clean, reliable web, mobile, and business software engineered for speed, security, and long-term scale.",
  },
  {
    icon: HeartHandshake,
    title: "Client-Centric Growth",
    desc: "Every pixel and line of code is tied to real business outcomes—more leads, faster billing, and smoother operations.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable Support",
    desc: "We stay with you after launch with proactive updates, training, and fast WhatsApp & technical support.",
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
    title: "Architect & UI/UX",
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
    <div className="bg-white">
      {/* Compact Dark Hero Banner */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-28 pb-14 sm:pt-32 sm:pb-16 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
                {"// About REBOOT INNOVATIONS"}
              </span>
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                Rebooting How Businesses{" "}
                <span className="text-reboot-gradient">Grow with Technology.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                REBOOT INNOVATIONS is a full-service technology studio uniting software engineers,
                UI/UX designers, Android developers, and digital growth strategists to turn
                ambitious ideas into reliable digital products.
              </p>
            </div>

            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="rounded-3xl glass-dark p-7 flex flex-col items-center text-center gap-3.5 border border-[#18C8D4]/30 max-w-xs w-full">
                <BrandLogo size={92} showWordmark={false} />
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold tracking-wide text-white">
                    REBOOT INNOVATIONS
                  </div>
                  <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#18C8D4]">
                    Web • Mobile • POS • ERP • Growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 sm:py-16 bg-[#F3F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard glowColor="teal" className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#142E50] text-[#18C8D4] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <span className="block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-[#0799A5]">
                Our Mission
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#142E50]">
                Empower every business with futuristic, practical technology.
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                To deliver fast, intuitive, and scalable digital solutions—from high-converting
                websites and digital marketing to rock-solid POS systems, Android apps, and
                business automation—that generate measurable growth from day one.
              </p>
            </TiltCard>

            <TiltCard glowColor="lime" className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#142E50] text-[#70C900] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <span className="block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-widest text-[#4E8F00]">
                Our Vision
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-[#142E50]">
                Become the most trusted innovation partner for modern brands.
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                To set a new benchmark for modern web craft, mobile-first software,
                and connected enterprise ecosystems—helping startups and SMEs compete effortlessly
                on a global stage.
              </p>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#0799A5]">
              {"// Company Values"}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-[#142E50]">
              What Drives Our Engineering Culture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl bg-[#F3F8FC] border border-[#142E50]/10 p-6 hover:border-[#0799A5]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#142E50] text-[#70C900] flex items-center justify-center mb-4">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#142E50]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach to Technology */}
      <section className="py-14 sm:py-18 bg-[#071222] bg-circuit-grid-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
                <Compass className="w-4 h-4" />
                <span>{"// Our Approach to Technology"}</span>
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold">
                From Idea to High-Impact Launch
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3 text-sm font-bold text-[#071222] self-start md:self-auto"
            >
              <span>Work With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            {/* Horizontal Circuit Connector Track on Desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-10 right-10 h-[2px] bg-gradient-to-r from-[#0799A5]/60 via-[#18C8D4]/70 to-[#70C900]/70"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {APPROACH.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl glass-dark p-6 sm:p-7 border border-[#18C8D4]/25 hover:border-[#70C900]/50 transition-all space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#071222] border border-[#70C900]/50 font-[family-name:var(--font-jetbrains-mono)] text-base font-extrabold text-[#70C900] shadow-[0_0_20px_rgba(112,201,0,0.22)]">
                      {item.step}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#18C8D4] shadow-[0_0_12px_#18C8D4]" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
