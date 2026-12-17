import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a free quotation or chat directly on WhatsApp with REBOOT INNOVATIONS for websites, POS systems, Android mobile apps, ERP, and digital marketing.",
  openGraph: {
    title: "Contact & Request a Quote | REBOOT INNOVATIONS",
    description:
      "Get a clear project proposal and timeline within 24 hours from REBOOT INNOVATIONS.",
  },
};

export default function ContactPage() {
  return <ContactView />;
}
