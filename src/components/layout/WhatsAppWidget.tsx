"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export function WhatsAppWidget() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with REBOOT INNOVATIONS on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5"
    >
      <span className="hidden sm:inline-flex items-center rounded-full bg-[#071222]/90 backdrop-blur-md border border-[#70C900]/40 px-3.5 py-2 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        Chat on WhatsApp
      </span>
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#0799A5] to-[#70C900] text-[#071222] shadow-[0_8px_28px_rgba(112,201,0,0.45)] hover:scale-105 active:scale-95 transition-transform">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-[#70C900] animate-pulse-ring"
        />
        <MessageCircle className="w-6 h-6 fill-[#071222]/15 stroke-[2.2]" />
      </span>
    </a>
  );
}
