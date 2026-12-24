import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, getGmailComposeUrl, getWhatsAppUrl } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Technologies", href: "/#technologies" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    handle: SITE_CONFIG.socialHandle,
    href: SITE_CONFIG.socials.facebook,
    icon: Facebook,
  },
  {
    name: "Instagram",
    handle: SITE_CONFIG.socialHandle,
    href: SITE_CONFIG.socials.instagram,
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    handle: SITE_CONFIG.socialHandle,
    href: SITE_CONFIG.socials.linkedin,
    icon: Linkedin,
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#020611] text-slate-300 border-t border-cyan-400/15 bg-circuit-grid-dark overflow-hidden">
      {/* Animated Top Horizon Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[780px] h-[220px] bg-gradient-to-r from-blue-600/20 via-cyan-500/18 to-violet-600/20 blur-[120px] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* 4-Column Futuristic Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size={48} showLegal variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Transforming ideas into intelligent digital experiences through
              innovation, technology, and creativity — websites, POS systems,
              Android apps, ERP, automation, and digital growth.
            </p>

            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#70C900]/10 border border-[#70C900]/30 px-3.5 py-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#8FE81C]">
              <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
              <span>Available for New Projects</span>
            </div>

            {/* Social Media Icon Row */}
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  title={`${social.name} — ${social.handle}`}
                  className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/15 hover:border-cyan-400/70 hover:bg-cyan-400/15 text-slate-200 hover:text-cyan-300 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#70C900]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Existing Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#70C900] hover:text-cyan-300 transition-colors pt-1"
                >
                  <span>View All 10 Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-5">
              Contact Info
            </h3>
            <a
              href={getGmailComposeUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-sm hover:border-cyan-400/50 hover:bg-white/[0.07] transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="truncate text-slate-200 group-hover:text-white">
                {SITE_CONFIG.email}
              </span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl bg-[#70C900]/10 border border-[#70C900]/30 p-3 text-sm hover:border-[#70C900]/65 hover:bg-[#70C900]/18 transition-all"
            >
              <Phone className="w-4 h-4 text-[#8FE81C] shrink-0" />
              <div className="min-w-0">
                <div className="text-white font-semibold">{SITE_CONFIG.phone}</div>
                <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#8FE81C]">
                  Tap to chat on WhatsApp
                </div>
              </div>
            </a>
            <a
              href={SITE_CONFIG.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-sm hover:border-violet-400/55 hover:bg-white/[0.07] transition-all"
            >
              <MapPin className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
              <span className="text-slate-300 group-hover:text-white text-xs leading-relaxed">
                {SITE_CONFIG.location}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-slate-400">
            We Reboot The Future • Engineered for Performance
          </p>
        </div>
      </div>
    </footer>
  );
}
