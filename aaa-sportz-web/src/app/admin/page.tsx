import type { Metadata } from "next";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";
import { listEnquiries } from "@/lib/enquiries";
import { AdminLogin } from "./AdminLogin";
import { AdminDashboard } from "./AdminDashboard";
import "./admin.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin · Enquiries", robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  if (!(await isAdmin())) return <AdminLogin enabled={adminEnabled()} />;
  const { id } = await searchParams;
  let enquiries = null;
  try {
    enquiries = await listEnquiries();
  } catch (err) {
    console.error("[admin] could not read enquiries", err);
  }
  return <AdminDashboard initial={enquiries ?? []} storageError={!enquiries} openId={id} />;
}
