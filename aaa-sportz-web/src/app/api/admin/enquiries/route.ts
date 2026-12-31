import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { STATUSES, deleteEnquiry, listEnquiries, updateEnquiry, type EnquiryStatus } from "@/lib/enquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const denied = () => NextResponse.json({ error: "Please log in again." }, { status: 401 });

const CSV_COLS = ["receivedAt", "status", "name", "org", "email", "phone", "service", "budget", "city", "date", "message", "notes"] as const;
const csvCell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

/** GET: list as JSON, or ?format=csv to download for Excel */
export async function GET(req: Request) {
  if (!(await isAdmin())) return denied();
  const list = await listEnquiries();
  if (new URL(req.url).searchParams.get("format") === "csv") {
    const csv = [CSV_COLS.join(","), ...list.map((e) => CSV_COLS.map((k) => csvCell(e[k])).join(","))].join("\r\n");
    return new NextResponse("\uFEFF" + csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="aaa-sportz-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }
  return NextResponse.json({ enquiries: list });
}

/** PATCH { id, status?, notes? } */
export async function PATCH(req: Request) {
  if (!(await isAdmin())) return denied();
  const body = (await req.json().catch(() => ({}))) as { id?: string; status?: string; notes?: string };
  if (!body.id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  if (body.status && !STATUSES.includes(body.status as EnquiryStatus)) return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  const item = await updateEnquiry(body.id, { status: body.status as EnquiryStatus | undefined, notes: body.notes });
  return item ? NextResponse.json({ enquiry: item }) : NextResponse.json({ error: "Not found." }, { status: 404 });
}

/** DELETE ?id= */
export async function DELETE(req: Request) {
  if (!(await isAdmin())) return denied();
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  return (await deleteEnquiry(id)) ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found." }, { status: 404 });
}
