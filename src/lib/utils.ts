import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rebootinnovations.com"
).replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "REBOOT INNOVATIONS",
  shortName: "REBOOT",
  url: siteUrl,
  tagline: "Rebooting Ideas Into Intelligent Digital Reality",
  description:
    "Full-spectrum technology startup engineering high-converting Websites, Digital Marketing, POS Systems, Android Mobile Apps, Custom Software, UI/UX, Business Automation, ERP, E-commerce, and IT Consulting.",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@rebootinnovations.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+94 70 400 2026",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94704002026",
  whatsappMessage:
    "Hi REBOOT INNOVATIONS, I would like to discuss a project with your team.",
  location: "Colombo, Sri Lanka — Serving Clients Worldwide",
  hours: "Mon – Sat, 9:00 AM – 7:00 PM (IST)",
  socials: [
    {
      name: "LinkedIn",
      href:
        process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ||
        "https://linkedin.com/company/reboot-innovations",
    },
    {
      name: "Facebook",
      href:
        process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ||
        "https://facebook.com/rebootinnovations",
    },
    {
      name: "Instagram",
      href:
        process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ||
        "https://instagram.com/rebootinnovations",
    },
    {
      name: "GitHub",
      href:
        process.env.NEXT_PUBLIC_SOCIAL_GITHUB ||
        "https://github.com/reboot-innovations",
    },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
