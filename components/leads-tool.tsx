"use client";

import { useMemo, useState, type FormEvent } from "react";

/**
 * Private leads inbox (/tools/leads/). The password is checked by app/api/leads on every request and kept
 * only in this page's memory: reloading the page asks for it again. Nothing is stored in the browser.
 */

type Status = "new" | "contacted" | "won" | "closed";
type Lead = {
  id: number;
  createdAt: string;
  type: "contact" | "callback";
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  page: string;
  lang: string;
  status: Status;
  note: string;
};

const STATUSES: { id: Status; label: string }[] = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "won", label: "Won" },
  { id: "closed", label: "Closed" },
];

const ERRORS: Record<string, string> = {
  "not-configured": "The leads page isn't switched on yet. Add a LEADS_PASSWORD environment variable (12+ characters) in Vercel, then redeploy.",
  "wrong-password": "That password isn't right.",
  "no-storage": "The database isn't connected, so there are no stored leads to show.",
  server: "The server couldn't load the leads. Try again in a minute.",
};

const DAY = 86_400_000;
const when = (iso: string) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Qatar", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "";
const waLink = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 ? `https://wa.me/${digits}` : "";
};
const csvCell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

export function LeadsTool() {
  const [password, setPassword] = useState("");
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [type, setType] = useState<"all" | "contact" | "callback">("all");
  const [loadedAt, setLoadedAt] = useState("");

  async function call(body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, ...body }),
      });
      const data = await res.json().catch(() => ({ ok: false, error: "server" }));
      if (!data.ok) {
        setError(ERRORS[data.error] ?? ERRORS.server);
        if (data.error === "wrong-password") setLeads(null);
        return;
      }
      setLeads(data.leads);
      setLoadedAt(data.now);
    } catch {
      setError(ERRORS.server);
    } finally {
      setBusy(false);
    }
  }

  function signIn(e: FormEvent) {
    e.preventDefault();
    if (password) call({ action: "list" });
  }

  const shown = useMemo(() => {
    if (!leads) return [];
    const q = query.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (status === "all" || l.status === status) &&
        (type === "all" || l.type === type) &&
        (!q || [l.name, l.email, l.phone, l.company, l.service, l.message, l.page, l.note].some((v) => v.toLowerCase().includes(q))),
    );
  }, [leads, query, status, type]);

  const summary = useMemo(() => {
    const all = leads ?? [];
    const now = loadedAt ? new Date(loadedAt).getTime() : 0;
    const within = (days: number) => all.filter((l) => now - new Date(l.createdAt).getTime() <= days * DAY).length;
    const pages = new Map<string, number>();
    for (const l of all) {
      const p = l.page || "(unknown page)";
      pages.set(p, (pages.get(p) ?? 0) + 1);
    }
    return {
      total: all.length,
      week: within(7),
      month: within(30),
      open: all.filter((l) => l.status === "new").length,
      pages: [...pages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8),
    };
  }, [leads, loadedAt]);

  function exportCsv() {
    const head = ["Date (Doha)", "Type", "Name", "Email", "Phone", "Company", "Service", "Message", "Page", "Language", "Status", "Note"];
    const rows = shown.map((l) => [when(l.createdAt), l.type, l.name, l.email, l.phone, l.company, l.service, l.message, l.page, l.lang, l.status, l.note]);
    const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `odysense-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!leads) {
    return (
      <form className="review-form leads-login" onSubmit={signIn}>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus />
          <small>The LEADS_PASSWORD you set in Vercel. It isn't saved on this device.</small>
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy || !password}>
          {busy ? "Checking…" : "Open leads →"}
        </button>
      </form>
    );
  }

  return (
    <div className="leads">
      <div className="stat-row leads-stats">
        <div className="stat">
          <b>{summary.total}</b>
          <span>leads stored</span>
        </div>
        <div className="stat">
          <b>{summary.week}</b>
          <span>in the last 7 days · {summary.month} in 30 days</span>
        </div>
        <div className="stat">
          <b>{summary.open}</b>
          <span>still marked new</span>
        </div>
      </div>

      {summary.pages.length > 0 && (
        <div className="card leads-sources">
          <h3>Where leads came from</h3>
          <ul>
            {summary.pages.map(([page, n]) => (
              <li key={page}>
                <span>{page}</span>
                <b>{n}</b>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="review-form leads-bar">
        <input type="search" placeholder="Search name, email, phone, message…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search leads" />
        <select value={status} onChange={(e) => setStatus(e.target.value as Status | "all")} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value as "all" | "contact" | "callback")} aria-label="Filter by type">
          <option value="all">Forms and callbacks</option>
          <option value="contact">Contact form</option>
          <option value="callback">Callback requests</option>
        </select>
        <button type="button" className="btn btn-secondary" onClick={() => call({ action: "list" })} disabled={busy}>
          Refresh
        </button>
        <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!shown.length}>
          Export CSV
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}

      {shown.length === 0 ? (
        <p className="leads-empty">{leads.length ? "No leads match these filters." : "No leads stored yet. New enquiries will appear here as they arrive."}</p>
      ) : (
        <div className="cmp-table-wrap">
          <table className="cmp-table leads-table">
            <thead>
              <tr>
                <th>Received</th>
                <th>Lead</th>
                <th>Enquiry</th>
                <th>Source</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((l) => (
                <LeadRow key={l.id} lead={l} busy={busy} onSave={(s, note) => call({ action: "update", id: l.id, status: s, note })} onDelete={() => call({ action: "delete", id: l.id })} />
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="form-note">
        Showing {shown.length} of {leads.length}. Times are Doha time. Enquiries from before storage was switched on are only in your email.
      </p>
    </div>
  );
}

function LeadRow({ lead: l, busy, onSave, onDelete }: { lead: Lead; busy: boolean; onSave: (s: Status, note: string) => void; onDelete: () => void }) {
  const [note, setNote] = useState(l.note);
  const wa = waLink(l.phone);
  return (
    <tr className={l.status === "new" ? "is-new" : undefined}>
      <td className="leads-when">
        {when(l.createdAt)}
        <small>{l.type === "callback" ? "Callback request" : "Contact form"}</small>
      </td>
      <th scope="row">
        {l.name}
        {l.company && <small>{l.company}</small>}
        {l.email && (
          <a href={`mailto:${l.email}`} className="leads-link">
            {l.email}
          </a>
        )}
        {l.phone && (
          <span className="leads-phone">
            <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="leads-link">
              {l.phone}
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener" className="leads-link">
                WhatsApp
              </a>
            )}
          </span>
        )}
      </th>
      <td className="leads-msg">
        {l.service && <b>{l.service}</b>}
        {l.message && <p>{l.message}</p>}
      </td>
      <td className="leads-src">
        {l.page || "-"}
        {l.lang === "ar" && <small>Arabic site</small>}
      </td>
      <td className="leads-status">
        <select value={l.status} onChange={(e) => onSave(e.target.value as Status, note)} disabled={busy} aria-label={`Status for ${l.name}`}>
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note !== l.note && onSave(l.status, note)} placeholder="Note" rows={2} maxLength={1000} aria-label={`Note for ${l.name}`} />
        <button
          type="button"
          className="leads-del"
          disabled={busy}
          onClick={() => {
            if (window.confirm(`Delete the lead from ${l.name}? This can't be undone.`)) onDelete();
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
