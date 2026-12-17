"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn, getWhatsAppUrl } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/technologies", label: "Technologies" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function FloatingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "pointer-events-auto mx-auto max-w-6xl rounded-full transition-all duration-300 flex items-center justify-between px-3 sm:px-5",
            scrolled
              ? "py-2 bg-[#071222]/90 backdrop-blur-2xl border border-[#18C8D4]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_44px_rgba(0,0,0,0.5)]"
              : "py-2.5 bg-[#0D203A]/75 backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_32px_rgba(0,0,0,0.28)]"
          )}
        >
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#70C900] rounded-full"
            aria-label="REBOOT INNOVATIONS Home"
          >
            <BrandLogo size={38} variant="dark" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0799A5]/25 border border-[#18C8D4]/40"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#70C900]" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/8 border border-white/15 text-[#70C900] hover:bg-[#70C900]/15 hover:border-[#70C900]/50 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-5 py-2.5 text-sm font-bold text-[#071222] shadow-[0_0_24px_rgba(112,201,0,0.28)] hover:shadow-[0_0_34px_rgba(112,201,0,0.5)] transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#0799A5]/30 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Floating Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#071222]/80 backdrop-blur-xl px-4 pt-24 pb-6 flex flex-col justify-between overflow-y-auto"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl bg-[#0D203A]/95 border border-[#18C8D4]/25 p-4 shadow-2xl space-y-1.5"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between min-h-[52px] px-4 rounded-2xl text-base font-semibold transition-all",
                      isActive
                        ? "bg-[#0799A5]/25 text-white border border-[#18C8D4]/40"
                        : "text-slate-200 hover:bg-white/5"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#70C900]" />
                      )}
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#18C8D4]" />
                  </Link>
                );
              })}
            </motion.div>

            {/* Mobile Drawer Conversion Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="mt-4 rounded-3xl bg-gradient-to-br from-[#142E50] to-[#071222] border border-[#70C900]/30 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#70C900]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start Your Digital Reboot</span>
              </div>
              <p className="text-sm text-slate-300">
                Websites, POS Systems, Android Apps, ERP & Digital Marketing tailored for your growth.
              </p>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] text-[#071222] font-bold text-sm"
                >
                  <span>Get a Free Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-white/10 border border-white/15 text-white font-semibold text-sm hover:bg-white/15"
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
