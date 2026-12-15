import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * Lead capture endpoint. Receives contact-form and callback-popup submissions.
 * - Emails the lead via Resend (RESEND_API_KEY env var — server-side only)
 * - Stores the lead in the site's Postgres database (Neon, via DATABASE_URL or POSTGRES_URL, the same
 *   database as the live game), so a lead is kept even if the email fails
 * - GET ?status=1 reports whether email and storage are configured (booleans only: no leads, no secrets)
 *
 * SECURITY: never expose RESEND_API_KEY to the client. It must only exist
 * as a Vercel environment variable — never committed to the repository.
 */

const TO = process.env.CONTACT_TO ?? "contact@odysense.com";
// After verifying odysense.com in Resend, set CONTACT_FROM="Odysense Website <leads@odysense.com>"
const FROM = process.env.CONTACT_FROM ?? "Odysense Website <onboarding@resend.dev>";

type Lead = {
  type?: "contact" | "callback";
  name?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  website?: string; // honeypot
  page?: string;
  lang?: string; // "ar" for the Arabic site
};

/** Error messages in the visitor's language */
const ERRORS = {
  en: { fields: "Please fill in the required fields.", send: "Could not send right now — please WhatsApp or email us directly." },
  ar: { fields: "يرجى تعبئة الحقول المطلوبة.", send: "تعذّر الإرسال الآن. يرجى مراسلتنا على واتساب أو البريد الإلكتروني مباشرة." },
};

function esc(s: string) {
  return s.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c] as string));
}

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

async function storeLead(lead: Lead) {
  if (!DB_URL) return; // storage not configured — the email still goes out
  try {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(DB_URL);
    await sql`CREATE TABLE IF NOT EXISTS leads (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      type TEXT, name TEXT, email TEXT, phone TEXT,
      company TEXT, service TEXT, message TEXT, page TEXT
    )`;
    await sql`INSERT INTO leads (type, name, email, phone, company, service, message, page)
      VALUES (${lead.type ?? "contact"}, ${lead.name ?? ""}, ${lead.email ?? ""},
              ${`${lead.countryCode ?? ""} ${lead.phone ?? ""}`.trim()},
              ${lead.company ?? ""}, ${lead.service ?? ""}, ${lead.message ?? ""}, ${lead.page ?? ""})`;
  } catch (e) {
    console.error("Lead storage failed (email still sent):", e);
  }
}

/** Health check for the lead pipeline (Actions → Live check prints it). Configuration only, never data. */
export async function GET(req: Request) {
  if (!new URL(req.url).searchParams.get("status")) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json(
    {
      ok: true,
      emailKey: Boolean(process.env.RESEND_API_KEY),
      // Resend's test sender (onboarding@resend.dev) only delivers to the Resend account's own address
      testSender: FROM.includes("resend.dev"),
      toDomain: TO.split("@")[1] ?? "",
      storage: Boolean(DB_URL),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(req: Request) {
  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this
  if (lead.website) return NextResponse.json({ ok: true });

  const err = ERRORS[lead.lang === "ar" ? "ar" : "en"];
  const isCallback = lead.type === "callback";
  if (!lead.name || (isCallback ? !lead.phone : !lead.email || !lead.message)) {
    return NextResponse.json({ ok: false, error: err.fields }, { status: 422 });
  }

  const phone = `${lead.countryCode ?? ""} ${lead.phone ?? ""}`.trim();
  const subject = isCallback
    ? `📞 Callback request: ${lead.name} (${phone})${lead.lang === "ar" ? " [Arabic site]" : ""}`
    : `New website lead: ${lead.name}${lead.company ? ` — ${lead.company}` : ""}${lead.lang === "ar" ? " [Arabic site]" : ""}`;

  const html = `
    <h2>${isCallback ? "Free consultation callback request" : "New enquiry from odysense.com"}</h2>
    <table cellpadding="6" style="font-family:sans-serif;font-size:14px">
      <tr><td><b>Name</b></td><td>${esc(lead.name ?? "")}</td></tr>
      ${lead.email ? `<tr><td><b>Email</b></td><td>${esc(lead.email)}</td></tr>` : ""}
      ${phone ? `<tr><td><b>Phone</b></td><td>${esc(phone)}</td></tr>` : ""}
      ${lead.company ? `<tr><td><b>Company</b></td><td>${esc(lead.company)}</td></tr>` : ""}
      ${lead.service ? `<tr><td><b>Interested in</b></td><td>${esc(lead.service)}</td></tr>` : ""}
      ${lead.message ? `<tr><td><b>Message</b></td><td>${esc(lead.message)}</td></tr>` : ""}
      ${lead.page ? `<tr><td><b>From page</b></td><td>${esc(lead.page)}</td></tr>` : ""}
    </table>`;

  try {
    if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY not configured");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: lead.email || undefined,
      subject,
      html,
    });
    if (error) throw error;
  } catch (e) {
    console.error("Resend send failed:", e);
    await storeLead(lead); // still try to keep the lead
    return NextResponse.json(
      { ok: false, error: err.send },
      { status: 500 }
    );
  }

  await storeLead(lead);
  return NextResponse.json({ ok: true });
}
