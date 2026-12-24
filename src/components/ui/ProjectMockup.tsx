"use client";

import type { ProjectItem } from "@/data/projects";

export function ProjectMockup({
  project,
  large = false,
}: {
  project: ProjectItem;
  large?: boolean;
}) {
  const { mockupType, badge, accent } = project.visualTheme;

  return (
    <div
      className={`keep-dark group/mockup relative w-full h-full ${
        large ? "min-h-[300px] sm:min-h-[360px]" : "min-h-[250px] sm:min-h-[290px]"
      } rounded-2xl overflow-hidden bg-gradient-to-br from-[#030917] via-[#0B1B36] to-[#060E20] p-5 sm:p-6 flex flex-col justify-between border border-cyan-400/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]`}
    >
      {/* Subtle Circuit Grid & Ambient Volumetric Orbs */}
      <div className="pointer-events-none absolute inset-0 bg-circuit-grid-dark opacity-70" />
      <div
        className="pointer-events-none absolute -top-14 -right-14 w-56 h-56 rounded-full blur-[80px] opacity-35 transition-opacity duration-500 group-hover/mockup:opacity-55"
        style={{ backgroundColor: accent }}
      />
      <div className="pointer-events-none absolute -bottom-16 -left-12 w-52 h-52 rounded-full bg-violet-600/20 blur-[85px]" />

      {/* Top HUD Status Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-semibold tracking-wider text-slate-100">
          <span
            className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor]"
            style={{ backgroundColor: accent, color: accent }}
          />
          {badge}
        </span>
        <span className="rounded-full bg-[#70C900]/15 border border-[#70C900]/40 px-2.5 py-0.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] font-bold text-[#8FE81C]">
          ● {project.status}
        </span>
      </div>

      {/* 3D Perspective Interactive Preview Stage */}
      <div
        className="relative z-10 my-5 flex items-center justify-center transition-transform duration-500 ease-out group-hover/mockup:scale-[1.03]"
        style={{ perspective: "1000px" }}
      >
        {mockupType === "mobile" ? (
          <div className="relative flex items-center justify-center gap-4">
            <div className="w-40 sm:w-44 rounded-[28px] bg-[#040A17] border-2 border-cyan-400/45 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_30px_rgba(34,211,238,0.18)] -rotate-3 group-hover/mockup:rotate-0 transition-transform duration-500">
              <div className="mx-auto w-14 h-1 rounded-full bg-white/20 mb-2.5" />
              <div className="rounded-2xl bg-gradient-to-br from-[#0F2447] to-[#071429] p-3 space-y-2.5 border border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-cyan-300 font-bold">
                    LIVE GPS ROUTE
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
                </div>
                <div className="h-14 rounded-xl bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-violet-500/25 border border-cyan-400/30 p-2 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <div className="flex-1 mx-1.5 h-[2px] bg-gradient-to-r from-cyan-400 to-[#70C900]" />
                    <span className="w-2 h-2 rounded-full bg-[#70C900]" />
                  </div>
                  <div className="h-1.5 w-2/3 rounded bg-white/25" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-8 rounded-lg bg-white/[0.06] border border-white/10 p-1.5">
                    <div className="h-1.5 w-8 rounded bg-cyan-300/60" />
                    <div className="mt-1 h-1.5 w-11 rounded bg-white/25" />
                  </div>
                  <div className="h-8 rounded-lg bg-[#70C900]/20 border border-[#70C900]/35 p-1.5">
                    <div className="h-1.5 w-8 rounded bg-[#70C900]" />
                    <div className="mt-1 h-1.5 w-10 rounded bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md rounded-2xl bg-[#040B1A]/95 border border-cyan-400/30 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_32px_rgba(37,99,235,0.16)] transform group-hover/mockup:-translate-y-1 transition-transform duration-500">
            {/* Browser / App Window Header */}
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              </div>
              <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400 truncate max-w-[210px]">
                {project.client.toLowerCase().replace(/\s+/g, "-")}.reboot.app
              </span>
            </div>

            {/* Dynamic Mockup Grid */}
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-8 rounded-xl bg-gradient-to-br from-[#0F2447]/90 to-[#071429]/95 p-3 border border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                  <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-[#70C900]">
                    SYNCED
                  </span>
                </div>
                <div className="flex items-end gap-2 h-14 pt-2">
                  <div className="flex-1 h-6 rounded-t bg-blue-500/45" />
                  <div className="flex-1 h-9 rounded-t bg-blue-500/80" />
                  <div className="flex-1 h-7 rounded-t bg-cyan-400/75" />
                  <div className="flex-1 h-11 rounded-t bg-cyan-400" />
                  <div className="flex-1 h-10 rounded-t bg-violet-400/90" />
                  <div className="flex-1 h-14 rounded-t bg-gradient-to-t from-cyan-400 to-[#70C900]" />
                </div>
              </div>

              <div className="col-span-4 rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/25 to-violet-500/25 border border-cyan-400/40 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22D3EE]" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/30" />
                  <div className="h-1.5 w-3/4 rounded bg-cyan-400/60" />
                  <div className="h-1.5 w-1/2 rounded bg-violet-400/60" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Verified KPI Impact Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 pt-3 border-t border-white/10">
        {project.impact.map((m) => (
          <div key={m.label}>
            <div className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-bold text-white tabular-nums">
              {m.value}
            </div>
            <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
