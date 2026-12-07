import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.websiteTrap) {
      return NextResponse.json(
        { ok: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    // No email/CRM backend is currently connected.
    // Replace this block with Resend, Nodemailer, or CRM webhook integration when ready.
    const hasBackendConfigured = Boolean(process.env.CONTACT_WEBHOOK_URL);

    if (!hasBackendConfigured) {
      return NextResponse.json(
        {
          ok: false,
          backendConfigured: false,
          message:
            "Form validation succeeded, but no submission backend is currently connected. Configure an email/CRM integration in src/app/api/contact/route.ts to receive inquiries.",
        },
        { status: 501 }
      );
    }

    return NextResponse.json({
      ok: true,
      backendConfigured: true,
      message: "Inquiry received. We will respond within one business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process request." },
      { status: 400 }
    );
  }
}
