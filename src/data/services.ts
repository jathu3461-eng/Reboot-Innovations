export type ServiceCategory =
  | "All"
  | "Web & E-Commerce"
  | "Apps & Software"
  | "Business Systems"
  | "Growth & Support";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, "All">;
  tagline: string;
  description: string;
  features: string[];
  idealFor: string[];
  accent: "teal" | "lime" | "navy";
  iconName:
    | "Globe"
    | "TrendingUp"
    | "MonitorSmartphone"
    | "Smartphone"
    | "Code2"
    | "Layers"
    | "Workflow"
    | "Network"
    | "ShoppingBag"
    | "ShieldCheck";
  featured: boolean;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "Web & E-Commerce",
  "Apps & Software",
  "Business Systems",
  "Growth & Support",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "website-design-development",
    slug: "website-design-development",
    number: "01",
    title: "Website Design & Development",
    shortTitle: "Web Development",
    category: "Web & E-Commerce",
    tagline: "Futuristic, blazing-fast websites engineered to convert.",
    description:
      "We craft high-impact corporate websites, modern interactive web experiences, and conversion-focused landing pages built for desktop and mobile perfection.",
    features: [
      "Modern interactive UI & smooth micro-animations",
      "Mobile-first responsive architecture",
      "Technical SEO & Core Web Vitals optimization",
      "Modern Next.js, React & CMS integration",
    ],
    idealFor: ["Corporate Brands", "Startups", "Service Businesses"],
    accent: "teal",
    iconName: "Globe",
    featured: true,
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    number: "02",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Growth & Support",
    tagline: "Data-driven growth engines that turn attention into revenue.",
    description:
      "Full-funnel digital marketing campaigns combining SEO, Meta & Google Ads, social media growth, and conversion tracking to scale your brand consistently.",
    features: [
      "Search Engine Optimization (Local & Global SEO)",
      "High-ROI Meta, Instagram & Google Ad campaigns",
      "Brand content strategy & social media management",
      "Live analytics dashboards & lead-funnel tuning",
    ],
    idealFor: ["Retail Brands", "E-Commerce", "Local & Regional SMEs"],
    accent: "lime",
    iconName: "TrendingUp",
    featured: true,
  },
  {
    id: "pos-systems",
    slug: "pos-systems",
    number: "03",
    title: "POS (Point of Sale) Systems",
    shortTitle: "POS Systems",
    category: "Business Systems",
    tagline: "Fast, reliable billing & real-time inventory control.",
    description:
      "Modern touchscreen Point of Sale solutions tailored for supermarkets, restaurants, pharmacies, and multi-branch retail—working smoothly online and offline.",
    features: [
      "Lightning-fast barcode & thermal receipt printing",
      "Real-time stock alerts & supplier management",
      "Multi-branch cloud sync & cashier shift logs",
      "Daily profit, tax & sales performance reports",
    ],
    idealFor: ["Retail Shops", "Restaurants & Cafes", "Pharmacies"],
    accent: "teal",
    iconName: "MonitorSmartphone",
    featured: true,
  },
  {
    id: "android-mobile-apps",
    slug: "android-mobile-apps",
    number: "04",
    title: "Android Mobile Application Development",
    shortTitle: "Android Mobile Apps",
    category: "Apps & Software",
    tagline: "Smooth, native-grade Android apps built for everyday users.",
    description:
      "From on-demand delivery and booking apps to field-sales and loyalty apps, we engineer fast, secure Android applications using Java, Kotlin, and Flutter.",
    features: [
      "Native Android (Java/Kotlin) & Flutter builds",
      "Offline-first sync & real-time push notifications",
      "Secure payment, GPS & API integrations",
      "End-to-end Google Play Store publishing",
    ],
    idealFor: ["Startups", "Delivery & Logistics", "Customer Loyalty"],
    accent: "lime",
    iconName: "Smartphone",
    featured: true,
  },
  {
    id: "custom-software",
    slug: "custom-software",
    number: "05",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Apps & Software",
    tagline: "Precision software tailored around your exact operations.",
    description:
      "When off-the-shelf tools fall short, we architect scalable web and desktop applications in Python, Java, and TypeScript built specifically for your business logic.",
    features: [
      "Bespoke architecture & clean API ecosystems",
      "Legacy system modernization & cloud migration",
      "Role-based security & audit trails",
      "Long-term scalability & modular codebase",
    ],
    idealFor: ["Growing Enterprises", "Logistics", "Finance & Clinics"],
    accent: "teal",
    iconName: "Code2",
    featured: true,
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    number: "06",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "Web & E-Commerce",
    tagline: "Interfaces people fall in love with on the very first tap.",
    description:
      "Human-centered interface design, interactive Figma prototypes, and scalable design systems that make complex software feel effortless on every screen.",
    features: [
      "User journey mapping & wireframing",
      "Interactive high-fidelity prototypes",
      "Brand-aligned component design systems",
      "Mobile usability & conversion optimization",
    ],
    idealFor: ["SaaS Products", "Mobile Apps", "Web Platforms"],
    accent: "lime",
    iconName: "Layers",
    featured: false,
  },
  {
    id: "business-automation",
    slug: "business-automation",
    number: "07",
    title: "Business Automation Solutions",
    shortTitle: "Business Automation",
    category: "Business Systems",
    tagline: "Eliminate repetitive manual tasks and run on autopilot.",
    description:
      "Connect your sales, billing, WhatsApp notifications, CRM, and reporting into automated digital workflows that save hours every single day.",
    features: [
      "Automated WhatsApp, email & invoice workflows",
      "AI-assisted customer support & lead routing",
      "Cross-platform API & webhook integrations",
      "Scheduled executive KPI & inventory reports",
    ],
    idealFor: ["Operations Teams", "Agencies", "High-Volume SMEs"],
    accent: "teal",
    iconName: "Workflow",
    featured: true,
  },
  {
    id: "erp-business-management",
    slug: "erp-business-management",
    number: "08",
    title: "ERP & Business Management Solutions",
    shortTitle: "ERP Solutions",
    category: "Business Systems",
    tagline: "One unified command center for your entire organization.",
    description:
      "Centralize accounting, HR & payroll, inventory, procurement, and CRM inside a single real-time ERP dashboard with role-based permissions.",
    features: [
      "Unified Finance, HR, Inventory & CRM modules",
      "Real-time multi-department KPI dashboards",
      "Automated payroll, invoicing & tax compliance",
      "Custom approval hierarchies & cloud backups",
    ],
    idealFor: ["Distributors", "Manufacturers", "Multi-Branch Enterprises"],
    accent: "lime",
    iconName: "Network",
    featured: false,
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    number: "09",
    title: "E-commerce Development",
    shortTitle: "E-Commerce",
    category: "Web & E-Commerce",
    tagline: "High-converting online storefronts built for mobile shoppers.",
    description:
      "Launch a fast, visually striking online store with frictionless mobile checkout, local & international payment gateways, and automated order tracking.",
    features: [
      "Mobile-optimized storefront & instant search",
      "Local & global payment gateway integration",
      "Real-time inventory sync with POS systems",
      "Abandoned-cart recovery & promo engines",
    ],
    idealFor: ["Fashion & Retail", "Electronics", "Direct-to-Consumer"],
    accent: "teal",
    iconName: "ShoppingBag",
    featured: false,
  },
  {
    id: "it-consulting-support",
    slug: "it-consulting-support",
    number: "10",
    title: "IT Consulting & Technical Support",
    shortTitle: "IT Consulting",
    category: "Growth & Support",
    tagline: "Strategic tech guidance and dependable ongoing care.",
    description:
      "From digital transformation roadmaps and security audits to dedicated technical support, we keep your systems fast, secure, and always online.",
    features: [
      "Technology stack & architecture consulting",
      "Cloud infrastructure setup & security hardening",
      "Proactive monitoring, backups & maintenance",
      "Dedicated SLA-backed technical support",
    ],
    idealFor: ["SMEs", "Enterprises", "Mission-Critical Systems"],
    accent: "lime",
    iconName: "ShieldCheck",
    featured: false,
  },
];
