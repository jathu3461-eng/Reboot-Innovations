import type { Metadata } from "next";
import { ProjectsView } from "@/components/pages/ProjectsView";

export const metadata: Metadata = {
  title: "Solutions & Reference Architectures",
  description:
    "Explore customizable POS suites, Android delivery & field apps, omnichannel e-commerce platforms, enterprise ERP hubs, corporate websites, and digital growth systems by REBOOT INNOVATIONS.",
  openGraph: {
    title: "Solutions & Work | REBOOT INNOVATIONS",
    description:
      "Ready-to-customize POS, Android apps, e-commerce, ERP, and modern web architectures engineered for business growth.",
  },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
