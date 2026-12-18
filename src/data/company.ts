export interface FaqItem {
  question: string;
  answer: string;
}

export interface EngagementModel {
  id: string;
  badge: string;
  title: string;
  idealFor: string;
  summary: string;
  highlights: string[];
  accent: "teal" | "lime";
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "fixed-scope",
    badge: "MOST POPULAR",
    title: "Fixed-Scope Delivery",
    idealFor: "Websites, POS & E-Commerce",
    summary:
      "Clear requirements, transparent milestone pricing, and guaranteed launch dates.",
    highlights: ["Itemized proposal upfront", "Full code & asset handover"],
    accent: "teal",
  },
  {
    id: "mvp-sprint",
    badge: "FOR STARTUPS",
    title: "Rapid MVP Sprint",
    idealFor: "Android Apps & Custom Software",
    summary:
      "Go from idea to a launch-ready product in 4–8 weeks with weekly live demos.",
    highlights: ["Interactive prototype first", "Built to scale for Version 2"],
    accent: "lime",
  },
  {
    id: "growth-retainer",
    badge: "ONGOING GROWTH",
    title: "Growth & Support Plan",
    idealFor: "Digital Marketing & Maintenance",
    summary:
      "Monthly SEO & ad campaign optimization, security updates, and priority WhatsApp care.",
    highlights: ["Monthly ROI & lead reports", "Proactive backups & uptime care"],
    accent: "teal",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "Corporate websites take 2–4 weeks, POS deployments take 1–2 weeks (with staff training), and custom Android apps or ERP systems take 5–12 weeks delivered in clear weekly milestones.",
  },
  {
    question: "Do we own 100% of our website, app, and accounts?",
    answer:
      "Yes. Upon project completion, you have full ownership of your domain, hosting, custom code, Google Play Console account, and ad accounts—with zero vendor lock-in.",
  },
  {
    question: "Will the POS system keep working without internet?",
    answer:
      "Yes. Our POS handles offline billing and barcode printing smoothly, then syncs sales and stock reports to the cloud automatically once internet returns.",
  },
  {
    question: "How does pricing and post-launch support work?",
    answer:
      "Every project starts with a free consultation and a clear milestone quotation. After launch, we stay available via WhatsApp for ongoing technical support and digital marketing growth.",
  },
];
