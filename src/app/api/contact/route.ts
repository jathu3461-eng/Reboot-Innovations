import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  company: z.string().optional(),
  services: z.array(z.string()).optional(),
  message: z.string().min(5, "Please include a brief project message"),
});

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

    // In production, connect Resend / SMTP / CRM webhook here.
    console.info("[REBOOT INNOVATIONS Inquiry]", {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      { ok: true, message: "Inquiry received successfully." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 500 }
    );
  }
}
