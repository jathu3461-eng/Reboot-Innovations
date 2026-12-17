import type { Metadata } from "next";
import { TechnologiesView } from "@/components/pages/TechnologiesView";

export const metadata: Metadata = {
  title: "Technologies — Python, Java, JavaScript, React, Flutter & Cloud",
  description:
    "Inspect the modern engineering stack powering REBOOT INNOVATIONS: Python, Java, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Flutter, Kotlin, Node.js, and PostgreSQL.",
  openGraph: {
    title: "Engineering Stack | REBOOT INNOVATIONS",
    description:
      "Interactive showcase of the languages, frameworks, and cloud infrastructure we engineer with.",
  },
};

export default function TechnologiesPage() {
  return <TechnologiesView />;
}
