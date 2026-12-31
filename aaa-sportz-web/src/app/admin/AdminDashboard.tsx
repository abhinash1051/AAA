"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Enquiry, EnquiryStatus } from "@/lib/enquiries";

const STATUS_LABEL: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  "in-discussion": "In discussion",
  won: "Won",
  lost: "Lost",
};
const STATUS_KEYS = Object.keys(STATUS_LABEL) as EnquiryStatus[];
const POLL_MS = 30_000;

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function whatsapp(phone?: string) {
  let d = (phone ?? "").replace(/\D/g, "");
  if (d.length === 10) d = `91${d}`;
  if (d.length === 11 && d.startsWith("0")) d = `91${d.slice(1)}`;
  return d.length >= 11 ? `https://wa.me/${d}` : null;
}

export function AdminDashboard({ initial, storageError, openId }: { initial: Enquiry[]; storageError: boolean; openId?: string }) {
  const router = useRouter();
  const [list, setList] = useState(initial);
  const [selId, setSelId] = useState<string | null>(openId && initial.some((e) => e.id === openId) ? openId : null);
  const [filter, setFilter] = useState<EnquiryStatus | "all">("all");
  const [q, setQ] = useState("");
  const [toast, setToast] = useState("");
  const [alerts, setAlerts] = useState<NotificationPermission | "unsupported">("default");
  const known = useRef(new Set(initial.map((e) => e.id)));

  useEffect(() => {
    setAlerts(typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  }, []);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  }, []);

  // poll for new enquiries while the dashboard is open
  const refresh = useCallback(async (manual = false) => {
    const res = await fetch("/api/admin/enquiries", { cache: "no-store" });
    if (res.status === 401) return router.refresh();
    if (!res.ok) return manual && flash("Could not refresh.");
    const { enquiries } = (await res.json()) as { enquiries: Enquiry[] };
    const fresh = enquiries.filter((e) => !known.current.has(e.id));
    enquiries.forEach((e) => known.current.add(e.id));
    setList(enquiries);
    if (fresh.length) {
      const msg = fresh.length === 1 ? `New enquiry from ${fresh[0].name}` : `${fresh.length} new enquiries`;
      flash(msg);
      if (typeof Notification !== "undefined" && Notification.permission === "granted" && document.hidden) {
        new Notification("AAA Sportz — " + msg, { body: fresh[0].service ?? fresh[0].message.slice(0, 120), icon: "/brand/aaa-logo.png" });
      }
    } else if (manual) flash("Up to date.");
  }, [flash, router]);

  useEffect(() => {
    const t = window.setInterval(() => refresh(), POLL_MS);
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("focus", onFocus);
    };
  }, [refresh]);

  const counts = useMemo(() => {
    const week = Date.now() - 7 * 86400_000;
    return {
      total: list.length,
      new: list.filter((e) => e.status === "new").length,
      week: list.filter((e) => new Date(e.receivedAt).getTime() > week).length,
      won: list.filter((e) => e.status === "won").length,
    };
  }, [list]);

  useEffect(() => {
    document.title = counts.new ? `(${counts.new}) Enquiries · AAA Sportz Admin` : "Enquiries · AAA Sportz Admin";
  }, [counts.new]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return list.filter(
      (e) =>
        (filter === "all" || e.status === filter) &&
        (!needle || [e.name, e.org, e.email, e.phone, e.city, e.service, e.message].some((v) => v?.toLowerCase().includes(needle))),
    );
  }, [list, filter, q]);

  const sel = list.find((e) => e.id === selId) ?? null;

  async function patch(id: string, body: { status?: EnquiryStatus; notes?: string }) {
    const res = await fetch("/api/admin/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...body }) });
    if (res.status === 401) return router.refresh();
    if (!res.ok) return flash("Could not save.");
    const { enquiry } = (await res.json()) as { enquiry: Enquiry };
    setList((l) => l.map((e) => (e.id === id ? enquiry : e)));
    flash("Saved.");
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) return flash("Could not delete.");
    setList((l) => l.filter((e) => e.id !== id));
    setSelId(null);
    flash("Deleted.");
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  async function enableAlerts() {
    if (typeof Notification === "undefined") return;
    setAlerts(await Notification.requestPermission());
  }

  function open(e: Enquiry) {
    setSelId(e.id);
  }

  return (
    <div className={`adm${sel ? " has-sel" : ""}`}>
      <header className="adm__top">
        <div className="adm__brand">
          <Image src="/brand/new1.png" alt="AAA Sportz" width={600} height={200} style={{ height: 34, width: "auto" }} />
          <span className="mono">Admin</span>
        </div>
        <div className="adm__actions">
          {alerts === "default" && (
            <button className="pill" onClick={enableAlerts} title="Show a desktop notification when a new enquiry arrives">Enable alerts</button>
          )}
          <button className="pill" onClick={() => refresh(true)}>Refresh</button>
          <a className="pill" href="/api/admin/enquiries?format=csv">Export CSV</a>
          <a className="pill hide-sm" href="/" target="_blank" rel="noreferrer">View site ↗</a>
          <button className="pill" onClick={logout}>Log out</button>
        </div>
      </header>

      {storageError && (
        <div className="form__status form__status--err adm__warn">
          Could not read saved enquiries from the server disk. New enquiries are still emailed to the admin inbox — check the
          hosting supports a writable disk (see the setup notes).
        </div>
      )}

      <section className="adm__stats">
        <div><b>{counts.total}</b><span>Total enquiries</span></div>
        <div className="is-hot"><b>{counts.new}</b><span>New · not actioned</span></div>
        <div><b>{counts.week}</b><span>Last 7 days</span></div>
        <div><b>{counts.won}</b><span>Won</span></div>
      </section>

      <div className="adm__tools">
        <input className="adm__search" type="search" placeholder="Search name, company, city, brief…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="filters">
          {(["all", ...STATUS_KEYS] as const).map((s) => (
            <button key={s} className={`filter${filter === s ? " is-active" : ""}`} onClick={() => setFilter(s)}>
              {s === "all" ? "All" : STATUS_LABEL[s]}
              <span style={{ opacity: 0.5, marginLeft: 6 }}>{s === "all" ? list.length : list.filter((e) => e.status === s).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="adm__body">
        <ul className="adm__list" data-lenis-prevent>
          {shown.length === 0 && <li className="adm__empty">{list.length ? "No enquiries match." : "No enquiries yet. They appear here as soon as someone sends the contact form."}</li>}
          {shown.map((e) => (
            <li key={e.id}>
              <button className={`adm__item${e.id === selId ? " is-sel" : ""}${e.status === "new" ? " is-new" : ""}`} onClick={() => open(e)}>
                <div className="adm__item-top">
                  <strong>{e.name}</strong>
                  <span className="mono">{ago(e.receivedAt)}</span>
                </div>
                <div className="adm__item-sub">{[e.org, e.city].filter(Boolean).join(" · ") || e.email}</div>
                <div className="adm__item-tags">
                  <span className={`adm__badge adm__badge--${e.status}`}>{STATUS_LABEL[e.status]}</span>
                  {e.service && <span className="adm__tag">{e.service}</span>}
                  {e.budget && e.budget !== "To be discussed" && <span className="adm__tag">{e.budget}</span>}
                </div>
              </button>
            </li>
          ))}
        </ul>

        <section className="adm__detail" data-lenis-prevent>
          {sel ? <Detail key={sel.id} e={sel} onBack={() => setSelId(null)} onPatch={patch} onDelete={remove} /> : <div className="adm__empty">Select an enquiry to see the full project details.</div>}
        </section>
      </div>

      {toast && <div className="adm__toast" role="status">{toast}</div>}
    </div>
  );
}

function Detail({
  e,
  onBack,
  onPatch,
  onDelete,
}: {
  e: Enquiry;
  onBack: () => void;
  onPatch: (id: string, body: { status?: EnquiryStatus; notes?: string }) => Promise<void>;
  onDelete: (id: string) => void;
}) {
  const [notes, setNotes] = useState(e.notes ?? "");
  const wa = whatsapp(e.phone);
  const subject = encodeURIComponent(`Re: your ${e.service ?? "project"} enquiry — AAA Sportz`);
  const rows: [string, React.ReactNode][] = [
    ["Email", <a key="m" href={`mailto:${e.email}?subject=${subject}`}>{e.email}</a>],
    ["Phone", e.phone ? <a key="p" href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}>{e.phone}</a> : "—"],
    ["Organisation", e.org || "—"],
    ["Service", e.service || "—"],
    ["Budget", e.budget || "—"],
    ["Venue city", e.city || "—"],
    ["Event date", e.date ? new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—"],
    ["Received", `${fmt(e.receivedAt)} IST`],
  ];

  return (
    <article className="adm-d">
      <button className="adm-d__back link" onClick={onBack}>← All enquiries</button>
      <div className="adm-d__head">
        <div>
          <h2 className="display d2">{e.name}</h2>
          {e.org && <p className="lead" style={{ color: "var(--muted)" }}>{e.org}</p>}
        </div>
        <select className="adm-d__status" value={e.status} onChange={(ev) => onPatch(e.id, { status: ev.target.value as EnquiryStatus })} aria-label="Status">
          {STATUS_KEYS.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </div>

      <div className="btn-row">
        <a className="btn btn--sm" href={`mailto:${e.email}?subject=${subject}`}><span>Reply by email</span><span className="arw">→</span></a>
        {e.phone && <a className="btn btn--sm btn--ghost" href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}><span>Call</span></a>}
        {wa && <a className="btn btn--sm btn--ghost" href={wa} target="_blank" rel="noreferrer"><span>WhatsApp</span></a>}
      </div>

      <dl className="adm-d__grid">
        {rows.map(([k, v]) => (
          <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      <div>
        <h3 className="mono adm-d__h">Project brief</h3>
        <p className="adm-d__brief">{e.message}</p>
      </div>

      <div className="field">
        <label htmlFor="adm-notes">Internal notes (only visible here)</label>
        <textarea id="adm-notes" value={notes} onChange={(ev) => setNotes(ev.target.value)} placeholder="Call summary, quote sent, follow-up date…" />
      </div>
      <div className="btn-row adm-d__foot">
        <button className="btn btn--sm" onClick={() => onPatch(e.id, { notes })} disabled={notes === (e.notes ?? "")}><span>Save notes</span></button>
        <button className="btn btn--sm btn--ghost adm-d__del" onClick={() => onDelete(e.id)}><span>Delete</span></button>
      </div>
      {e.updatedAt && <p className="mono" style={{ fontSize: 11 }}>Last updated {fmt(e.updatedAt)} IST</p>}
    </article>
  );
}
