import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/utils";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Technologies", href: "/technologies" },
  { label: "Solutions & Work", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];

const CORE_SERVICES = [
  { label: "Website Design & Development", href: "/services#website-design-development" },
  { label: "Digital Marketing", href: "/services#digital-marketing" },
  { label: "POS Systems", href: "/services#pos-systems" },
  { label: "Android Mobile Apps", href: "/services#android-mobile-apps" },
  { label: "ERP & Business Automation", href: "/services#erp-business-management" },
  { label: "E-Commerce & Custom Software", href: "/services#ecommerce-development" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#071222] text-slate-300 border-t border-[#18C8D4]/15 bg-circuit-grid-dark overflow-hidden">
      {/* Subtle Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] bg-[#0799A5]/12 blur-[120px] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Conversion Banner */}
        <div className="rounded-3xl glass-dark p-6 sm:p-8 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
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
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-6 py-3.5 text-sm font-bold text-[#071222] hover:shadow-[0_0_28px_rgba(112,201,0,0.45)] transition-all"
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

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo size={46} variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed">
              Future-ready digital engineering for ambitious businesses — from high-converting websites and Android apps to POS systems, ERP, and growth marketing.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#70C900]/10 border border-[#70C900]/30 px-3.5 py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#70C900]">
              <span className="w-2 h-2 rounded-full bg-[#70C900]" />
              <span>Available for New Projects</span>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-[#18C8D4]/50 hover:text-white transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-widest text-[#18C8D4] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#70C900] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-widest text-[#18C8D4] mb-4">
              Core Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CORE_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-[#70C900] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Cards */}
          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-widest text-[#18C8D4] mb-4">
              Get in Touch
            </h3>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-3 text-sm hover:border-[#18C8D4]/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#18C8D4] shrink-0" />
              <span className="truncate text-slate-200">{SITE_CONFIG.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-3 text-sm hover:border-[#70C900]/40 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#70C900] shrink-0" />
              <span className="text-slate-200">{SITE_CONFIG.phone}</span>
            </a>
            <div className="flex items-start gap-3 rounded-2xl bg-white/5 border border-white/10 p-3 text-sm">
              <MapPin className="w-4 h-4 text-[#18C8D4] shrink-0 mt-0.5" />
              <span className="text-slate-300 text-xs leading-relaxed">
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="hover:text-[#70C900] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#70C900] transition-colors"
            >
              Terms of Service
            </Link>
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-slate-500">
              Colombo, Sri Lanka • Global Delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
