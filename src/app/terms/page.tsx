import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing website use, quotations, intellectual property, and service engagements with ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      <section className="bg-deep-space bg-circuit-grid-dark pt-32 pb-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            {"// Legal & Engagement Terms"}
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-bold">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-300">
            Last updated: December 2026 • {SITE_CONFIG.name}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#142E50]/10 p-6 sm:p-10 shadow-sm space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website or requesting services from{" "}
                <strong>{SITE_CONFIG.name}</strong>, you agree to these Terms of Service. Any
                paid engineering, design, POS, ERP, mobile app, or digital marketing engagement
                will also be governed by a written Project Proposal or Master Services
                Agreement (MSA).
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                2. Quotations &amp; Scope
              </h2>
              <p>
                Quotations submitted via our website or consultation calls are non-binding
                estimates until scope, deliverables, milestones, and timelines are mutually
                confirmed in writing. Changes requested outside the agreed scope will be
                estimated transparently prior to implementation.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                3. Intellectual Property &amp; Code Ownership
              </h2>
              <p>
                All brand trademarks, website visuals, and original content on this site belong
                to {SITE_CONFIG.name}. For client projects, upon full settlement of agreed
                project milestones, custom deliverables and source code transfer to the client
                as outlined in the signed project agreement (excluding reusable open-source
                libraries governed by their respective licenses).
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                4. Third-Party Services &amp; Hardware
              </h2>
              <p>
                Projects may integrate third-party services such as cloud hosting, domain
                registrars, payment gateways, Google Play Store, Meta/Google Ads, or POS
                hardware (barcode scanners and thermal printers). Such services are subject to
                their respective vendor terms and pricing.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                5. Questions
              </h2>
              <p>
                For any questions about these terms, reach out to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#0799A5] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                or visit our{" "}
                <Link href="/contact" className="font-semibold text-[#0799A5] hover:underline">
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
