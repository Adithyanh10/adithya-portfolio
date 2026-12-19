import { NextResponse } from "next/server";
import type { ContactFormData } from "@/types";
import { validateContactForm } from "@/lib/validation";

export const runtime = "nodejs";

const fieldLimits = {
  name: 120,
  email: 254,
  subject: 180,
  message: 5000,
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseContactData(value: unknown): ContactFormData | null {
  if (!isRecord(value)) return null;
  const { name, email, subject, message } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) return null;
  if (
    name.length > fieldLimits.name ||
    email.length > fieldLimits.email ||
    subject.length > fieldLimits.subject ||
    message.length > fieldLimits.message
  ) return null;
  return { name, email, subject, message };
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const data = parseContactData(payload);
  if (!data) {
    return NextResponse.json({ error: "Please provide valid contact details." }, { status: 400 });
  }

  const validationErrors = validateContactForm(data);
  if (Object.keys(validationErrors).length > 0) {
    return NextResponse.json({ error: "Please provide valid contact details." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "adiprince938@gmail.com";
  if (!apiKey || !from) {
    return NextResponse.json({ error: "Contact email delivery is not configured." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email.trim(),
        subject: `[Portfolio] ${data.subject.replace(/[\r\n]+/g, " ").trim()}`,
        text: `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\nSubject: ${data.subject.trim()}\n\n${data.message.trim()}`,
      }),
    });

    if (!response.ok) {
      console.error("Resend rejected contact email", { status: response.status });
      return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
    }

    return NextResponse.json({ sent: true });
  } catch (error) {
    console.error("Contact email delivery request failed", error);
    return NextResponse.json({ error: "Email delivery is temporarily unavailable." }, { status: 502 });
  }
}
