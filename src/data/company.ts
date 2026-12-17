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
    idealFor: "Corporate Websites, POS Deployments & E-Commerce Stores",
    summary:
      "Clear requirements, transparent milestone pricing, and guaranteed delivery dates with zero surprise billing.",
    highlights: [
      "Detailed technical proposal & timeline upfront",
      "Milestone-based payment schedule",
      "Full source code & deployment handover",
    ],
    accent: "teal",
  },
  {
    id: "mvp-sprint",
    badge: "FOR STARTUPS",
    title: "Rapid MVP Sprint",
    idealFor: "Android Apps, SaaS Prototypes & Custom Software",
    summary:
      "Go from concept to a launch-ready product in 4–8 weeks with weekly demos and agile feature prioritization.",
    highlights: [
      "Interactive UI/UX prototype before coding",
      "Weekly live progress builds & reviews",
      "Scalable architecture ready for Version 2",
    ],
    accent: "lime",
  },
  {
    id: "growth-retainer",
    badge: "ONGOING GROWTH",
    title: "Growth & Tech Support Retainer",
    idealFor: "Digital Marketing, SEO & Mission-Critical Systems",
    summary:
      "Continuous campaign optimization, proactive cloud monitoring, security updates, and priority WhatsApp support.",
    highlights: [
      "Monthly performance & ROI reporting",
      "Continuous SEO, Meta & Google Ads tuning",
      "Dedicated SLA-backed maintenance & backups",
    ],
    accent: "teal",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How long does it take to build a website, POS system, or Android app?",
    answer:
      "A high-impact corporate website typically takes 2–4 weeks. Ready-to-customize POS systems can be deployed in 1–2 weeks (including hardware setup and staff training). Custom Android apps and ERP platforms range from 5–12 weeks depending on integrations, delivered in weekly milestones.",
  },
  {
    question: "Do we own 100% of the source code, domain, and accounts?",
    answer:
      "Yes. Once project milestones are completed, you retain full ownership of your custom source code, domain name, cloud hosting, Google Play Console account, and ad accounts. No vendor lock-in.",
  },
  {
    question: "Will our POS system keep working if the internet disconnects?",
    answer:
      "Yes. Our POS architecture is designed to handle offline billing smoothly and synchronize sales, stock updates, and reports automatically as soon as connectivity returns.",
  },
  {
    question: "How does pricing work for a new business or startup?",
    answer:
      "Every project starts with a free discovery call and a transparent, itemized quotation. We structure payments around clear milestones (Discovery & Design, Core Build, QA & Launch) so you only pay as real progress is delivered.",
  },
  {
    question: "Do you provide support and digital marketing after launch?",
    answer:
      "Absolutely. We offer ongoing technical maintenance, server/cloud monitoring, staff training, and full-funnel Digital Marketing (SEO, Google Ads, Meta Ads, and WhatsApp lead automation) to help your launch generate consistent revenue.",
  },
  {
    question: "Can you work with clients outside Colombo or internationally?",
    answer:
      "Yes. While we are based in Colombo, Sri Lanka, we work seamlessly with clients across the island and internationally via WhatsApp, video calls, shared staging links, and cloud deployments.",
  },
];
