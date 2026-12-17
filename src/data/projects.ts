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
  industry: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: "Solution Blueprint" | "Ready to Customize" | "Reference Architecture";
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  capabilities: { label: string; value: string }[];
  highlights: string[];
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
    title: "Multi-Branch Cloud POS Suite",
    industry: "Retail, Supermarkets & Pharmacies",
    category: "POS & ERP",
    year: "2026",
    status: "Ready to Customize",
    tagline:
      "Touchscreen Point of Sale engineered for rapid barcode checkout and real-time multi-branch inventory sync.",
    description:
      "An offline-resilient Point of Sale solution designed for supermarkets, restaurants, and retail chains—combining instant billing, thermal receipt printing, and live profit dashboards.",
    challenge:
      "Growing retail shops often struggle with slow legacy billing software, stock mismatches across outlets, and disrupted checkouts during internet drops.",
    solution:
      "We deliver an offline-first POS terminal with instant barcode lookup, cashier shift audits, automated stock alerts, and background cloud synchronization.",
    capabilities: [
      { label: "Checkout Mode", value: "Offline + Cloud" },
      { label: "Hardware", value: "Barcode & Print" },
      { label: "Scalability", value: "Multi-Branch" },
    ],
    highlights: ["Offline Billing", "Barcode & Thermal Print", "Multi-Branch Sync", "Profit Reports"],
    visualTheme: {
      primary: "#0D203A",
      accent: "#0799A5",
      badge: "POS TERMINAL SUITE",
      mockupType: "pos",
    },
  },
  {
    id: "swiftdrop-android",
    title: "On-Demand Delivery & Field Android App",
    industry: "Logistics, Couriers & Service Teams",
    category: "Android Apps",
    year: "2026",
    status: "Solution Blueprint",
    tagline:
      "Dual customer & rider Android application with live GPS tracking, push notifications, and digital proof of delivery.",
    description:
      "A smooth Android mobile app connecting customers, dispatchers, and field agents with real-time map routing, automated WhatsApp status alerts, and cash/card settlement.",
    challenge:
      "Manual phone bookings and missing live tracking increase support workload and frustrate customers waiting for deliveries or field visits.",
    solution:
      "We build a fast, reliable Android suite with GPS telemetry, offline route caching, rider dashboards, and complete Google Play Store publishing.",
    capabilities: [
      { label: "Experience", value: "Smooth & Fast" },
      { label: "Tracking", value: "Live GPS + Push" },
      { label: "Delivery", value: "Play Store Ready" },
    ],
    highlights: ["Live GPS Map", "Customer & Rider Apps", "Push Alerts", "Digital POD"],
    visualTheme: {
      primary: "#071222",
      accent: "#70C900",
      badge: "ANDROID MOBILE APP",
      mockupType: "mobile",
    },
  },
  {
    id: "velora-commerce",
    title: "Omnichannel E-Commerce Storefront",
    industry: "Retail, Fashion & Electronics",
    category: "E-Commerce",
    year: "2026",
    status: "Ready to Customize",
    tagline:
      "Mobile-first online storefront synced with warehouse/POS stock and streamlined 2-step checkout.",
    description:
      "A high-speed online store tailored for mobile shoppers—supporting local & international payment gateways, instant product filtering, and automated WhatsApp order updates.",
    challenge:
      "Generic template stores load slowly on mobile networks, create checkout friction, and frequently oversell items when online stock isn't synced with physical stores.",
    solution:
      "We build a fast, mobile-first online storefront with real-time inventory sync, SEO-rich product pages, and abandoned-cart recovery flows.",
    capabilities: [
      { label: "Checkout", value: "2-Step Mobile" },
      { label: "Inventory", value: "Live POS Sync" },
      { label: "Payments", value: "Local & Global" },
    ],
    highlights: ["Live POS Stock Sync", "Mobile Checkout", "Local Payments", "Order Tracking"],
    visualTheme: {
      primary: "#142E50",
      accent: "#18C8D4",
      badge: "E-COMMERCE ENGINE",
      mockupType: "ecommerce",
    },
  },
  {
    id: "coreflow-erp",
    title: "Unified Business ERP & Operations Hub",
    industry: "Distributors, Clinics & SMEs",
    category: "POS & ERP",
    year: "2026",
    status: "Reference Architecture",
    tagline:
      "Centralized Finance, HR, Payroll, Procurement & Inventory ERP tailored around your exact approval workflows.",
    description:
      "A modular cloud business management platform that replaces fragmented spreadsheets with automated invoicing, role-based access control, and real-time executive KPI visibility.",
    challenge:
      "Disconnected spreadsheets across accounting, HR, and warehouses slow down monthly closing and introduce costly manual entry errors.",
    solution:
      "We deliver a custom cloud ERP tailored to your department workflows, complete with automated tax summaries, audit logs, and scheduled cloud backups.",
    capabilities: [
      { label: "Modules", value: "Finance, HR, Stock" },
      { label: "Security", value: "Role-Based Access" },
      { label: "Reporting", value: "Live Executive KPI" },
    ],
    highlights: ["Finance & Payroll", "Inventory Control", "Approval Workflows", "Cloud Backups"],
    visualTheme: {
      primary: "#0B1B33",
      accent: "#70C900",
      badge: "ENTERPRISE ERP",
      mockupType: "erp",
    },
  },
  {
    id: "solaris-corporate",
    title: "High-Conversion Corporate Flagship Website",
    industry: "B2B Brands, Tech & Energy",
    category: "Websites",
    year: "2026",
    status: "Solution Blueprint",
    tagline:
      "Modern corporate web presence engineered for sub-second speed, high Google SEO, and instant lead capture.",
    description:
      "A high-impact corporate website featuring crisp visual design, smart service quotation funnels, and direct WhatsApp & email lead routing.",
    challenge:
      "Static template websites fail to differentiate ambitious brands or convert mobile visitors into qualified quotation inquiries.",
    solution:
      "We combine conversion-focused design, lightning-fast mobile speed, technical Google SEO, and frictionless multi-channel lead capture.",
    capabilities: [
      { label: "Speed", value: "Instant Load" },
      { label: "Visibility", value: "Google SEO Ready" },
      { label: "Conversion", value: "Smart Quote + WA" },
    ],
    highlights: ["Mobile-First Design", "Google SEO", "Smart Quote Form", "WhatsApp Routing"],
    visualTheme: {
      primary: "#071222",
      accent: "#0799A5",
      badge: "CORPORATE WEB HUB",
      mockupType: "web",
    },
  },
  {
    id: "growpulse-marketing",
    title: "Full-Funnel Digital Growth & Automation",
    industry: "Clinics, Hospitality & Local SMEs",
    category: "Digital Marketing",
    year: "2026",
    status: "Ready to Customize",
    tagline:
      "Integrated SEO, Meta/Google Ad funnels, conversion tracking, and automated WhatsApp lead follow-up.",
    description:
      "A measurable growth system combining fast campaign landing pages, hyper-local SEO, precision Meta & Google Ads, and automated CRM/WhatsApp booking workflows.",
    challenge:
      "Businesses often waste ad spend driving traffic to slow pages with no conversion tracking or timely lead follow-up.",
    solution:
      "We pair full conversion analytics with high-converting landing pages and instant WhatsApp lead routing so every ad rupee is accounted for.",
    capabilities: [
      { label: "Acquisition", value: "SEO + Meta + Google" },
      { label: "Tracking", value: "Live ROI Analytics" },
      { label: "Follow-Up", value: "WhatsApp Automation" },
    ],
    highlights: ["Local & Global SEO", "Google Ads", "Meta Ads", "Lead Automation"],
    visualTheme: {
      primary: "#0D203A",
      accent: "#70C900",
      badge: "GROWTH CAMPAIGN",
      mockupType: "marketing",
    },
  },
];
