import postgres from "postgres";
import bcrypt from "bcryptjs";

let cachedSql: ReturnType<typeof postgres> | null = null;

function getSql() {
  if (cachedSql) return cachedSql;
  const url = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!url) {
    throw new Error("POSTGRES_URL is not set — the CRM database isn't configured yet.");
  }
  cachedSql = postgres(url, { ssl: "require" });
  return cachedSql;
}

export type CrmUser = {
  id: string;
  name: string;
  username: string;
  isAdmin: boolean;
  createdAt: string;
  /** קמפיינים שהמשתמש רשאי לראות (source_slug). null/ריק = כל הקמפיינים. */
  allowedSources: string[] | null;
};

type CrmUserRow = {
  id: string;
  name: string;
  username: string;
  is_admin: boolean;
  created_at: string;
  allowed_sources: string[] | null;
};

function rowToUser(row: CrmUserRow): CrmUser {
  return {
    id: row.id,
    name: row.name,
    username: row.username,
    isAdmin: row.is_admin,
    createdAt: row.created_at,
    allowedSources: row.allowed_sources && row.allowed_sources.length > 0 ? row.allowed_sources : null,
  };
}

function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

export async function listCrmUsers(): Promise<CrmUser[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, username, is_admin, created_at, allowed_sources FROM crm_users ORDER BY created_at ASC
  `) as unknown as CrmUserRow[];
  return rows.map(rowToUser);
}

export async function getCrmUserByUsername(
  username: string,
): Promise<{ id: string; name: string; username: string; passwordHash: string; isAdmin: boolean; allowedSources: string[] | null } | null> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, name, username, password_hash, is_admin, allowed_sources FROM crm_users WHERE username = ${normalizeUsername(username)}
  `) as unknown as { id: string; name: string; username: string; password_hash: string; is_admin: boolean; allowed_sources: string[] | null }[];
  const row = rows[0];
  if (!row) return null;
  return { id: row.id, name: row.name, username: row.username, passwordHash: row.password_hash, isAdmin: row.is_admin, allowedSources: row.allowed_sources && row.allowed_sources.length > 0 ? row.allowed_sources : null };
}

/** טוען את הקמפיינים המותרים למשתמש לפי id — נקרא בכל בקשה כדי ששינוי הרשאה
 * ייכנס לתוקף מיד (ה-token חי 30 יום). מחזיר null אם המשתמש רשאי לכל הקמפיינים. */
export async function getUserAllowedSources(userId: string): Promise<string[] | null> {
  const sql = getSql();
  const rows = (await sql`SELECT allowed_sources FROM crm_users WHERE id = ${userId}`) as unknown as { allowed_sources: string[] | null }[];
  const arr = rows[0]?.allowed_sources;
  return arr && arr.length > 0 ? arr : null;
}

export async function createCrmUser(input: {
  name: string;
  username: string;
  password: string;
  isAdmin: boolean;
  allowedSources?: string[] | null;
}): Promise<CrmUser> {
  const sql = getSql();
  const passwordHash = await bcrypt.hash(input.password, 10);
  const allowed = input.allowedSources && input.allowedSources.length > 0 ? input.allowedSources : null;
  const rows = (await sql`
    INSERT INTO crm_users (name, username, password_hash, is_admin, allowed_sources)
    VALUES (${input.name.trim()}, ${normalizeUsername(input.username)}, ${passwordHash}, ${input.isAdmin}, ${allowed})
    RETURNING id, name, username, is_admin, created_at, allowed_sources
  `) as unknown as CrmUserRow[];
  return rowToUser(rows[0]);
}

/** מעדכן את הקמפיינים המותרים למשתמש. null/ריק = כל הקמפיינים. */
export async function updateCrmUserAllowedSources(id: string, allowedSources: string[] | null): Promise<void> {
  const sql = getSql();
  const allowed = allowedSources && allowedSources.length > 0 ? allowedSources : null;
  await sql`UPDATE crm_users SET allowed_sources = ${allowed} WHERE id = ${id}`;
}

/** מונע מחיקת המנהל האחרון הנותר — היינו נועלים את כולם החוצה מה-CRM */
export async function deleteCrmUser(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const sql = getSql();
  const rows = (await sql`SELECT is_admin FROM crm_users WHERE id = ${id}`) as unknown as { is_admin: boolean }[];
  const user = rows[0];
  if (!user) return { ok: false, error: "not_found" };

  if (user.is_admin) {
    const [{ count }] = (await sql`
      SELECT COUNT(*)::int AS count FROM crm_users WHERE is_admin = true
    `) as unknown as { count: number }[];
    if (count <= 1) return { ok: false, error: "last_admin" };
  }

  await sql`DELETE FROM crm_users WHERE id = ${id}`;
  return { ok: true };
}

export async function resetCrmUserPassword(id: string, newPassword: string): Promise<void> {
  const sql = getSql();
  const passwordHash = await bcrypt.hash(newPassword, 10);
  await sql`UPDATE crm_users SET password_hash = ${passwordHash} WHERE id = ${id}`;
}

export async function verifyCrmUserPassword(
  username: string,
  password: string,
): Promise<{ id: string; name: string; isAdmin: boolean; allowedSources: string[] | null } | null> {
  const user = await getCrmUserByUsername(username);
  if (!user) return null;
  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) return null;
  return { id: user.id, name: user.name, isAdmin: user.isAdmin, allowedSources: user.allowedSources };
}
