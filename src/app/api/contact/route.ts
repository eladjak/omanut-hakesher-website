import { NextResponse } from "next/server";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 2_000;

function cleanField(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : "";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json()) as Partial<ContactFormData>;
    const data: ContactFormData = {
      firstName: cleanField(raw.firstName),
      lastName: cleanField(raw.lastName),
      email: cleanField(raw.email).toLowerCase(),
      phone: cleanField(raw.phone),
      service: cleanField(raw.service),
      message: cleanField(raw.message),
    };

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.phone) {
      return NextResponse.json(
        { error: "חסרים שדות חובה" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!EMAIL_RE.test(data.email)) {
      return NextResponse.json(
        { error: "כתובת אימייל לא תקינה" },
        { status: 400 }
      );
    }

    // If Resend API key is configured, send email
    const resendApiKey = process.env.RESEND_API_KEY;
    const configuredContactEmail = process.env.CONTACT_EMAIL?.trim();
    const contactEmail = configuredContactEmail && !configuredContactEmail.toLowerCase().endsWith("@omanut-hakesher.co.il")
      ? configuredContactEmail
      : "eladjak.agents@gmail.com";

    if (!resendApiKey) {
      return NextResponse.json(
        { error: "שירות שליחת הפניות אינו זמין כרגע. אפשר ליצור קשר באימייל או בוואטסאפ." },
        { status: 503 }
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "אומנות הקשר <omanut@eladjak.com>",
          to: [contactEmail],
          subject: `פנייה חדשה מ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}`,
          html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #c97b63;">פנייה חדשה מהאתר</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">שם:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">אימייל:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${escapeHtml(data.email)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">טלפון:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${escapeHtml(data.phone)}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">שירות מבוקש:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${escapeHtml(data.service || "לא צוין")}</td>
                </tr>
              </table>
              <h3 style="color: #c97b63; margin-top: 20px;">הודעה:</h3>
              <p style="background: #f5f0e8; padding: 15px; border-radius: 8px;">${escapeHtml(data.message || "לא נכתבה הודעה")}</p>
            </div>
          `,
        }),
    });

    if (!response.ok) {
      console.error("Failed to send contact email via Resend", { status: response.status });
      return NextResponse.json(
        { error: "הפנייה לא נשלחה. אפשר לנסות שוב או ליצור קשר ישיר." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "הפנייה נשלחה בהצלחה! נחזור אליך בהקדם.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "אירעה שגיאה בשליחת הפנייה. אנא נסו שוב." },
      { status: 500 }
    );
  }
}
