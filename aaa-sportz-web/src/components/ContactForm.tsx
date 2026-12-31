"use client";

import { useState } from "react";
import { SERVICES } from "@/data/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" | "sending" | "ok" | "err"; msg?: string };

const BUDGETS = ["To be discussed", "Under ₹25 lakh", "₹25 – 75 lakh", "₹75 lakh – 3 crore", "₹3 crore +"];

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const errs: Errors = {};
    if (!data.name?.trim()) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) errs.email = "Please enter a valid email.";
    if ((data.message ?? "").trim().length < 10) errs.message = "A line or two about the event helps us respond faster.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      form.reset();
      setStatus({ kind: "ok", msg: "Thank you — your brief is with our team. We usually reply within one working day." });
    } catch (err) {
      setStatus({ kind: "err", msg: err instanceof Error ? err.message : "Something went wrong. Please call or email us instead." });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input className="hp" type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__row">
        <div className={`field${errors.name ? " has-err" : ""}`}>
          <label htmlFor="f-name">Full name *</label>
          <input id="f-name" name="name" placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <span className="field__err">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="f-org">Organisation</label>
          <input id="f-org" name="org" placeholder="Company / league / federation" autoComplete="organization" />
        </div>
      </div>
      <div className="form__row">
        <div className={`field${errors.email ? " has-err" : ""}`}>
          <label htmlFor="f-email">Email *</label>
          <input id="f-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <span className="field__err">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone</label>
          <input id="f-phone" name="phone" type="tel" placeholder="+91" autoComplete="tel" />
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-service">Service required</label>
          <select id="f-service" name="service" defaultValue="Full event delivery">
            <option>Full event delivery</option>
            {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-budget">Budget range</label>
          <select id="f-budget" name="budget" defaultValue={BUDGETS[0]}>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-city">Venue city</label>
          <input id="f-city" name="city" placeholder="e.g. Mumbai, Guwahati, Kochi" />
        </div>
        <div className="field">
          <label htmlFor="f-date">Event date</label>
          <input id="f-date" name="date" type="date" />
        </div>
      </div>
      <div className={`field${errors.message ? " has-err" : ""}`}>
        <label htmlFor="f-msg">Brief *</label>
        <textarea id="f-msg" name="message" placeholder="Property, dates, scale, deliverables and anything already locked in." aria-invalid={!!errors.message} />
        {errors.message && <span className="field__err">{errors.message}</span>}
      </div>
      {status.kind === "ok" && <div className="form__status form__status--ok" role="status">{status.msg}</div>}
      {status.kind === "err" && <div className="form__status form__status--err" role="alert">{status.msg}</div>}
      <div className="btn-row">
        <button className="btn" type="submit" disabled={status.kind === "sending"}>
          <span>{status.kind === "sending" ? "Sending…" : "Send enquiry"}</span>
          <span className="arw">→</span>
        </button>
      </div>
    </form>
  );
}
