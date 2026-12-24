import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/utils";
import { isValidPhone } from "@/lib/contactValidation";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name is too long.")
    .regex(
      /^[A-Za-z][A-Za-z\s.'-]{1,79}$/,
      "Please enter a valid name using letters only."
    ),
  email: z
    .string()
    .trim()
    .regex(
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
      "Please enter a valid email address."
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => isValidPhone(val),
      "Please enter a valid phone / WhatsApp number (e.g. 070 400 2027)."
    ),
  company: z.string().trim().optional().default(""),
  services: z.array(z.string()).optional().default([]),
  message: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters about your project."),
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
            <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f2442; font-weight: 600;">${escapeHtml(data.phone)}</td>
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
          Submitted on ${escapeHtml(receivedAt)} via REBOOT INNOVATIONS Website. Reply directly to respond to ${escapeHtml(data.name)}.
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
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid form data",
          fieldErrors,
        },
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
      `Phone / WhatsApp: ${data.phone}`,
      `Business / Company: ${data.company || "Not provided"}`,
      `Selected Services: ${servicesText}`,
      "",
      "Project Vision:",
      data.message,
      "",
      `Received: ${receivedAt}`,
    ].join("\n");

    const html = buildEmailHtml(data, receivedAt);

    // 1. Primary Server Delivery: Gmail SMTP via Nodemailer (if configured)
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
          message: "Your inquiry has been sent directly to our company email.",
        },
        { status: 200 }
      );
    }

    // 2. Secondary Server Delivery: Resend API (if configured)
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
            message: "Your inquiry has been sent directly to our company email.",
          },
          { status: 200 }
        );
      }
    }

    // 3. No server SMTP key configured yet -> instruct browser to deliver directly via FormSubmit AJAX
    // (Calling FormSubmit from the visitor's browser avoids Vercel serverless IP blocks!)
    return NextResponse.json(
      {
        ok: true,
        delivery: "client_relay",
        relayTarget: receiverEmail,
        subject,
        servicesText,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[REBOOT INNOVATIONS Contact API Error]", err);
    return NextResponse.json(
      {
        error:
          "Unable to process inquiry right now. Please try again or reach us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
