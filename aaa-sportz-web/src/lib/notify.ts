import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Enquiry } from "./enquiries";

/**
 * Emails a new enquiry to the admin inbox(es).
 *  - SMTP (Zoho / Gmail / Hostinger / any mailbox): set SMTP_HOST, SMTP_USER, SMTP_PASS
 *  - or Resend (https://resend.com): set RESEND_API_KEY
 * Recipients: ADMIN_EMAIL (comma-separated for several people), falling back to CONTACT_TO_EMAIL.
 */

const LABELS: [keyof Enquiry, string][] = [
  ["name", "Name"],
  ["org", "Organisation"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["service", "Service"],
  ["budget", "Budget"],
  ["city", "Venue city"],
  ["date", "Event date"],
];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function recipients() {
  return (process.env.ADMIN_EMAIL || process.env.CONTACT_TO_EMAIL || "info@aaasportz.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function render(e: Enquiry) {
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const adminUrl = site ? `${site}/admin?id=${e.id}` : "";
  const when = new Date(e.receivedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const rows = LABELS.filter(([k]) => e[k])
    .map(([k, label]) => `<tr><td style="padding:8px 16px 8px 0;color:#777;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:8px 0;color:#111">${esc(String(e[k]))}</td></tr>`)
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#111">
  <div style="background:#060607;padding:18px 24px;border-radius:10px 10px 0 0"><span style="color:#ffe600;font-weight:700;letter-spacing:.08em">AAA SPORTZ</span><span style="color:#aaa"> · New project enquiry</span></div>
  <div style="border:1px solid #e5e5e5;border-top:0;padding:24px;border-radius:0 0 10px 10px">
    <p style="margin:0 0 16px;color:#555;font-size:13px">Received ${esc(when)} IST</p>
    <table style="border-collapse:collapse;font-size:15px">${rows}</table>
    <h3 style="margin:22px 0 8px;font-size:14px;color:#777;text-transform:uppercase;letter-spacing:.06em">Brief</h3>
    <div style="white-space:pre-wrap;background:#f6f6f4;padding:16px;border-radius:8px;font-size:15px;line-height:1.55">${esc(e.message)}</div>
    <p style="margin:24px 0 0">
      <a href="mailto:${esc(e.email)}" style="background:#ffe600;color:#060607;padding:11px 18px;border-radius:999px;text-decoration:none;font-weight:700;font-size:14px">Reply to ${esc(e.name.split(" ")[0])}</a>
      ${adminUrl ? `&nbsp; <a href="${esc(adminUrl)}" style="color:#060607;font-size:14px">Open in admin →</a>` : ""}
    </p>
  </div></div>`;
  const text = [
    `New project enquiry — ${when} IST`,
    ...LABELS.filter(([k]) => e[k]).map(([k, label]) => `${label}: ${e[k]}`),
    "",
    "Brief:",
    e.message,
    adminUrl ? `\nOpen in admin: ${adminUrl}` : "",
  ].join("\n");
  const subject = `New enquiry — ${e.name}${e.org ? ` (${e.org})` : ""}${e.service ? ` · ${e.service}` : ""}`;
  return { subject, html, text };
}

/** Returns which channel delivered the mail, or "none" when no mail provider is configured. */
export async function notifyAdmin(e: Enquiry): Promise<"smtp" | "resend" | "none"> {
  const { subject, html, text } = render(e);
  const to = recipients();

  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transport.sendMail({
      from: process.env.CONTACT_FROM_EMAIL || `AAA Sportz Website <${process.env.SMTP_USER}>`,
      to,
      replyTo: e.email,
      subject,
      html,
      text,
    });
    return "smtp";
  }

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "AAA Sportz Website <onboarding@resend.dev>",
        to,
        reply_to: e.email,
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return "resend";
  }

  // Local development without a mailbox: keep a copy of the email to open in a browser.
  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), "data", "outbox");
    await mkdir(dir, { recursive: true });
    const file = path.join(dir, `${e.receivedAt.replace(/[:.]/g, "-")}-${e.id.slice(0, 8)}.html`);
    await writeFile(file, `<!doctype html><meta charset="utf-8"><p style="font:14px Arial">To: ${esc(to.join(", "))}<br>Subject: ${esc(subject)}</p>${html}`);
    console.log(`[contact] no mailbox configured, email preview saved: ${file}`);
  }

  return "none";
}
