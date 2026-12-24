"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, getGmailComposeUrl, getWhatsAppUrl } from "@/lib/utils";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  type ContactFieldErrors,
  type ContactFormValues,
  validateContactField,
  validateContactForm,
} from "@/lib/contactValidation";
import { submitContactInquiry } from "@/lib/submitContactInquiry";
import { ContactWorldMapBackground } from "@/components/three/ContactWorldMapBackground";

function ContactFormContent() {
  const contactSectionRef = useRef<HTMLElement>(null);
  const searchParams = useSearchParams();
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Design & Development",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [needsActivation, setNeedsActivation] = useState(false);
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

  const handleFieldBlur = (field: keyof ContactFormValues, value: string) => {
    const err = validateContactField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (fieldErrors[field]) {
      const err = validateContactField(field, value);
      setFieldErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setNeedsActivation(false);

    const values: ContactFormValues = { name, email, phone, company, message };
    const errors = validateContactForm(values);
    setFieldErrors(errors);

    const firstInvalid = (["name", "email", "phone", "message"] as const).find(
      (k) => Boolean(errors[k])
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const result = await submitContactInquiry({
        ...values,
        services: selectedServices,
      });
      if (!result.ok) {
        if (result.fieldErrors) {
          setFieldErrors((prev) => ({ ...prev, ...result.fieldErrors }));
        }
        throw new Error(result.error || "Unable to send inquiry right now.");
      }
      setNeedsActivation(Boolean(result.needsActivation));
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
      setFieldErrors({});
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try Gmail or WhatsApp."
      );
    }
  };

  return (
    <div className="bg-[#030712] text-white min-h-screen">
      {/* Dark Cosmic Hero */}
      <section className="relative bg-cosmos bg-circuit-grid-dark pt-36 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[340px] rounded-full bg-blue-600/18 blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            // Contact &amp; Quotation
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] max-w-4xl leading-[1.04] uppercase">
            <MetallicText
              effect="metallic-shine"
              depth
              interactive
              className="block"
            >
              LET&apos;S CREATE
            </MetallicText>
            <MetallicText
              effect="interactive-light"
              depth
              interactive
              className="block pb-2"
            >
              SOMETHING EXTRAORDINARY.
            </MetallicText>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Select the services you need, share your goals, or tap WhatsApp for an
            instant conversation with our engineering team.
          </p>
        </div>
      </section>

      {/* Main Split Contact Panel with Interactive 3D World Map Background */}
      <section
        ref={contactSectionRef}
        className="relative py-16 sm:py-24 bg-[#040915] border-t border-white/5 overflow-hidden"
      >
        <ContactWorldMapBackground containerRef={contactSectionRef} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 space-y-5">
              {/* Featured WhatsApp Direct Card */}
              <div className="rounded-3xl glass-panel-strong glow-border-animated p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#70C900]/15 border border-[#70C900]/40 px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#8FE81C]">
                  <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
                  FASTEST RESPONSE
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                  Chat Directly on WhatsApp
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Need a quick price estimate for a Website, POS System, Android App, or Digital
                  Marketing? Message us right now.
                </p>
                <MagneticButton
                  href={getWhatsAppUrl()}
                  external
                  variant="primary"
                  className="w-full text-sm"
                >
                  <MessageCircle className="w-5 h-5 text-[#020617]" />
                  <span>Open WhatsApp Chat</span>
                </MagneticButton>
              </div>

              {/* Direct Info Cards */}
              <div className="rounded-3xl glass-dark p-6 space-y-3">
                <a
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-cyan-400/40 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-400">
                      Email Us (Send via Gmail)
                    </div>
                    <div className="text-sm font-bold text-white truncate">
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-[#70C900]/45 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#70C900]/15 border border-[#70C900]/35 text-[#8FE81C] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-400">
                      WhatsApp Direct
                    </div>
                    <div className="text-sm font-bold text-white">
                      {SITE_CONFIG.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-violet-400/50 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/35 text-violet-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-400">
                      Location (Open in Maps)
                    </div>
                    <div className="text-sm font-semibold text-slate-200">
                      {SITE_CONFIG.location}
                    </div>
                  </div>
                </a>

                {/* Social Media Icon Row */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3 px-1">
                  <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-400">
                    Follow Us
                  </span>
                  <div className="flex items-center gap-2.5">
                    {[
                      {
                        label: "Facebook",
                        href: SITE_CONFIG.socials.facebook,
                        icon: Facebook,
                      },
                      {
                        label: "Instagram",
                        href: SITE_CONFIG.socials.instagram,
                        icon: Instagram,
                      },
                      {
                        label: "LinkedIn",
                        href: SITE_CONFIG.socials.linkedin,
                        icon: Linkedin,
                      },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (${SITE_CONFIG.socialHandle})`}
                        title={`${s.label} — ${SITE_CONFIG.socialHandle}`}
                        className="w-11 h-11 rounded-full bg-white/[0.05] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/70 text-slate-200 hover:text-cyan-300 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                      >
                        <s.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Smart Quotation Form */}
            <div className="lg:col-span-7 rounded-3xl glass-panel-strong p-6 sm:p-8 lg:p-10 border border-cyan-400/25">
              {status === "success" ? (
                <div className="py-14 text-center space-y-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-[#70C900]/15 border border-[#70C900]/45 text-[#8FE81C] flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                    Inquiry Received!
                  </h2>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    {needsActivation ? (
                      <>
                        Your inquiry has been submitted! Please check{" "}
                        <strong className="text-white">{SITE_CONFIG.email}</strong> and
                        click the one-time <strong>Activate Form</strong> link so all
                        future inquiries arrive automatically.
                      </>
                    ) : (
                      <>
                        Thank you for contacting{" "}
                        <strong className="text-white">{SITE_CONFIG.name}</strong>. Your
                        inquiry has been sent to{" "}
                        <strong className="text-white">{SITE_CONFIG.email}</strong> and
                        our team will respond within 24 hours.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full bg-white/10 hover:bg-white/15 border border-cyan-400/40 text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                      Request a Free Quotation
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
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
                              ? "bg-gradient-to-r from-blue-600 to-cyan-400 text-[#020617] border-transparent font-bold shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                              : "bg-white/[0.04] text-slate-300 border-white/12 hover:border-cyan-400/50 hover:text-white"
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
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => handleFieldChange("name", e.target.value, setName)}
                        onBlur={(e) => handleFieldBlur("name", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                        placeholder="Your full name"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                          fieldErrors.name
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="name-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
                        onBlur={(e) => handleFieldBlur("email", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "email-error" : undefined}
                        placeholder="you@company.com"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                          fieldErrors.email
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value, setPhone)}
                        onBlur={(e) => handleFieldBlur("phone", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                        placeholder="070 400 2027"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                          fieldErrors.phone
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Business / Company
                      </label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company name (optional)"
                        className="w-full min-h-[48px] rounded-2xl border border-white/12 bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => handleFieldChange("message", e.target.value, setMessage)}
                      onBlur={(e) => handleFieldBlur("message", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "message-error" : undefined}
                      placeholder="Tell us what you want to build (website, POS, Android app, digital marketing, timeline)..."
                      className={`w-full rounded-2xl border bg-[#040A17]/80 p-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        fieldErrors.message
                          ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                          : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="message-error" className="mt-1.5 text-xs font-medium text-rose-500">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {errorMsg && (
                    <div
                      className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 space-y-2.5"
                      role="alert"
                    >
                      <p className="text-sm font-medium text-rose-500">{errorMsg}</p>
                      <a
                        href={getGmailComposeUrl(
                          `Project Inquiry from ${name.trim() || "Client"}`,
                          `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company || "N/A"}\nServices: ${selectedServices.join(", ")}\n\nProject Details:\n${message}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 underline underline-offset-4"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open pre-filled inquiry directly in Gmail</span>
                      </a>
                    </div>
                  )}

                  <MagneticButton
                    type="submit"
                    disabled={status === "submitting"}
                    variant="primary"
                    className="w-full text-sm sm:text-base"
                  >
                    <Send className="w-4 h-4 text-[#020617]" />
                    <span>
                      {status === "submitting"
                        ? "Sending Inquiry..."
                        : "Send Inquiry & Request Quote"}
                    </span>
                  </MagneticButton>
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
                className="rounded-3xl glass-dark p-6 border border-white/10"
              >
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-xl font-extrabold text-[#70C900]">
                  {step.num}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">{step.desc}</p>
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
        <div className="min-h-screen bg-[#030712] flex items-center justify-center text-white">
          Loading contact form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
