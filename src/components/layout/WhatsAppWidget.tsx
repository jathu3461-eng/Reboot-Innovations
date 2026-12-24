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
      <span className="whatsapp-tooltip hidden sm:inline-flex items-center rounded-full bg-[#040B1A]/92 backdrop-blur-xl border border-cyan-400/40 px-4 py-2 text-xs font-bold text-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        Chat on WhatsApp
      </span>
      <span className="whatsapp-fab relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#70C900] text-[#020617] shadow-[0_8px_32px_rgba(34,211,238,0.45)] hover:scale-105 active:scale-95 transition-transform">
        <span
          aria-hidden="true"
          className="whatsapp-fab-ring absolute inset-0 rounded-full border-2 border-cyan-300 animate-pulse-ring"
        />
        <MessageCircle className="w-6 h-6 fill-current/15 stroke-[2.2]" />
      </span>
    </a>
  );
}
