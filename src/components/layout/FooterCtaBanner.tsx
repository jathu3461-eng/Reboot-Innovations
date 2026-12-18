"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export function FooterCtaBanner() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="rounded-3xl glass-dark p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="space-y-1.5 max-w-xl">
        <span className="inline-flex items-center gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#70C900]">
          <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
          Ready to Launch?
        </span>
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
          Have a project in mind? Let&apos;s build it together.
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <Link
          href="/contact"
          className="btn-sheen flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3.5 text-sm font-bold text-[#071222] hover:shadow-[0_0_28px_rgba(112,201,0,0.45)] transition-all"
        >
          <span>Request a Quote</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/15 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#70C900]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
