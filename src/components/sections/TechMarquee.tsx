const TICKER_ITEMS = [
  "WEBSITE DESIGN & 3D DEV",
  "DIGITAL MARKETING",
  "SMART POS SYSTEMS",
  "ANDROID MOBILE APPS",
  "PYTHON & JAVA ENGINEERING",
  "REACT & NEXT.JS",
  "FLUTTER APPS",
  "ERP & BUSINESS AUTOMATION",
  "E-COMMERCE PLATFORMS",
  "UI/UX DESIGN",
  "IT CONSULTING & SUPPORT",
];

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden bg-[#050B18] border-y border-cyan-400/15 py-4 select-none">
      {/* Subtle animated light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-400/12 to-transparent animate-beam-travel"
      />
      <div className="animate-marquee flex items-center gap-9">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-9 whitespace-nowrap"
          >
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm font-semibold tracking-[0.2em] text-slate-300">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-[#70C900] shadow-[0_0_12px_rgba(34,211,238,0.85)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
