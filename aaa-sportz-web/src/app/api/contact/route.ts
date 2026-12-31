import { NextResponse } from "next/server";
import { addEnquiry, type Enquiry, type EnquiryInput } from "@/lib/enquiries";
import { notifyAdmin } from "@/lib/notify";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // honeypot: bots fill every field
  if (clean(body.company_website)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many enquiries — please try again in a few minutes." }, { status: 429 });

  const data: EnquiryInput = {
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    org: clean(body.org),
    phone: clean(body.phone, 40),
    service: clean(body.service),
    budget: clean(body.budget),
    city: clean(body.city),
    date: clean(body.date, 20),
    message: clean(body.message, 5000),
  };

  if (!data.name) return NextResponse.json({ error: "Please tell us your name." }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 422 });
  if (data.message.length < 10) return NextResponse.json({ error: "Please add a short brief." }, { status: 422 });

  // 1) save it for the admin dashboard
  let record: Enquiry | null = null;
  try {
    record = await addEnquiry(data, { page: clean(req.headers.get("referer"), 300) || undefined });
  } catch (err) {
    console.error("[contact] could not save enquiry", err);
  }

  // 2) email the admin. Either channel succeeding is enough: the enquiry is not lost.
  let mailed = false;
  try {
    const via = await notifyAdmin(record ?? { ...data, id: "unsaved", receivedAt: new Date().toISOString(), status: "new" });
    mailed = via !== "none";
  } catch (err) {
    console.error("[contact] could not email enquiry", err);
  }

  if (!record && !mailed) {
    console.error("[contact] enquiry lost:", JSON.stringify(data));
    return NextResponse.json({ error: "We couldn't send that just now. Please email info@aaasportz.com." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
