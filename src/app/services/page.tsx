import type { Metadata } from "next";
import { ServicesView } from "@/components/pages/ServicesView";

export const metadata: Metadata = {
  title: "Services — Websites, POS, Android Apps, ERP & Digital Marketing",
  description:
    "Explore all 10 specialized technology services by REBOOT INNOVATIONS: Website Design & Development, Digital Marketing, POS Systems, Android Apps, Custom Software, UI/UX, Automation, ERP, E-Commerce, and IT Support.",
  openGraph: {
    title: "Services | REBOOT INNOVATIONS",
    description:
      "End-to-end websites, POS systems, Android mobile apps, ERP, e-commerce, and digital marketing built for modern businesses.",
  },
};

export default function ServicesPage() {
  return <ServicesView />;
}
