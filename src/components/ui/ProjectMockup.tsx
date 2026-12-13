"use client";

import type { ProjectItem } from "@/data/projects";

export function ProjectMockup({ project }: { project: ProjectItem }) {
  const { mockupType, badge, accent } = project.visualTheme;

  return (
    <div className="relative w-full h-full min-h-[240px] sm:min-h-[290px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#071222] via-[#142E50] to-[#0B1C33] p-5 flex flex-col justify-between border border-white/10">
      {/* Circuit Grid & Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-circuit-grid-dark opacity-75" />
      <div
        className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] opacity-35"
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

      {/* Stylized 3D-Feeling Device Preview */}
      <div className="relative z-10 my-4 flex items-center justify-center">
        {mockupType === "mobile" ? (
          <div className="w-36 sm:w-40 rounded-[26px] bg-[#071222] border-2 border-[#18C8D4]/45 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transform -rotate-2">
            <div className="mx-auto w-12 h-1 rounded-full bg-white/20 mb-2.5" />
            <div className="rounded-2xl bg-gradient-to-br from-[#142E50] to-[#0D203A] p-3 space-y-2 border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-[family-name:var(--font-jetbrains-mono)] text-[#70C900]">
                  LIVE GPS
                </span>
                <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
              </div>
              <div className="h-12 rounded-xl bg-[#0799A5]/20 border border-[#18C8D4]/30 flex items-center justify-center">
                <div className="w-16 h-1 bg-gradient-to-r from-[#0799A5] to-[#70C900] rounded-full" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-7 rounded-lg bg-white/8" />
                <div className="h-7 rounded-lg bg-[#70C900]/25" />
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-sm rounded-2xl bg-[#071222]/95 border border-[#18C8D4]/35 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#70C900]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#18C8D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="ml-2 text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-slate-400 truncate">
                {project.client.toLowerCase().replace(/\s+/g, "-")}.reboot.app
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2 rounded-xl bg-gradient-to-br from-[#142E50] to-[#0D203A] p-3 border border-white/10 space-y-2">
                <div className="h-2 w-20 rounded bg-[#18C8D4]/60" />
                <div className="flex items-end gap-1.5 h-12 pt-2">
                  <div className="w-3 h-5 rounded-t bg-[#0799A5]/60" />
                  <div className="w-3 h-8 rounded-t bg-[#0799A5]" />
                  <div className="w-3 h-6 rounded-t bg-[#18C8D4]" />
                  <div className="w-3 h-10 rounded-t bg-[#70C900]" />
                  <div className="w-3 h-12 rounded-t bg-[#70C900]" />
                </div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-lg bg-[#70C900]/20 border border-[#70C900]/40" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-white/30" />
                  <div className="h-1.5 w-2/3 rounded bg-[#18C8D4]/60" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom KPI Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
        {project.impact.map((m) => (
          <div key={m.label}>
            <div className="font-[family-name:var(--font-space-grotesk)] text-xs sm:text-sm font-bold text-white">
              {m.value}
            </div>
            <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
