"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Facebook,
  Headphones,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { MetallicText } from "@/components/ui/MetallicText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE_CONFIG, getGmailComposeUrl, getWhatsAppUrl } from "@/lib/utils";
import {
  type ContactFieldErrors,
  type ContactFormValues,
  validateContactField,
  validateContactForm,
} from "@/lib/contactValidation";
import { submitContactInquiry } from "@/lib/submitContactInquiry";

const WHY_ITEMS = [
  {
    icon: Sparkles,
    metric: "3D + Spatial UI",
    title: "Unforgettable First Impression",
    desc: "Cinematic interactive 3D visuals and luminous glassmorphism that elevate your brand authority from the very first second.",
    glow: "cyan" as const,
  },
  {
    icon: Smartphone,
    metric: "100% Responsive",
    title: "Engineered for Every Screen",
    desc: "Adaptive GPU performance and touch-ergonomic layouts tuned for desktop monitors, tablets, Android phones, and iPhones.",
    glow: "blue" as const,
  },
  {
    icon: Zap,
    metric: "All-in-One",
    title: "Complete Tech Ecosystem",
    desc: "Websites, Digital Marketing, POS Systems, Android Apps, Custom Software, and ERP—engineered seamlessly by one unified team.",
    glow: "violet" as const,
  },
  {
    icon: Headphones,
    metric: "24/7 Care",
    title: "Dedicated Ongoing Support",
    desc: "Direct WhatsApp communication, proactive infrastructure monitoring, and dependable long-term technical maintenance.",
    glow: "lime" as const,
  },
];

export function HomeWhyAndCTA() {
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
      document.getElementById(`home-${firstInvalid}`)?.focus();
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
    <>
      {/* ============================================================
          WHY CHOOSE REBOOT INNOVATIONS
         ============================================================ */}
      <section className="relative bg-[#030712] py-24 sm:py-28 overflow-hidden text-white border-t border-white/5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-perspective-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/4 w-[440px] h-[440px] rounded-full bg-blue-600/14 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-4">
            <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              // 05. Why REBOOT INNOVATIONS
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              <span className="text-3d-depth">Precision Engineering. </span>
              <MetallicText effect="cinematic-glow" depth>
                Measurable Growth.
              </MetallicText>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard glowColor={item.glow} className="h-full p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#050C1B] border border-cyan-400/35 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#70C900]">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FUTURISTIC CONTACT SECTION
         ============================================================ */}
      <section
        id="contact"
        className="relative bg-cosmos bg-circuit-grid-dark py-24 sm:py-32 overflow-hidden border-t border-cyan-400/15"
      >
        {/* Animated Volumetric Aurora Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[560px] h-[560px] rounded-full bg-blue-600/18 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-[520px] h-[520px] rounded-full bg-violet-600/18 blur-[150px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Giant Animated CTA Heading */}
          <div className="text-center max-w-4xl mx-auto mb-16 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] backdrop-blur-xl border border-cyan-400/30 px-4 py-1.5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
              <span>// 06. Initiate Your Digital Reboot</span>
            </span>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-radial from-cyan-400/18 via-blue-600/10 to-transparent blur-3xl"
              />
              <h2 className="relative font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-7xl font-bold tracking-[-0.035em] leading-[1.02] uppercase">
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
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Tell us about your vision—whether it&apos;s an interactive 3D website, POS
              system, Android app, ERP platform, or digital growth engine. Our engineering
              team responds within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Glowing Contact Channels Panel */}
            <div className="lg:col-span-5 space-y-5">
              {/* Featured WhatsApp Quick-Connect */}
              <div className="rounded-3xl glass-panel-strong glow-border-animated p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#70C900]/15 border border-[#70C900]/40 px-3.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-bold text-[#8FE81C]">
                  <span className="w-2 h-2 rounded-full bg-[#70C900] animate-pulse" />
                  DIRECT ENGINEERING LINE
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                  Instant WhatsApp Consultation
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Prefer a rapid conversation? Tap below to connect directly with REBOOT
                  INNOVATIONS for fast estimates and project scoping.
                </p>
                <MagneticButton
                  href={getWhatsAppUrl()}
                  external
                  variant="primary"
                  className="w-full text-sm"
                >
                  <MessageCircle className="w-5 h-5 text-[#020617]" />
                  <span className="text-shimmer-cta font-extrabold">Chat on WhatsApp Now</span>
                </MagneticButton>
              </div>

              {/* Verified Direct Info Glass Panel */}
              <div className="rounded-3xl glass-dark p-6 space-y-3">
                <a
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-cyan-400/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/30 to-cyan-500/30 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-slate-400">
                      Email (Send via Gmail)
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
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-[#70C900]/45 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#70C900]/15 border border-[#70C900]/35 text-[#8FE81C] flex items-center justify-center shrink-0">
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
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-violet-400/50 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-500/20 border border-violet-400/35 text-violet-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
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

            {/* Right Interactive Futuristic Contact Form */}
            <div className="lg:col-span-7 rounded-3xl glass-panel-strong p-6 sm:p-8 lg:p-10 border border-cyan-400/25">
              {status === "success" ? (
                <div className="py-14 text-center space-y-5">
                  <div className="mx-auto w-16 h-16 rounded-full bg-[#70C900]/15 border border-[#70C900]/45 text-[#8FE81C] flex items-center justify-center shadow-[0_0_30px_rgba(112,201,0,0.3)]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold text-white">
                    Transmission Received!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto">
                    {needsActivation ? (
                      <>
                        Your inquiry has been submitted! Please check{" "}
                        <strong className="text-white">{SITE_CONFIG.email}</strong>{" "}
                        and click the one-time <strong>Activate Form</strong> link so
                        all future inquiries arrive automatically.
                      </>
                    ) : (
                      <>
                        Thank you for contacting{" "}
                        <strong className="text-white">{SITE_CONFIG.name}</strong>. Your
                        inquiry has been sent to{" "}
                        <strong className="text-white">{SITE_CONFIG.email}</strong> and
                        our team will reply within 24 hours.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full bg-white/10 hover:bg-white/15 border border-cyan-400/40 text-white px-6 py-3 text-sm font-bold cursor-pointer transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                      Start Your Project Brief
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Select the capabilities you need:
                    </p>
                  </div>

                  {/* Multi-Select Glowing Service Pills */}
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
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
                        htmlFor="home-name"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="home-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => handleFieldChange("name", e.target.value, setName)}
                        onBlur={(e) => handleFieldBlur("name", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "home-name-error" : undefined}
                        placeholder="Your full name"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                          fieldErrors.name
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="home-name-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="home-email"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="home-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
                        onBlur={(e) => handleFieldBlur("email", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "home-email-error" : undefined}
                        placeholder="you@company.com"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                          fieldErrors.email
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="home-email-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="home-phone"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="home-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value, setPhone)}
                        onBlur={(e) => handleFieldBlur("phone", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? "home-phone-error" : undefined}
                        placeholder="070 400 2027"
                        className={`w-full min-h-[48px] rounded-2xl border bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                          fieldErrors.phone
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                            : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p id="home-phone-error" className="mt-1.5 text-xs font-medium text-rose-500">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="home-company"
                        className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Business / Company
                      </label>
                      <input
                        id="home-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name (optional)"
                        className="w-full min-h-[48px] rounded-2xl border border-white/12 bg-[#040A17]/80 px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-message"
                      className="block text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Project Vision *
                    </label>
                    <textarea
                      id="home-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => handleFieldChange("message", e.target.value, setMessage)}
                      onBlur={(e) => handleFieldBlur("message", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "home-message-error" : undefined}
                      placeholder="Describe your website, POS system, Android app, ERP, or digital marketing goals..."
                      className={`w-full rounded-2xl border bg-[#040A17]/80 p-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                        fieldErrors.message
                          ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/25"
                          : "border-white/12 focus:border-cyan-400 focus:ring-cyan-400/25"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="home-message-error" className="mt-1.5 text-xs font-medium text-rose-500">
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
                          `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company || "N/A"}\nServices: ${selectedServices.join(", ")}\n\nProject Vision:\n${message}`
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
                    <span className="text-shimmer-cta font-extrabold">
                      {status === "submitting"
                        ? "Transmitting Inquiry..."
                        : "Launch Your Project Inquiry"}
                    </span>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
