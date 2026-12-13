import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_CONFIG = {
  name: "REBOOT INNOVATIONS",
  shortName: "REBOOT",
  tagline: "Rebooting Ideas Into Intelligent Digital Reality",
  description:
    "Premium technology company specializing in Website Design & Development, Digital Marketing, POS Systems, Android Mobile Apps, Custom Software, UI/UX, Business Automation, ERP, E-commerce, and IT Consulting.",
  email: "hello@rebootinnovations.com",
  phone: "+94 77 123 4567",
  whatsappNumber: "94771234567",
  whatsappMessage:
    "Hi REBOOT INNOVATIONS, I would like to discuss a project with your team.",
  location: "Colombo, Sri Lanka — Serving Clients Worldwide",
  hours: "Mon – Sat, 9:00 AM – 7:00 PM (IST)",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
