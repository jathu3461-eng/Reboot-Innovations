import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center bg-deep-space bg-circuit-grid-dark px-4 pt-28 pb-16 text-white">
      <div className="max-w-xl w-full rounded-3xl glass-dark p-8 sm:p-10 text-center space-y-5 border border-[#18C8D4]/30">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#071222] border border-[#70C900]/40 text-[#70C900] flex items-center justify-center">
          <Compass className="w-7 h-7" />
        </div>
        <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.25em] text-[#70C900]">
          {"// Error 404"}
        </span>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold">
          Signal Lost — Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The route you requested doesn&apos;t exist or has been moved. Let&apos;s get you back
          to REBOOT INNOVATIONS.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3 text-sm font-bold text-[#071222]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
