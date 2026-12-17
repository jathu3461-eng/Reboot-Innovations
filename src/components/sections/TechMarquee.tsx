const TICKER_ITEMS = [
  "WEBSITE DESIGN & DEVELOPMENT",
  "DIGITAL MARKETING",
  "SMART POS SYSTEMS",
  "ANDROID MOBILE APPS",
  "CUSTOM SOFTWARE",
  "UI/UX DESIGN",
  "BUSINESS AUTOMATION",
  "ERP SOLUTIONS",
  "E-COMMERCE STORES",
  "IT CONSULTING & SUPPORT",
];

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden bg-[#0A192F] border-y border-[#18C8D4]/20 py-4 select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs sm:text-sm font-semibold tracking-[0.18em] text-slate-200">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#70C900] shadow-[0_0_10px_#70C900]" />
          </div>
        ))}
      </div>
    </div>
  );
}
