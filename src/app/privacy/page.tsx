import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.name} collects, uses, and protects your personal and business information.`,
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      <section className="bg-deep-space bg-circuit-grid-dark pt-32 pb-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            {"// Legal & Compliance"}
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-bold">
            Privacy Policy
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
                1. Information We Collect
              </h2>
              <p>
                When you request a quotation, submit our contact form, or communicate with{" "}
                <strong>{SITE_CONFIG.name}</strong> via email or WhatsApp, we may collect your
                name, email address, phone/WhatsApp number, company name, selected services,
                project budget range, and project details.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                2. How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>To respond to quotation requests and schedule discovery consultations.</li>
                <li>To prepare project proposals, technical architectures, and timelines.</li>
                <li>To deliver contracted software, website, mobile app, POS, ERP, or digital marketing services.</li>
                <li>To prevent spam, abuse, and unauthorized access to our web systems.</li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                3. Data Sharing &amp; Confidentiality
              </h2>
              <p>
                We never sell, rent, or trade your personal or business data. Project ideas,
                technical documents, and business workflows shared with us are treated as
                confidential. We only share data with trusted infrastructure providers (such as
                our email delivery and hosting providers) strictly as necessary to operate our
                website and respond to your inquiries.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                4. Data Security &amp; Retention
              </h2>
              <p>
                We use HTTPS encryption, server-side input validation, and access controls to
                safeguard inquiry data. We retain contact records only as long as needed to
                communicate regarding your project or satisfy legal and accounting obligations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-[#142E50]">
                5. Your Rights &amp; Contact
              </h2>
              <p>
                You may request access to, correction of, or deletion of your personal data at
                any time by emailing{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#0799A5] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                or visiting our{" "}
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
