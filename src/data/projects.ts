export type ProjectCategory =
  | "All"
  | "POS & ERP"
  | "Android Apps"
  | "Websites"
  | "E-Commerce"
  | "Digital Marketing";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: "Live" | "Deployed" | "Case Study";
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  impact: { label: string; value: string }[];
  technologies: string[];
  liveUrl?: string;
  visualTheme: {
    primary: string;
    accent: string;
    badge: string;
    mockupType: "pos" | "mobile" | "web" | "erp" | "ecommerce" | "marketing";
  };
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "POS & ERP",
  "Android Apps",
  "Websites",
  "E-Commerce",
  "Digital Marketing",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "reboot-pos-cloud",
    title: "NexaMart Multi-Branch POS",
    client: "NexaMart Retail Chain",
    category: "POS & ERP",
    year: "2026",
    status: "Deployed",
    tagline: "Zero-downtime touchscreen POS syncing 14 retail branches in real time.",
    description:
      "A lightning-fast retail Point of Sale and cloud inventory suite built with offline resilience, instant barcode billing, and live executive analytics.",
    challenge:
      "The client struggled with slow legacy billing software, stock mismatches across branches, and lost sales whenever internet connectivity dropped.",
    solution:
      "We engineered an offline-first POS terminal with sub-second barcode lookup, automated thermal receipt printing, and background cloud synchronization.",
    impact: [
      { label: "Checkout Speed", value: "3.2× Faster" },
      { label: "Branches Synced", value: "14 Live" },
      { label: "Stock Accuracy", value: "99.8%" },
    ],
    technologies: ["Java", "React", "PostgreSQL", "Node.js"],
    liveUrl: "https://rebootinnovations.com",
    visualTheme: {
      primary: "#0D203A",
      accent: "#0799A5",
      badge: "POS TERMINAL v4.2",
      mockupType: "pos",
    },
  },
  {
    id: "swiftdrop-android",
    title: "SwiftDrop Express Android App",
    client: "SwiftDrop Logistics",
    category: "Android Apps",
    year: "2026",
    status: "Live",
    tagline: "Real-time parcel booking, live GPS courier tracking & digital POD.",
    description:
      "A sleek Flutter & Android application connecting customers and delivery riders with live map routing, push alerts, and instant cash/card settlement.",
    challenge:
      "Manual phone bookings and lack of live parcel tracking caused high support call volumes and delayed last-mile deliveries.",
    solution:
      "Built a dual Customer + Rider Android suite with live GPS telemetry, automated WhatsApp status updates, and offline route caching.",
    impact: [
      { label: "Active Android Users", value: "18,000+" },
      { label: "Support Calls", value: "-64%" },
      { label: "Play Store Rating", value: "4.9 ★" },
    ],
    technologies: ["Flutter", "Python", "Firebase", "Kotlin"],
    liveUrl: "https://rebootinnovations.com",
    visualTheme: {
      primary: "#071222",
      accent: "#70C900",
      badge: "ANDROID APP • 60FPS",
      mockupType: "mobile",
    },
  },
  {
    id: "velora-commerce",
    title: "Veltro Electronics E-Commerce",
    client: "Veltro Smart Living",
    category: "E-Commerce",
    year: "2026",
    status: "Live",
    tagline: "Mobile-first storefront with live POS stock sync and 1-tap checkout.",
    description:
      "A high-converting Next.js e-commerce platform connected directly to warehouse inventory, complete with local payment gateways and instant order tracking.",
    challenge:
      "Their previous website loaded slowly on mobile phones and frequently oversold out-of-stock electronics during flash sales.",
    solution:
      "Rebuilt the entire storefront with Next.js, instant Algolia-style filtering, real-time POS stock hooks, and a 2-step mobile checkout.",
    impact: [
      { label: "Mobile Conversion", value: "+142%" },
      { label: "Page Load Time", value: "0.9s" },
      { label: "Monthly Orders", value: "3,400+" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://rebootinnovations.com",
    visualTheme: {
      primary: "#142E50",
      accent: "#18C8D4",
      badge: "E-COMMERCE ENGINE",
      mockupType: "ecommerce",
    },
  },
  {
    id: "coreflow-erp",
    title: "ApexGrid Enterprise ERP",
    client: "ApexGrid Distributors",
    category: "POS & ERP",
    year: "2025",
    status: "Deployed",
    tagline: "Unified Finance, HR, Payroll & Warehouse ERP for 200+ staff.",
    description:
      "A custom business management platform replacing 6 disconnected spreadsheets with automated invoicing, approval flows, and real-time profit dashboards.",
    challenge:
      "Monthly financial closing took 11 days due to fragmented accounting, HR, and warehouse tools.",
    solution:
      "Delivered a modular cloud ERP in Python & React with role-based permissions, automated tax summaries, and WhatsApp approval alerts.",
    impact: [
      { label: "Closing Time", value: "11d → 1d" },
      { label: "Manual Errors", value: "-92%" },
      { label: "Hours Saved / Wk", value: "120+ hrs" },
    ],
    technologies: ["Python", "React", "PostgreSQL", "JavaScript"],
    visualTheme: {
      primary: "#0B1B33",
      accent: "#70C900",
      badge: "ENTERPRISE ERP",
      mockupType: "erp",
    },
  },
  {
    id: "solaris-corporate",
    title: "Solaris Energy 3D Corporate Hub",
    client: "Solaris Renewables",
    category: "Websites",
    year: "2026",
    status: "Live",
    tagline: "Interactive 3D corporate website with live solar savings calculator.",
    description:
      "A futuristic corporate web presence featuring interactive 3D visuals, instant WhatsApp quote routing, and top-ranking regional SEO architecture.",
    challenge:
      "The company needed a standout digital flagship that communicated engineering authority and generated qualified commercial leads.",
    solution:
      "Crafted a high-speed Next.js + Three.js web experience with an interactive estimator and automated CRM lead capture.",
    impact: [
      { label: "Qualified Leads", value: "3.8× Growth" },
      { label: "Lighthouse SEO", value: "100 / 100" },
      { label: "Avg. Session", value: "3m 45s" },
    ],
    technologies: ["Next.js", "Three.js", "React", "TypeScript"],
    liveUrl: "https://rebootinnovations.com",
    visualTheme: {
      primary: "#071222",
      accent: "#0799A5",
      badge: "3D WEB EXPERIENCE",
      mockupType: "web",
    },
  },
  {
    id: "growpulse-marketing",
    title: "AuraMed 360° Digital Growth",
    client: "AuraMed Clinics",
    category: "Digital Marketing",
    year: "2026",
    status: "Case Study",
    tagline: "Full-funnel SEO, Meta/Google Ads & WhatsApp booking automation.",
    description:
      "Combined technical SEO, targeted social ad funnels, and automated WhatsApp appointment reminders to scale patient bookings across 4 clinics.",
    challenge:
      "High cost-per-lead on social ads and low organic search visibility against established competitors.",
    solution:
      "Rebuilt landing pages for speed, launched hyper-local SEO + precision ad funnels, and wired instant WhatsApp booking flows.",
    impact: [
      { label: "Return on Ad Spend", value: "5.4× ROAS" },
      { label: "Organic Traffic", value: "+285%" },
      { label: "Cost Per Lead", value: "-48%" },
    ],
    technologies: ["SEO", "Google Ads", "Meta Ads", "Automation"],
    visualTheme: {
      primary: "#0D203A",
      accent: "#70C900",
      badge: "GROWTH CAMPAIGN",
      mockupType: "marketing",
    },
  },
];
