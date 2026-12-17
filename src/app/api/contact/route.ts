import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  services: z.array(z.string().trim().max(100)).max(15).optional().default([]),
  budget: z.string().trim().max(60).optional().default("Flexible / Discuss"),
  timeline: z.string().trim().max(60).optional().default("Flexible"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters)")
    .max(3000),
  // Honeypot anti-spam field — real users never fill this
  website: z.string().optional().default(""),
});

// Simple per-instance sliding-window rate limiter (5 requests per 15 min per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendViaResend(data: z.infer<typeof contactSchema>) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail =
    process.env.CONTACT_TO_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "hello@rebootinnovations.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "REBOOT INNOVATIONS <onboarding@resend.dev>";

  if (!apiKey) {
    return { delivered: false, reason: "RESEND_API_KEY not configured" };
  }

  const servicesList =
    data.services.length > 0 ? data.services.map(escapeHtml).join(", ") : "General Inquiry";

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #142E50;">
      <div style="background: #071222; color: #ffffff; padding: 24px 28px; border-radius: 14px 14px 0 0;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #70C900; font-weight: 700;">
          NEW PROJECT QUOTATION INQUIRY
        </p>
        <h2 style="margin: 8px 0 0; font-size: 22px;">REBOOT INNOVATIONS</h2>
      </div>
      <div style="background: #ffffff; border: 1px solid #e2e8f0; border-top: none; padding: 24px 28px; border-radius: 0 0 14px 14px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 140px;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}" style="color: #0799A5;">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Phone / WA</strong></td><td style="padding: 8px 0;">${escapeHtml(data.phone || "Not provided")}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Company</strong></td><td style="padding: 8px 0;">${escapeHtml(data.company || "Not provided")}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Services</strong></td><td style="padding: 8px 0;">${servicesList}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Budget</strong></td><td style="padding: 8px 0;">${escapeHtml(data.budget)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;"><strong>Timeline</strong></td><td style="padding: 8px 0;">${escapeHtml(data.timeline)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 16px; background: #F3F8FC; border-left: 4px solid #70C900; border-radius: 8px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #0799A5; font-weight: 700; margin-bottom: 6px;">Project Details</div>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(data.message)}</p>
        </div>
      </div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[REBOOT Quote] ${data.name} — ${data.services[0] || "Project Inquiry"}`,
      html,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "Unknown Resend error");
    throw new Error(`Email delivery failed (${response.status}): ${errText}`);
  }

  return { delivered: true };
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "";
    const ip = forwardedFor.split(",")[0]?.trim() || "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes or message us on WhatsApp." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data" },
        { status: 400 }
      );
    }

    // Silently accept & discard bot submissions that filled the hidden honeypot
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Inquiry received successfully." },
        { status: 200 }
      );
    }

    const result = await sendViaResend(parsed.data);

    console.info("[REBOOT INNOVATIONS Inquiry]", {
      name: parsed.data.name,
      email: parsed.data.email,
      services: parsed.data.services,
      budget: parsed.data.budget,
      timeline: parsed.data.timeline,
      emailDelivered: result.delivered,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        delivered: result.delivered,
        message: "Inquiry received successfully.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[REBOOT INNOVATIONS Contact API Error]", err);
    return NextResponse.json(
      { error: "Unable to send your inquiry right now. Please reach us directly on WhatsApp." },
      { status: 500 }
    );
  }
}
