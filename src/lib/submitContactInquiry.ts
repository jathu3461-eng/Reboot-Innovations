import type { ContactFieldErrors, ContactFormValues } from "@/lib/contactValidation";

export interface SubmitInquiryPayload extends ContactFormValues {
  services: string[];
}

export interface SubmitInquiryResult {
  ok: boolean;
  needsActivation?: boolean;
  error?: string;
  fieldErrors?: ContactFieldErrors;
}

export async function submitContactInquiry(
  payload: SubmitInquiryPayload
): Promise<SubmitInquiryResult> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    return {
      ok: false,
      error: data.error || "Please check the highlighted fields and try again.",
      fieldErrors: data.fieldErrors,
    };
  }

  // Server already delivered directly via Gmail SMTP or Resend
  if (data.delivery !== "client_relay") {
    return { ok: true, needsActivation: false };
  }

  // Client-side FormSubmit AJAX relay (runs from visitor's browser to avoid cloud IP blocks)
  const target = encodeURIComponent(data.relayTarget || "innovationsreboot@gmail.com");
  const fsRes = await fetch(`https://formsubmit.co/ajax/${target}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      company: payload.company.trim() || "Not provided",
      services: data.servicesText || payload.services.join(", ") || "General Inquiry",
      message: payload.message.trim(),
      _subject:
        data.subject ||
        `New Project Inquiry from ${payload.name.trim()}`,
      _replyto: payload.email.trim(),
      _template: "table",
      _captcha: "false",
    }),
  });

  const fsJson = await fsRes.json().catch(() => ({}));
  const fsMsg = String(fsJson.message || "");

  if (fsRes.ok && (fsJson.success === "true" || fsJson.success === true)) {
    return { ok: true, needsActivation: false };
  }

  // First-time FormSubmit setup sends an activation link to innovationsreboot@gmail.com
  if (/activat/i.test(fsMsg)) {
    return { ok: true, needsActivation: true };
  }

  return {
    ok: false,
    error:
      fsMsg ||
      "Could not reach the mail relay from your browser. You can send immediately using the Gmail or WhatsApp button below.",
  };
}
