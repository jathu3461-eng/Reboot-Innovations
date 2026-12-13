"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/utils";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Design & Development",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const slug = searchParams.get("service");
    if (slug) {
      const match = SERVICES.find((s) => s.slug === slug);
      if (match) {
        setSelectedServices([match.title]);
      }
    }
  }, [searchParams]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email, and project details.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          services: selectedServices,
          message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send inquiry right now.");
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp."
      );
    }
  };

  return (
    <div className="bg-[#F3F8FC] min-h-screen">
      {/* Dark Hero */}
      <section className="relative bg-deep-space bg-circuit-grid-dark pt-32 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-[#70C900]">
            // Contact &amp; Quotation
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-[1.08]">
            Let&apos;s Build Your Next{" "}
            <span className="text-reboot-gradient">Digital Breakthrough.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Select the services you need, tell us about your goals, or tap WhatsApp for an
            instant conversation with our engineering team.
          </p>
        </div>
      </section>

      {/* Main Split Contact Panel */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 space-y-5">
              {/* Featured WhatsApp Direct Card */}
              <div className="rounded-3xl bg-[#071222] text-white p-6 sm:p-7 border border-[#70C900]/40 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#70C900]/15 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#70C900]">
                  <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
                  FASTEST RESPONSE
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
                  Chat Directly on WhatsApp
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Need a quick price estimate for a Website, POS System, Android App, or Digital
                  Marketing? Message us right now.
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] text-[#071222] font-bold text-sm hover:shadow-[0_0_28px_rgba(112,201,0,0.45)] transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>

              {/* Direct Info Cards */}
              <div className="rounded-3xl bg-white border border-[#142E50]/10 p-6 space-y-4 shadow-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-[#F3F8FC] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#142E50] text-[#18C8D4] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase text-slate-500">
                      Email Us
                    </div>
                    <div className="text-sm font-bold text-[#142E50]">
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-[#F3F8FC] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#142E50] text-[#70C900] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase text-slate-500">
                      Call / WhatsApp
                    </div>
                    <div className="text-sm font-bold text-[#142E50]">
                      {SITE_CONFIG.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-[#142E50] text-[#18C8D4] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase text-slate-500">
                      Location
                    </div>
                    <div className="text-sm font-bold text-[#142E50]">
                      {SITE_CONFIG.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-[#142E50] text-[#70C900] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase text-slate-500">
                      Working Hours
                    </div>
                    <div className="text-sm font-bold text-[#142E50]">
                      {SITE_CONFIG.hours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Smart Quotation Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#142E50]/10 p-6 sm:p-8 shadow-sm">
              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-[#70C900]/15 text-[#4E8F00] flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#142E50]">
                    Inquiry Received!
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting <strong>REBOOT INNOVATIONS</strong>. Our team will
                    review your requirements and respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full bg-[#142E50] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#142E50]">
                      Request a Free Quotation
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Tap the services you&apos;re interested in (select as many as you like):
                    </p>
                  </div>

                  {/* Interactive Multi-Select Service Pills */}
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                            active
                              ? "bg-[#142E50] text-white border-[#142E50] shadow-sm"
                              : "bg-[#F3F8FC] text-[#142E50] border-[#142E50]/12 hover:border-[#0799A5]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {service.shortTitle}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#F8FBFD] px-4 text-sm text-[#142E50] focus:border-[#0799A5] focus:outline-none focus:ring-2 focus:ring-[#0799A5]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#F8FBFD] px-4 text-sm text-[#142E50] focus:border-[#0799A5] focus:outline-none focus:ring-2 focus:ring-[#0799A5]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 77 ..."
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#F8FBFD] px-4 text-sm text-[#142E50] focus:border-[#0799A5] focus:outline-none focus:ring-2 focus:ring-[#0799A5]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        Business / Company
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company name"
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#F8FBFD] px-4 text-sm text-[#142E50] focus:border-[#0799A5] focus:outline-none focus:ring-2 focus:ring-[#0799A5]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you want to build (website, POS, Android app, digital marketing, timeline)..."
                      className="w-full rounded-xl border border-slate-300 bg-[#F8FBFD] p-4 text-sm text-[#142E50] focus:border-[#0799A5] focus:outline-none focus:ring-2 focus:ring-[#0799A5]/20"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-sm font-medium text-red-600">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] rounded-full bg-gradient-to-r from-[#0799A5] to-[#70C900] px-8 py-3.5 text-sm sm:text-base font-bold text-[#071222] shadow-[0_10px_30px_rgba(7,153,165,0.28)] hover:shadow-[0_14px_36px_rgba(112,201,0,0.4)] transition-all disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status === "submitting"
                        ? "Sending Inquiry..."
                        : "Send Inquiry & Request Quote"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 3-Step What Happens Next Strip */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "We Review Within 24 Hours",
                desc: "Our solution architect evaluates your goals, tech requirements, and ideal timeline.",
              },
              {
                num: "02",
                title: "Free Discovery Call",
                desc: "A quick WhatsApp, phone, or video consultation to align on features and budget.",
              },
              {
                num: "03",
                title: "Clear Proposal & Launch Plan",
                desc: "You receive a transparent quotation, milestone schedule, and start date.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-2xl bg-white border border-[#142E50]/10 p-6"
              >
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xl font-extrabold text-[#0799A5]">
                  {step.num}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#142E50]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#071222] flex items-center justify-center text-white">
          Loading contact form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
