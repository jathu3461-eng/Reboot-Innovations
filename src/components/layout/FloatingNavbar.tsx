"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn, getWhatsAppUrl } from "@/lib/utils";

const NAV_LINKS = [
  { id: "home", href: "/#home", route: "/", label: "Home" },
  { id: "about", href: "/#about", route: "/about", label: "About" },
  { id: "services", href: "/#services", route: "/services", label: "Services" },
  { id: "projects", href: "/#projects", route: "/projects", label: "Projects" },
  { id: "contact", href: "/#contact", route: "/contact", label: "Contact" },
];

export function FloatingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (pathname !== "/") return;

      // Scroll-spy across homepage sections so active nav matches scrolled section
      const scrollMarker = window.scrollY + 180;
      let current = "home";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isNavItemActive = (item: (typeof NAV_LINKS)[number]) => {
    if (pathname === "/") {
      return activeSection === item.id;
    }
    return item.route !== "/" && pathname.startsWith(item.route);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "pointer-events-auto mx-auto max-w-6xl rounded-full transition-all duration-500 flex items-center justify-between px-3 sm:px-5",
            scrolled
              ? "py-2 bg-[#030917]/86 backdrop-blur-2xl border border-cyan-400/25 shadow-[0_14px_48px_rgba(0,0,0,0.6),0_0_24px_rgba(34,211,238,0.12)]"
              : "py-2.5 bg-[#071226]/55 backdrop-blur-xl border border-white/12 shadow-[0_10px_34px_rgba(0,0,0,0.35)]"
          )}
        >
          {/* Left: Official Company Logo */}
          <Link
            href="/#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full"
            aria-label="REBOOT INNOVATIONS (PVT) LTD Home"
          >
            <BrandLogo size={38} variant="dark" />
          </Link>

          {/* Center: Unified Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = isNavItemActive(item);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    if (pathname === "/") setActiveSection(item.id);
                  }}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="nav-active-pill absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-500/25 to-violet-500/30 border border-cyan-400/45 shadow-[0_0_18px_rgba(34,211,238,0.25)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#70C900] shadow-[0_0_8px_#70C900]" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Theme Switch */}
          <div className="hidden lg:flex items-center">
            <ThemeToggle />
          </div>

          {/* Mobile Controls: Theme Switch + Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.08] border border-white/15 text-white hover:bg-cyan-400/20 hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Responsive Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#020612]/90 backdrop-blur-2xl px-4 pt-24 pb-6 flex flex-col justify-between overflow-y-auto"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.26 }}
              className="rounded-3xl glass-panel-strong p-4 space-y-1.5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isNavItemActive(item);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      if (pathname === "/") setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between min-h-[52px] px-4 rounded-2xl text-base font-semibold transition-all",
                      isActive
                        ? "bg-gradient-to-r from-blue-600/30 to-cyan-500/20 text-white border border-cyan-400/45"
                        : "text-slate-200 hover:bg-white/[0.05]"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#70C900] shadow-[0_0_8px_#70C900]" />
                      )}
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-cyan-300" />
                  </Link>
                );
              })}

              <Link
                href="/#technologies"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between min-h-[52px] px-4 rounded-2xl text-base font-semibold text-slate-300 hover:bg-white/[0.05] transition-all"
              >
                <span>Technologies</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-300" />
              </Link>
            </motion.div>

            {/* Mobile Drawer Conversion Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="mt-4 rounded-3xl glass-panel-strong border border-cyan-400/30 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-cyan-300">
                <Sparkles className="w-3.5 h-3.5 text-[#70C900]" />
                <span>Reboot Your Digital Future</span>
              </div>
              <p className="text-sm text-slate-300">
                Websites, POS Systems, Android Apps, ERP &amp; Digital Marketing engineered for growth.
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-brand flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#84CC16] text-[#020617] font-bold text-sm"
                >
                  <span>Let&apos;s Build Something</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-brand flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-white/[0.08] border border-white/15 text-white font-semibold text-sm hover:bg-white/[0.14]"
                >
                  <MessageCircle className="w-4 h-4 text-[#70C900]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
