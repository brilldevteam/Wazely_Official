import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

const PRODUCT_LABELS: Record<string, string> = {
  general: "General question",
  crm: "Wazely CRM",
  erp: "Wazely ERP",
  color: "Wazely Color",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Header values must never contain line breaks (header injection).
const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASSWORD;

  if (!user || !pass) {
    return NextResponse.json(
      { error: "Contact form is not configured yet.", code: "not_configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request.", code: "invalid_request" },
      { status: 400 },
    );
  }

  const { name, email, message, product } = (body ?? {}) as Record<
    string,
    unknown
  >;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      {
        error: "Name, email, and message are all required.",
        code: "missing_fields",
      },
      { status: 400 },
    );
  }

  if (
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.length > MAX_MESSAGE ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return NextResponse.json(
      { error: "Enter a valid email address.", code: "invalid_email" },
      { status: 400 },
    );
  }

  const cleanName = singleLine(name);
  const cleanEmail = email.trim();
  const productLabel =
    typeof product === "string" && Object.hasOwn(PRODUCT_LABELS, product)
      ? PRODUCT_LABELS[product]
      : PRODUCT_LABELS.general;
  const to = process.env.CONTACT_EMAIL || user;

  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      // Zoho only accepts mail sent from the authenticated mailbox (or its aliases).
      from: `"Wazely Website" <${user}>`,
      to,
      replyTo: `"${cleanName.replace(/"/g, "")}" <${cleanEmail}>`,
      subject: `[${productLabel}] New contact form message from ${cleanName}`,
      text: `From: ${cleanName} <${cleanEmail}>\nInterested in: ${productLabel}\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(cleanName)} &lt;${escapeHtml(cleanEmail)}&gt;<br><strong>Interested in:</strong> ${escapeHtml(productLabel)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
  } catch (error) {
    console.error("Contact form send failed:", error);
    return NextResponse.json(
      {
        error: "Could not send your message. Please try again.",
        code: "send_failed",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
