"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, ShieldAlert } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[REBOOT INNOVATIONS Runtime Error]", error);
  }, [error]);

  return (
    <section className="relative min-h-[82vh] flex items-center justify-center bg-deep-space bg-circuit-grid-dark px-4 pt-28 pb-16 text-white">
      <div className="max-w-xl w-full rounded-3xl glass-dark p-8 sm:p-10 text-center space-y-5 border border-[#18C8D4]/30">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#071222] border border-[#18C8D4]/40 text-[#18C8D4] flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.25em] text-[#70C900]">
          {"// System Recovery"}
        </span>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold">
          Something Went Unexpectedly Wrong
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          An unexpected error occurred while rendering this view. You can reboot this page or
          return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3 text-sm font-bold text-[#071222] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
          >
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
