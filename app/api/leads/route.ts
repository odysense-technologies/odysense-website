import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { LEAD_STATUSES, LEADS_DB_URL, leadsStore, type LeadStatus } from "@/lib/leads";

/**
 * Private leads API for /tools/leads/. Every request carries the password, checked server-side against the
 * LEADS_PASSWORD environment variable (set in Vercel; never in the code). Until it is set (12+ characters),
 * the API refuses everything. Actions: list | update (status, note) | delete.
 */
export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
const digest = (s: string) => createHash("sha256").update(s).digest();

function passwordOk(input: unknown): boolean {
  const pw = process.env.LEADS_PASSWORD ?? "";
  if (typeof input !== "string" || !input) return false;
  return timingSafeEqual(digest(input), digest(pw));
}

export async function POST(req: Request) {
  const pw = process.env.LEADS_PASSWORD ?? "";
  if (pw.length < 12) return json({ ok: false, error: "not-configured" }, 503);

  let body: { password?: unknown; action?: unknown; id?: unknown; status?: unknown; note?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad-request" }, 400);
  }
  if (!passwordOk(body.password)) {
    await new Promise((r) => setTimeout(r, 1200)); // slow down guessing
    return json({ ok: false, error: "wrong-password" }, 401);
  }
  if (!LEADS_DB_URL) return json({ ok: false, error: "no-storage" }, 503);

  try {
    const action = typeof body.action === "string" ? body.action : "list";
    const id = Number(body.id);
    if (action === "update") {
      const status = String(body.status) as LeadStatus;
      if (!Number.isInteger(id) || !(LEAD_STATUSES as readonly string[]).includes(status)) return json({ ok: false, error: "bad-request" }, 400);
      const note = typeof body.note === "string" ? body.note.slice(0, 1000) : "";
      await leadsStore.update(id, status, note);
    } else if (action === "delete") {
      if (!Number.isInteger(id)) return json({ ok: false, error: "bad-request" }, 400);
      await leadsStore.remove(id);
    } else if (action !== "list") {
      return json({ ok: false, error: "bad-request" }, 400);
    }
    return json({ ok: true, now: new Date().toISOString(), leads: await leadsStore.list() });
  } catch (e) {
    console.error("leads API failed", e);
    return json({ ok: false, error: "server" }, 500);
  }
}
