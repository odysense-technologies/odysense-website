/**
 * Lead storage (server-side only). Every contact-form and callback lead is saved here by app/api/contact,
 * whether or not the email went out, and read back by the private leads page (/tools/leads/ via app/api/leads).
 *
 * Storage: the site's Neon Postgres database (DATABASE_URL or POSTGRES_URL, shared with the live game).
 * The `leads` table auto-creates; columns added later (status, note, lang) are added in place.
 */

export type Q = (text: string, params?: unknown[]) => Promise<Record<string, unknown>[]>;

export const LEAD_STATUSES = ["new", "contacted", "won", "closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type NewLead = {
  type: "contact" | "callback";
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  page: string;
  lang: string;
};

export type StoredLead = NewLead & { id: number; createdAt: string; status: LeadStatus; note: string };

export const LEADS_DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

/** Builds the store on any query function (Neon in production; a plain Postgres client in tests). */
export function createLeadsStore(connect: () => Promise<Q>) {
  let ready: Promise<void> | null = null;
  async function db(): Promise<Q> {
    const q = await connect();
    ready ??= (async () => {
      await q(`CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        type TEXT, name TEXT, email TEXT, phone TEXT,
        company TEXT, service TEXT, message TEXT, page TEXT
      )`);
      await q(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new'`);
      await q(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS note TEXT NOT NULL DEFAULT ''`);
      await q(`ALTER TABLE leads ADD COLUMN IF NOT EXISTS lang TEXT NOT NULL DEFAULT ''`);
    })().catch((e) => {
      ready = null;
      throw e;
    });
    await ready;
    return q;
  }

  return {
    async add(l: NewLead) {
      await (
        await db()
      )(`INSERT INTO leads (type, name, email, phone, company, service, message, page, lang) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [
        l.type,
        l.name,
        l.email,
        l.phone,
        l.company,
        l.service,
        l.message,
        l.page,
        l.lang,
      ]);
    },
    async list(limit = 2000): Promise<StoredLead[]> {
      const rows = await (
        await db()
      )(
        `SELECT id, created_at, type, name, email, phone, company, service, message, page, status, note, lang
         FROM leads ORDER BY created_at DESC, id DESC LIMIT $1`,
        [limit],
      );
      const s = (v: unknown) => (v == null ? "" : String(v));
      return rows.map((r) => ({
        id: Number(r.id),
        createdAt: r.created_at ? new Date(String(r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at)).toISOString() : "",
        type: s(r.type) === "callback" ? "callback" : "contact",
        name: s(r.name),
        email: s(r.email),
        phone: s(r.phone),
        company: s(r.company),
        service: s(r.service),
        message: s(r.message),
        page: s(r.page),
        lang: s(r.lang),
        status: (LEAD_STATUSES as readonly string[]).includes(s(r.status)) ? (s(r.status) as LeadStatus) : "new",
        note: s(r.note),
      }));
    },
    async update(id: number, status: LeadStatus, note: string) {
      await (await db())(`UPDATE leads SET status = $2, note = $3 WHERE id = $1`, [id, status, note]);
    },
    async remove(id: number) {
      await (await db())(`DELETE FROM leads WHERE id = $1`, [id]);
    },
  };
}

export const leadsStore = createLeadsStore(async () => {
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(LEADS_DB_URL);
  return (text, params = []) => sql(text, params) as Promise<Record<string, unknown>[]>;
});
