# REBOOT INNOVATIONS

Official corporate website for **REBOOT INNOVATIONS** — built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Zod.

## Features
- Clean, fast-loading corporate hero with official REBOOT INNOVATIONS brand identity, core capability tiles, and Python, Java, JavaScript, React, and Flutter stack highlights
- All 10 company services with category filters, live counts, transparent engagement models, and smart quotation deep-links
- Interactive Technology Stack explorer & Full Stack Matrix
- Filterable Solution Blueprints & Reference Architectures with 6 bespoke miniature UI previews, accessible detail modals, and deep-linking
- Smart Contact & Quotation form with multi-select services, budget/timeline pills, honeypot spam protection, rate limiting, Resend email delivery, and direct WhatsApp integration
- SEO-ready: per-route metadata, `next/font/google`, JSON-LD structured data, dynamic OpenGraph preview image, `sitemap.xml`, and `robots.txt`
- Legal & resilience pages: Privacy Policy (`/privacy`), Terms of Service (`/terms`), custom 404, and error boundary

## Getting Started

1. Copy `.env.example` to `.env.local` and update your company contact info, social URLs, and optional `RESEND_API_KEY`:

```bash
cp .env.example .env.local
```

2. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Quality Scripts

```bash
npx tsc --noEmit   # TypeScript strict check
npm run lint       # ESLint (next/core-web-vitals + next/typescript)
npm run build      # Production build
```
