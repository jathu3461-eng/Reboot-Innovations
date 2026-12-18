"use client";

import type { ProjectItem } from "@/data/projects";

function PosMockup({ hostSlug }: { hostSlug: string }) {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#70C900]" />
          <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-slate-300">
            TERMINAL #04 • SYNCED
          </span>
        </div>
        <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-[#18C8D4] truncate max-w-[120px]">
          {hostSlug}
        </span>
      </div>
      <div className="grid grid-cols-12 gap-2">
        {/* Product Touchscreen Tiles */}
        <div className="col-span-7 grid grid-cols-2 gap-1.5">
          {[
            { label: "SKU-104", color: "bg-[#0799A5]/25 border-[#18C8D4]/30" },
            { label: "SKU-209", color: "bg-[#70C900]/20 border-[#70C900]/35" },
            { label: "SKU-318", color: "bg-white/8 border-white/15" },
            { label: "SKU-442", color: "bg-[#0799A5]/20 border-[#18C8D4]/25" },
          ].map((tile) => (
            <div
              key={tile.label}
              className={`rounded-lg border p-2 flex flex-col justify-between h-11 ${tile.color}`}
            >
              <span className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-slate-200">
                {tile.label}
              </span>
              <div className="h-1 w-8 rounded-full bg-white/40" />
            </div>
          ))}
        </div>
        {/* Live Receipt / Checkout Column */}
        <div className="col-span-5 rounded-xl bg-[#0D203A] border border-white/10 p-2 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[8px] text-slate-300 font-[family-name:var(--font-jetbrains-mono)]">
              <span>2× ITEM</span>
              <span>$24.00</span>
            </div>
            <div className="flex justify-between text-[8px] text-slate-400 font-[family-name:var(--font-jetbrains-mono)]">
              <span>1× ITEM</span>
              <span>$12.50</span>
            </div>
          </div>
          <div className="pt-1.5 mt-1.5 border-t border-white/10 space-y-1.5">
            <div className="flex justify-between text-[9px] font-bold text-white font-[family-name:var(--font-jetbrains-mono)]">
              <span>TOTAL</span>
              <span className="text-[#70C900]">$36.50</span>
            </div>
            <div className="rounded-md bg-gradient-to-r from-[#0799A5] to-[#70C900] py-1 text-center text-[8px] font-extrabold text-[#071222]">
              PRINT RECEIPT
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="w-40 sm:w-44 rounded-[28px] bg-[#071222] border-2 border-[#18C8D4]/45 p-2.5 shadow-[0_24px_55px_rgba(0,0,0,0.6)] transform -rotate-2">
      <div className="mx-auto w-12 h-1 rounded-full bg-white/20 mb-2" />
      <div className="rounded-2xl bg-gradient-to-br from-[#142E50] to-[#0B1C33] p-2.5 space-y-2 border border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] font-bold text-[#70C900]">
            LIVE GPS • 4 MIN
          </span>
          <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
        </div>
        {/* Route Telemetry Box */}
        <div className="relative h-14 rounded-xl bg-[#071222]/85 border border-[#18C8D4]/30 overflow-hidden px-2 py-1.5">
          <svg viewBox="0 0 120 44" className="w-full h-full" aria-hidden="true">
            <path
              d="M8 34 Q 36 8, 64 24 T 112 12"
              fill="none"
              stroke="#18C8D4"
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
            <circle cx="8" cy="34" r="3.5" fill="#18C8D4" />
            <circle cx="112" cy="12" r="4" fill="#70C900" />
          </svg>
        </div>
        {/* Progress Steps */}
        <div className="grid grid-cols-3 gap-1">
          <div className="h-1.5 rounded-full bg-[#70C900]" />
          <div className="h-1.5 rounded-full bg-[#18C8D4]" />
          <div className="h-1.5 rounded-full bg-white/15" />
        </div>
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-[8px] text-slate-300 font-semibold">POD Ready</span>
          <span className="rounded-full bg-[#70C900]/20 px-2 py-0.5 text-[8px] font-bold text-[#70C900]">
            60 FPS
          </span>
        </div>
      </div>
    </div>
  );
}

function EcommerceMockup({ hostSlug }: { hostSlug: string }) {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#70C900]" />
          <span className="w-2 h-2 rounded-full bg-[#18C8D4]" />
          <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400 truncate max-w-[140px]">
            store.{hostSlug.slice(0, 10)}.com
          </span>
        </div>
        <span className="rounded-full bg-[#70C900]/20 px-2 py-0.5 text-[8px] font-[family-name:var(--font-jetbrains-mono)] font-bold text-[#70C900]">
          CART (2)
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { tag: "IN STOCK", price: "$149", bar: "from-[#0799A5] to-[#18C8D4]" },
          { tag: "POS SYNC", price: "$219", bar: "from-[#142E50] to-[#70C900]" },
        ].map((item) => (
          <div
            key={item.tag}
            className="rounded-xl bg-[#0D203A] border border-white/10 p-2.5 space-y-2"
          >
            <div className={`h-9 rounded-lg bg-gradient-to-br ${item.bar} opacity-75`} />
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-[#18C8D4]">
                {item.tag}
              </span>
              <span className="text-[10px] font-bold text-white">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ErpMockup() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.55)] space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] font-bold text-[#18C8D4]">
          ERP COMMAND • RBAC
        </span>
        <span className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-[#70C900]">
          ● LIVE LEDGER
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { k: "FINANCE", v: "OK" },
          { k: "HR / PAY", v: "SYNC" },
          { k: "STOCK", v: "99.9%" },
        ].map((m) => (
          <div
            key={m.k}
            className="rounded-lg bg-[#0D203A] border border-white/10 p-2 text-center"
          >
            <div className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400">
              {m.k}
            </div>
            <div className="text-[10px] font-bold text-[#70C900] mt-0.5">{m.v}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-[#0D203A]/85 border border-white/10 p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[8px] text-slate-300 font-[family-name:var(--font-jetbrains-mono)]">
          <span>PO-4081 Approval</span>
          <span className="text-[#70C900]">APPROVED</span>
        </div>
        <div className="flex items-center justify-between text-[8px] text-slate-400 font-[family-name:var(--font-jetbrains-mono)]">
          <span>Monthly Close Sync</span>
          <span className="text-[#18C8D4]">AUTOMATED</span>
        </div>
      </div>
    </div>
  );
}

function Web3DMockup() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#70C900]" />
          <span className="w-2 h-2 rounded-full bg-[#18C8D4]" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <span className="rounded-full bg-[#70C900]/15 border border-[#70C900]/35 px-2 py-0.5 text-[8px] font-[family-name:var(--font-jetbrains-mono)] font-bold text-[#70C900]">
          SEO • SSR
        </span>
      </div>
      <div className="grid grid-cols-12 gap-2.5 items-center rounded-xl bg-gradient-to-br from-[#142E50] to-[#0A1A30] p-3 border border-white/10">
        <div className="col-span-7 space-y-1.5">
          <div className="h-2 w-16 rounded-full bg-[#70C900]/75" />
          <div className="h-2.5 w-full rounded bg-white/85" />
          <div className="h-2.5 w-3/4 rounded bg-[#18C8D4]/75" />
          <div className="pt-1 flex gap-1.5">
            <div className="h-4 w-14 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900]" />
            <div className="h-4 w-10 rounded-full bg-white/15" />
          </div>
        </div>
        <div className="col-span-5 flex items-center justify-center">
          <div className="relative w-14 h-14 rounded-full border border-[#18C8D4]/60 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full border border-dashed border-[#70C900]/80 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#18C8D4] to-[#70C900]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketingMockup() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.55)] space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] font-bold text-[#70C900]">
          GROWTH FUNNEL • GA4
        </span>
        <span className="text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-[#18C8D4]">
          META + GOOGLE
        </span>
      </div>
      <div className="rounded-xl bg-[#0D203A] border border-white/10 p-2.5">
        <svg viewBox="0 0 220 56" className="w-full h-12" aria-hidden="true">
          <defs>
            <linearGradient id="growthGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0799A5" />
              <stop offset="100%" stopColor="#70C900" />
            </linearGradient>
          </defs>
          <path
            d="M6 48 C 46 44, 70 32, 110 26 C 148 20, 178 14, 214 6"
            fill="none"
            stroke="url(#growthGrad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="110" cy="26" r="3.5" fill="#18C8D4" />
          <circle cx="214" cy="6" r="4.5" fill="#70C900" />
        </svg>
        <div className="flex items-center justify-between text-[8px] font-[family-name:var(--font-jetbrains-mono)] text-slate-300 pt-1 border-t border-white/10">
          <span>SEO REACH</span>
          <span>AD LEADS</span>
          <span className="text-[#70C900]">WA BOOKINGS</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectMockup({ project }: { project: ProjectItem }) {
  const { mockupType, badge, accent } = project.visualTheme;
  const hostSlug = project.id.replace(/[^a-z0-9-]/gi, "").toLowerCase();

  return (
    <div className="relative w-full h-full min-h-[220px] sm:min-h-[256px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#071222] via-[#142E50] to-[#0A1A30] p-4 sm:p-5 flex flex-col justify-between border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      {/* Circuit Grid & Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-circuit-grid-dark opacity-75" />
      <div
        className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full blur-[75px] opacity-35"
        style={{ backgroundColor: accent }}
      />

      {/* Top Status Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold tracking-wider text-white">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {badge}
        </span>
        <span className="rounded-full bg-[#70C900]/15 border border-[#70C900]/40 px-2.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold text-[#70C900]">
          ● {project.status}
        </span>
      </div>

      {/* Bespoke Domain-Specific Miniature UI Preview */}
      <div className="relative z-10 my-4 flex items-center justify-center">
        {mockupType === "pos" && <PosMockup hostSlug={hostSlug} />}
        {mockupType === "mobile" && <MobileMockup />}
        {mockupType === "ecommerce" && <EcommerceMockup hostSlug={hostSlug} />}
        {mockupType === "erp" && <ErpMockup />}
        {mockupType === "web" && <Web3DMockup />}
        {mockupType === "marketing" && <MarketingMockup />}
      </div>

      {/* Bottom Capabilities Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 pt-2.5 border-t border-white/10">
        {project.capabilities.map((m) => (
          <div key={m.label}>
            <div className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-bold text-white truncate">
              {m.value}
            </div>
            <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
