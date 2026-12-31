"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogin({ enabled }: { enabled: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(json.error ?? "Could not log in.");
    router.refresh();
  }

  return (
    <div className="adm-login">
      <form className="adm-login__card" onSubmit={onSubmit}>
        <Image src="/brand/new1.png" alt="AAA Sportz" width={600} height={200} priority style={{ height: 44, width: "auto" }} />
        <div>
          <h1 className="display d3">Admin</h1>
          <p className="body" style={{ marginTop: 8 }}>Project enquiries from the website.</p>
        </div>
        {enabled ? (
          <>
            <div className="field">
              <label htmlFor="adm-pw">Password</label>
              <input id="adm-pw" name="password" type="password" autoComplete="current-password" autoFocus required />
            </div>
            {error && <div className="form__status form__status--err" role="alert">{error}</div>}
            <button className="btn" type="submit" disabled={busy}>
              <span>{busy ? "Checking…" : "Log in"}</span>
              <span className="arw">→</span>
            </button>
          </>
        ) : (
          <div className="form__status form__status--err">
            Admin is switched off. Add <code>ADMIN_PASSWORD=…</code> to the server&rsquo;s <code>.env.local</code> (or hosting
            environment variables) and restart the site.
          </div>
        )}
      </form>
    </div>
  );
}
