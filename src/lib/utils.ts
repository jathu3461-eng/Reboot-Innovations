import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_CONFIG = {
  name: "REBOOT INNOVATIONS (PVT) LTD",
  brandName: "REBOOT INNOVATIONS",
  shortName: "REBOOT",
  tagline:
    "Transforming ideas into intelligent digital experiences through innovation, technology, and creativity.",
  description:
    "REBOOT INNOVATIONS (PVT) LTD — Futuristic technology engineering studio specializing in Website Design & Development, Digital Marketing, POS Systems, Android Mobile Apps, Custom Software, UI/UX, Business Automation, ERP, E-commerce, and IT Consulting.",
  email: "innovationsreboot@gmail.com",
  phone: "070 400 2027",
  whatsappNumber: "94704002027",
  whatsappMessage:
    "Hi REBOOT INNOVATIONS, I would like to discuss a project with your team.",
  location: "Oodakarai Road, Chankanai, Jaffna.",
  locationUrl: "https://maps.app.goo.gl/HmC2vAwNqMUp5wam7",
  socialHandle: "rebootinnovations",
  socials: {
    instagram:
      "https://www.instagram.com/rebootinnovations?jplx=MXBueTJ1ZWNpMW1leg==",
    facebook: "https://www.facebook.com/profile.php?id=61597429476452",
    linkedin: "https://www.linkedin.com/in/reboot-innovations-27a4a2456/",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}

export function getGmailComposeUrl(subject?: string, body?: string) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: SITE_CONFIG.email,
    su: subject || "Project Inquiry — REBOOT INNOVATIONS (PVT) LTD",
  });
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
