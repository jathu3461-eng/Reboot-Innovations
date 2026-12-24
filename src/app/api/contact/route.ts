import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/utils";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional().default(""),
  company: z.string().trim().optional().default(""),
  services: z.array(z.string()).optional().default([]),
  message: z.string().trim().min(5, "Please include a brief project message"),
});

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: z.infer<typeof contactSchema>, receivedAt: string) {
  const servicesList =
    data.services.length > 0 ? data.services.join(", ") : "General Inquiry";

  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #071222; color: #f8fafc; border-radius: 16px; overflow: hidden; border: 1px solid #1e3a5f;">
      <div style="background: linear-gradient(135deg, #0f2442 0%, #0799a5 100%); padding: 24px 28px;">
        <div style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #a5f3fc; font-weight: 700;">
          REBOOT INNOVATIONS (PVT) LTD
        </div>
        <h1 style="margin: 6px 0 0; font-size: 22px; color: #ffffff;">
          New Project Inquiry Received
        </h1>
      </div>

      <div style="padding: 26px 28px; background: #ffffff; color: #0f2442;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #475569; width: 160px; font-weight: 600;">Full Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f2442; font-weight: 700;">${escapeHtml(data.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600;">Email Address</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${escapeHtml(data.email)}" style="color: #0369a1; text-decoration: none; font-weight: 600;">${escapeHtml(data.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600;">Phone / WhatsApp</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f2442;">${escapeHtml(data.phone || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600;">Business / Company</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f2442;">${escapeHtml(data.company || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600;">Selected Services</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0799a5; font-weight: 700;">${escapeHtml(servicesList)}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background: #f4f8fc; border-left: 4px solid #0799a5; border-radius: 8px;">
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #475569; font-weight: 700; margin-bottom: 8px;">
            Project Vision / Message
          </div>
          <div style="font-size: 14px; line-height: 1.6; color: #0f2442; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
        </div>

        <p style="margin-top: 20px; font-size: 12px; color: #64748b;">
          Submitted on ${escapeHtml(receivedAt)} via REBOOT INNOVATIONS Website. Reply directly to this email to respond to ${escapeHtml(data.name)}.
        </p>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || SITE_CONFIG.email;
    const servicesText =
      data.services.length > 0 ? data.services.join(", ") : "General Inquiry";
    const receivedAt = new Date().toLocaleString("en-LK", {
      timeZone: "Asia/Colombo",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const subject = `New Project Inquiry from ${data.name}${
      data.company ? ` (${data.company})` : ""
    }`;

    const plainText = [
      "NEW PROJECT INQUIRY — REBOOT INNOVATIONS (PVT) LTD",
      "--------------------------------------------------",
      `Full Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone || "Not provided"}`,
      `Business / Company: ${data.company || "Not provided"}`,
      `Selected Services: ${servicesText}`,
      "",
      "Project Vision:",
      data.message,
      "",
      `Received: ${receivedAt}`,
    ].join("\n");

    const html = buildEmailHtml(data, receivedAt);

    // 1. Primary Delivery: Gmail SMTP via Nodemailer (if GMAIL_APP_PASSWORD or SMTP_PASS is configured)
    const smtpUser =
      process.env.GMAIL_USER || process.env.SMTP_USER || receiverEmail;
    const smtpPass =
      process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || "";

    if (smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"REBOOT INNOVATIONS Website" <${smtpUser}>`,
        to: receiverEmail,
        replyTo: `"${data.name}" <${data.email}>`,
        subject,
        text: plainText,
        html,
      });

      return NextResponse.json(
        {
          ok: true,
          delivery: "smtp",
          message: "Your inquiry has been sent to our company email.",
        },
        { status: 200 }
      );
    }

    // 2. Secondary Delivery: Resend API (if RESEND_API_KEY is configured)
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM ||
            "REBOOT INNOVATIONS <onboarding@resend.dev>",
          to: [receiverEmail],
          reply_to: data.email,
          subject,
          html,
          text: plainText,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json(
          {
            ok: true,
            delivery: "resend",
            message: "Your inquiry has been sent to our company email.",
          },
          { status: 200 }
        );
      }
    }

    // 3. Zero-Config Fallback: FormSubmit AJAX directly to innovationsreboot@gmail.com
    // Use the public site origin even when testing on localhost so FormSubmit accepts the request.
    const rawOrigin = request.headers.get("origin") || "";
    const publicOrigin =
      rawOrigin &&
      !rawOrigin.includes("localhost") &&
      !rawOrigin.includes("127.0.0.1") &&
      !rawOrigin.includes("192.168.")
        ? rawOrigin
        : "https://reboot-innovations.vercel.app";

    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(receiverEmail)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: publicOrigin,
          Referer: `${publicOrigin}/`,
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || "Not provided",
          company: data.company || "Not provided",
          services: servicesText,
          message: data.message,
          _subject: subject,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    if (formSubmitRes.ok) {
      const fsJson = await formSubmitRes.json().catch(() => ({}));
      if (fsJson.success === "true" || fsJson.success === true) {
        return NextResponse.json(
          {
            ok: true,
            delivery: "formsubmit",
            message: "Your inquiry has been sent to our company email.",
          },
          { status: 200 }
        );
      }
    }

    return NextResponse.json(
      {
        error:
          "Email delivery could not be completed right now. Please add GMAIL_APP_PASSWORD or message us directly on WhatsApp.",
      },
      { status: 502 }
    );
  } catch (err) {
    console.error("[REBOOT INNOVATIONS Contact API Error]", err);
    return NextResponse.json(
      {
        error:
          "Unable to send inquiry right now. Please try again or reach us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
