export type TechCategory =
  | "All"
  | "Core Languages"
  | "Frontend & 3D"
  | "Mobile (Android)"
  | "Backend & Cloud"
  | "Growth & Data";

export interface TechItem {
  id: string;
  name: string;
  shortCode: string;
  category: Exclude<TechCategory, "All">;
  featured3D: boolean;
  accentHex: string;
  role: string;
  summary: string;
  usedFor: string[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  "All",
  "Core Languages",
  "Frontend & 3D",
  "Mobile (Android)",
  "Backend & Cloud",
  "Growth & Data",
];

export const TECHNOLOGIES: TechItem[] = [
  {
    id: "python",
    name: "Python",
    shortCode: "PY",
    category: "Core Languages",
    featured3D: true,
    accentHex: "#70C900",
    role: "Automation, AI & Backend APIs",
    summary:
      "Powers our intelligent business automation pipelines, high-speed FastAPI/Django backends, and analytics engines.",
    usedFor: ["Business Automation", "Custom Software", "ERP Backends"],
  },
  {
    id: "java",
    name: "Java",
    shortCode: "JV",
    category: "Core Languages",
    featured3D: true,
    accentHex: "#0799A5",
    role: "Enterprise ERP, POS & Android",
    summary:
      "Rock-solid performance for mission-critical ERP modules, multi-branch POS backends, and native Android applications.",
    usedFor: ["POS Systems", "ERP Solutions", "Android Apps"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortCode: "JS",
    category: "Core Languages",
    featured3D: true,
    accentHex: "#70C900",
    role: "Full-Stack Interactive Web",
    summary:
      "The core engine driving responsive web applications, real-time dashboards, and smooth browser-based 3D experiences.",
    usedFor: ["Web Development", "E-Commerce", "Interactive UI"],
  },
  {
    id: "react",
    name: "React",
    shortCode: "RE",
    category: "Frontend & 3D",
    featured3D: true,
    accentHex: "#18C8D4",
    role: "Modern Web UI & 3D Interfaces",
    summary:
      "Enables modular, ultra-responsive interfaces, interactive POS web terminals, and React Three Fiber 3D showcases.",
    usedFor: ["Corporate Websites", "SaaS Dashboards", "3D Web Apps"],
  },
  {
    id: "flutter",
    name: "Flutter",
    shortCode: "FL",
    category: "Mobile (Android)",
    featured3D: true,
    accentHex: "#0799A5",
    role: "High-Speed Android & Cross-Platform Apps",
    summary:
      "Delivers 60fps native-compiled Android apps with expressive custom UI, offline sync, and rapid time-to-market.",
    usedFor: ["Android Mobile Apps", "Delivery Apps", "Customer Portals"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortCode: "NX",
    category: "Frontend & 3D",
    featured3D: false,
    accentHex: "#18C8D4",
    role: "SEO-First Full-Stack Framework",
    summary:
      "Server-rendered React applications delivering instant page loads, top Google rankings, and rock-solid scalability.",
    usedFor: ["Corporate Websites", "E-Commerce", "Web Portals"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    shortCode: "TS",
    category: "Core Languages",
    featured3D: false,
    accentHex: "#0799A5",
    role: "Type-Safe Engineering",
    summary:
      "Ensures bug-resistant, maintainable enterprise codebases across frontend, backend, and mobile integrations.",
    usedFor: ["Custom Software", "ERP Systems", "Web Apps"],
  },
  {
    id: "threejs",
    name: "Three.js & WebGL",
    shortCode: "3D",
    category: "Frontend & 3D",
    featured3D: false,
    accentHex: "#70C900",
    role: "Spatial 3D Web Experiences",
    summary:
      "GPU-accelerated 3D scenes, floating brand visuals, and interactive product showcases tuned for desktop and mobile.",
    usedFor: ["3D Brand Sites", "Interactive Showcases", "UI/UX"],
  },
  {
    id: "kotlin",
    name: "Kotlin",
    shortCode: "KT",
    category: "Mobile (Android)",
    featured3D: false,
    accentHex: "#70C900",
    role: "Modern Native Android",
    summary:
      "Google's preferred language for modern Android hardware integrations including Bluetooth printers and barcode scanners.",
    usedFor: ["Android Mobile Apps", "Mobile POS", "Field Apps"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    shortCode: "ND",
    category: "Backend & Cloud",
    featured3D: false,
    accentHex: "#70C900",
    role: "Real-Time APIs & Microservices",
    summary:
      "Event-driven backend services for live order tracking, WhatsApp automation webhooks, and instant POS sync.",
    usedFor: ["Real-Time POS", "Automation", "E-Commerce APIs"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL & Cloud",
    shortCode: "DB",
    category: "Backend & Cloud",
    featured3D: false,
    accentHex: "#0799A5",
    role: "Enterprise Data Integrity",
    summary:
      "ACID-compliant relational databases paired with automated cloud backups for financial, ERP, and inventory accuracy.",
    usedFor: ["ERP Systems", "POS Cloud", "Custom Software"],
  },
  {
    id: "growth-stack",
    name: "Meta, Google & SEO Suite",
    shortCode: "DM",
    category: "Growth & Data",
    featured3D: false,
    accentHex: "#70C900",
    role: "Performance Marketing & Analytics",
    summary:
      "GA4, Tag Manager, Meta Pixel, and Search Console engineering to measure every click, lead, and conversion.",
    usedFor: ["Digital Marketing", "SEO", "Conversion Optimization"],
  },
];
