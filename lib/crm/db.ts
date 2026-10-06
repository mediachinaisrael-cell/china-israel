import postgres from "postgres";
import type { Lead } from "./types";
import type { LeadStatus } from "./statuses";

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

/**
 * מריץ כתיבת JSONB על חיבור טרי וייעודי (ולא על ה-client המשותף ה-cached).
 * קריטי: sql.json() על client משותף תחת כתיבות מקבילות גורם ל-double-encoding —
 * העמודה נשמרת כמחרוזת ("[{...}]") במקום מערך, ואז ה-UI לא מציג את ההערות.
 * חיבור נפרד לכל כתיבה מבודד את המקביליות ומונע את השחיתות.
 */
async function withFreshSql<T>(
  fn: (sql: ReturnType<typeof postgres>) => Promise<T>,
): Promise<T> {
  const url = process.env.POSTGRES_URL || process.env.DATABASE_URL;
  if (!url) {
    throw new Error("POSTGRES_URL is not set — the CRM database isn't configured yet.");
  }
  const sql = postgres(url, { ssl: "require", max: 1 });
  try {
    return await fn(sql);
  } finally {
    await sql.end({ timeout: 5 });
  }
}

/** שורת מסד נתונים גולמית (snake_case) כפי שחוזרת מ-Postgres */
type LeadRow = {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  business_name: string | null;
  industry: string | null;
  initial_message: string | null;
  source_slug: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  landing_url: string | null;
  status: string;
  assigned_to: string | null;
  notes: unknown;
  status_history: unknown;
  created_at: string;
  updated_at: string;
  meta_leadgen_id: string | null;
  next_followup_at: string | null;
  followup_note: string | null;
  deal_value: string | null; // postgres.js מחזיר NUMERIC כמחרוזת
  deal_probability: string | null;
};

function rowToLead(row: LeadRow): Lead {
  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    businessName: row.business_name,
    industry: row.industry,
    initialMessage: row.initial_message,
    sourceSlug: row.source_slug,
    utmSource: row.utm_source,
    utmMedium: row.utm_medium,
    utmCampaign: row.utm_campaign,
    utmTerm: row.utm_term,
    utmContent: row.utm_content,
    landingUrl: row.landing_url,
    status: row.status as LeadStatus,
    assignedTo: row.assigned_to,
    notes: Array.isArray(row.notes) ? (row.notes as Lead["notes"]) : [],
    statusHistory: Array.isArray(row.status_history)
      ? (row.status_history as Lead["statusHistory"])
      : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    nextFollowupAt: row.next_followup_at,
    followupNote: row.followup_note,
    dealValue: row.deal_value === null ? null : Number(row.deal_value),
    dealProbability: (row.deal_probability as Lead["dealProbability"]) ?? null,
  };
}

export type CreateLeadInput = {
  fullName: string;
  phone: string;
  email: string | null;
  businessName: string | null;
  industry: string | null;
  initialMessage: string | null;
  sourceSlug: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  landingUrl: string | null;
};

export async function createLead(
  input: CreateLeadInput,
  opts: { metaLeadgenId?: string | null } = {},
): Promise<Lead> {
  const initialHistory = [
    { from: null, to: "new", changedBy: null, changedAt: new Date().toISOString() },
  ];
  const rows = await withFreshSql((sql) => sql`
    INSERT INTO leads (
      full_name, phone, email, business_name, industry, initial_message,
      source_slug, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
      landing_url, status, status_history, meta_leadgen_id
    ) VALUES (
      ${input.fullName}, ${input.phone}, ${input.email}, ${input.businessName},
      ${input.industry}, ${input.initialMessage}, ${input.sourceSlug},
      ${input.utmSource}, ${input.utmMedium}, ${input.utmCampaign}, ${input.utmTerm},
      ${input.utmContent}, ${input.landingUrl}, 'new', ${sql.json(initialHistory)},
      ${opts.metaLeadgenId ?? null}
    )
    RETURNING *
  ` as unknown as Promise<LeadRow[]>);
  return rowToLead(rows[0]);
}

/** בודק אם ליד עם אותו leadgen_id מ-Meta כבר נשמר — מונע כפילויות אם
 * Zapier שולח את אותו webhook פעמיים (retry) */
export async function hasLeadWithMetaLeadgenId(metaLeadgenId: string): Promise<boolean> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id FROM leads WHERE meta_leadgen_id = ${metaLeadgenId} LIMIT 1
  `) as unknown as { id: string }[];
  return rows.length > 0;
}

export type LeadFilters = {
  search?: string;
  status?: LeadStatus;
  sourceSlug?: string;
  /** הגבלת הרשאה: רק לידים מהקמפיינים האלה. null/undefined = כל הקמפיינים. */
  allowedSources?: string[] | null;
  assignedTo?: string;
  from?: string;
  to?: string;
  sort?: SortKey;
  dir?: "asc" | "desc";
};

/** רשימת המפתחות שאפשר למיין לפיהם, ממופים לשם העמודה האמיתי — כדי שלעולם
 * לא נכניס שם עמודה שהגיע מהמשתמש ישירות ל-SQL. */
export const SORT_COLUMNS = {
  name: "full_name",
  created: "created_at",
  updated: "updated_at",
  status: "status",
} as const;
export type SortKey = keyof typeof SORT_COLUMNS;
export function isSortKey(value: string): value is SortKey {
  return value in SORT_COLUMNS;
}

export async function listLeads(filters: LeadFilters = {}): Promise<Lead[]> {
  const sql = getSql();
  // מנרמלים מחרוזות ריקות ל-undefined: טופס ה-GET שולח את כל השדות תמיד,
  // כולל אלה שלא מולאו (למשל source=&assignedTo=&from=&to=), ובלעדי הנירמול
  // הזה כל סינון (גם חיפוש שם) היה נשבר כי `status = ''` לא מתאים לשום שורה.
  const search = filters.search?.trim() || undefined;
  const status = filters.status || undefined;
  const sourceSlug = filters.sourceSlug || undefined;
  const allowedSources = filters.allowedSources && filters.allowedSources.length > 0 ? filters.allowedSources : null;
  const assignedTo = filters.assignedTo || undefined;
  const from = filters.from || undefined;
  const to = filters.to || undefined;

  const rows = (await sql`
    SELECT * FROM leads
    WHERE
      (${search ? `%${search}%` : null}::text IS NULL
        OR full_name ILIKE ${search ? `%${search}%` : null}
        OR phone ILIKE ${search ? `%${search}%` : null}
        OR business_name ILIKE ${search ? `%${search}%` : null}
        OR email ILIKE ${search ? `%${search}%` : null})
      AND (${status ?? null}::text IS NULL OR status = ${status ?? null})
      AND (${sourceSlug ?? null}::text IS NULL OR source_slug = ${sourceSlug ?? null})
      AND (${allowedSources}::text[] IS NULL OR source_slug = ANY(${allowedSources}::text[]))
      AND (${assignedTo ?? null}::text IS NULL OR assigned_to = ${assignedTo ?? null})
      AND (${from ?? null}::timestamptz IS NULL OR created_at >= ${from ?? null}::timestamptz)
      AND (${to ?? null}::timestamptz IS NULL OR created_at <= ${to ?? null}::timestamptz)
    ORDER BY ${sql(SORT_COLUMNS[filters.sort ?? "created"])} ${filters.dir === "asc" ? sql`ASC` : sql`DESC`}
  `) as unknown as LeadRow[];
  return rows.map(rowToLead);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getLead(id: string): Promise<Lead | null> {
  // מזהה שלא בפורמט UUID תקין לעולם לא יימצא — מחזירים null בלי לפגוש
  // את מסד הנתונים כלל, כדי לא לגרום ל-Postgres לזרוק שגיאת cast (500).
  if (!UUID_RE.test(id)) return null;
  const sql = getSql();
  const rows = (await sql`SELECT * FROM leads WHERE id = ${id}`) as unknown as LeadRow[];
  return rows[0] ? rowToLead(rows[0]) : null;
}

export type UpdateLeadInput = {
  status?: LeadStatus;
  assignedTo?: string;
  addNote?: { text: string; author: string };
  changedBy?: string | null;
  /** תזכורת follow-up: אובייקט לקביעה, null לניקוי, undefined = ללא שינוי */
  setFollowup?: { at: string; note: string | null } | null;
  /** מעקב עסקה: undefined = ללא שינוי, null = ניקוי, מספר = שווי בדולר */
  dealValue?: number | null;
  dealProbability?: "low" | "medium" | "high" | null;
};

export async function updateLead(id: string, input: UpdateLeadInput): Promise<Lead | null> {
  const current = await getLead(id);
  if (!current) return null;

  let notes = current.notes;
  if (input.addNote) {
    notes = [
      ...notes,
      { text: input.addNote.text, author: input.addNote.author, createdAt: new Date().toISOString() },
    ];
  }

  let statusHistory = current.statusHistory;
  let status = current.status;
  if (input.status && input.status !== current.status) {
    status = input.status;
    statusHistory = [
      ...statusHistory,
      {
        from: current.status,
        to: input.status,
        changedBy: input.changedBy ?? null,
        changedAt: new Date().toISOString(),
      },
    ];
  }

  const assignedTo = input.assignedTo !== undefined ? input.assignedTo : current.assignedTo;
  const dealValue = input.dealValue !== undefined ? input.dealValue : current.dealValue;
  const dealProbability =
    input.dealProbability !== undefined ? input.dealProbability : current.dealProbability;

  // תזכורת follow-up: undefined = ללא שינוי, null = ניקוי, אובייקט = קביעה
  const nextFollowupAt =
    input.setFollowup === undefined
      ? current.nextFollowupAt
      : input.setFollowup === null
        ? null
        : input.setFollowup.at;
  const followupNote =
    input.setFollowup === undefined
      ? current.followupNote
      : input.setFollowup === null
        ? null
        : input.setFollowup.note;

  const rows = await withFreshSql((sql) => sql`
    UPDATE leads SET
      status = ${status},
      assigned_to = ${assignedTo},
      notes = ${sql.json(notes)},
      status_history = ${sql.json(statusHistory)},
      next_followup_at = ${nextFollowupAt},
      followup_note = ${followupNote},
      deal_value = ${dealValue},
      deal_probability = ${dealProbability},
      updated_at = now()
    WHERE id = ${id}
    RETURNING *
  ` as unknown as Promise<LeadRow[]>);
  return rows[0] ? rowToLead(rows[0]) : null;
}

/** לידים שהגיע/עבר זמן ה-follow-up שלהם (עד סוף היום), שאינם סגורים/לא-רלוונטיים.
 * משמש את ווידג'ט "משימות היום" בדשבורד. ממוין מהדחוף ביותר.
 * עמיד לכך שעמודות ה-followup עדיין לא נוספו (לפני הרצת setup-db.sql) —
 * במקרה כזה מחזיר רשימה ריקה במקום להפיל את כל הדשבורד. */
export async function listDueFollowups(
  allowedSources?: string[] | null,
  sourceSlug?: string | null,
): Promise<Lead[]> {
  const sql = getSql();
  const allowed = allowedSources && allowedSources.length > 0 ? allowedSources : null;
  const source = sourceSlug || null;
  try {
    const rows = (await sql`
      SELECT * FROM leads
      WHERE next_followup_at IS NOT NULL
        AND next_followup_at <= (date_trunc('day', now()) + interval '1 day')
        AND status NOT IN ('closed_won', 'not_relevant')
        AND (${allowed}::text[] IS NULL OR source_slug = ANY(${allowed}::text[]))
        AND (${source}::text IS NULL OR source_slug = ${source})
      ORDER BY next_followup_at ASC
    `) as unknown as LeadRow[];
    return rows.map(rowToLead);
  } catch (err) {
    // 42703 = undefined_column — העמודות טרם נוספו (setup-db.sql לא הורץ)
    if ((err as { code?: string })?.code === "42703") {
      console.warn("[db] followup columns missing — run scripts/setup-db.sql. Returning [].");
      return [];
    }
    throw err;
  }
}

export async function bulkUpdateStatus(
  ids: string[],
  status: LeadStatus,
  changedBy: string | null,
): Promise<number> {
  const sql = getSql();
  let updated = 0;
  // מבצעים אחד-אחד ולא במקביל (Promise.all). הערה: עברנו מ-sql.json() ל-
  // אותו client מקביל בין כמה updateLead בו-זמנית גורם ל-double-encoding
  // של status_history (הופך למחרוזת JSON במקום מערך אמיתי) — כשל אמיתי
  // בנתונים, לא רק תיאורטי. אם יתעדכן postgres.js ותאושר בטיחות מקביליות,
  // אפשר לשקול לשנות בחזרה — אבל לבדוק שוב באופן מפורש לפני כן.
  for (const id of ids) {
    const lead = await updateLead(id, { status, changedBy });
    if (lead) updated += 1;
  }
  return updated;
}

/** מחיקה אמיתית של לידים מה-DB לפי רשימת מזהים. בלתי הפיכה.
 * מחזיר את מספר הלידים שנמחקו בפועל. */
export async function deleteLeads(ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;
  const sql = getSql();
  const rows = (await sql`
    DELETE FROM leads WHERE id = ANY(${ids}) RETURNING id
  `) as unknown as { id: string }[];
  return rows.length;
}

export async function getStatusCounts(sourceSlug?: string, allowedSources?: string[] | null): Promise<Record<string, number>> {
  const sql = getSql();
  const source = sourceSlug && sourceSlug.trim() ? sourceSlug.trim() : null;
  const allowed = allowedSources && allowedSources.length > 0 ? allowedSources : null;
  const rows = (await sql`
    SELECT status, COUNT(*)::int AS count FROM leads
    WHERE (${source}::text IS NULL OR source_slug = ${source}::text)
      AND (${allowed}::text[] IS NULL OR source_slug = ANY(${allowed}::text[]))
    GROUP BY status
  `) as unknown as { status: string; count: number }[];
  const counts: Record<string, number> = {};
  for (const row of rows) counts[row.status] = row.count;
  return counts;
}

export type CtaClickInput = {
  ctaType: "whatsapp" | "phone";
  location?: string;
  sourceSlug: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingUrl?: string;
};

/** תיעוד לחיצה על כפתור וואטסאפ/טלפון בדף נחיתה — אין עדיין שם/טלפון של
 * המבקר (הוא לא מסר פרטים), רק סימון שהאירוע קרה, מאיפה ומתי. */
export async function logCtaClick(input: CtaClickInput): Promise<void> {
  const sql = getSql();
  await sql`
    INSERT INTO cta_clicks (
      cta_type, location, source_slug,
      utm_source, utm_medium, utm_campaign, utm_term, utm_content, landing_url
    ) VALUES (
      ${input.ctaType}, ${input.location ?? null}, ${input.sourceSlug},
      ${input.utmSource ?? null}, ${input.utmMedium ?? null}, ${input.utmCampaign ?? null},
      ${input.utmTerm ?? null}, ${input.utmContent ?? null}, ${input.landingUrl ?? null}
    )
  `;
}

export type CtaClickSummary = {
  totalLast30Days: number;
  byType: Record<string, number>;
  recent: { id: string; ctaType: string; location: string | null; sourceSlug: string; createdAt: string }[];
};

/** סיכום לחיצות וואטסאפ/טלפון לתצוגה בדשבורד — לא "לידים" מלאים, רק אינדיקציה
 * לעניין שלא נופל בין הכיסאות כי לא מולאה פרטים. */
export async function getCtaClickSummary(): Promise<CtaClickSummary> {
  const sql = getSql();
  const [byTypeRows, recentRows] = await Promise.all([
    sql`
      SELECT cta_type, COUNT(*)::int AS count
      FROM cta_clicks
      WHERE created_at >= now() - interval '30 days'
      GROUP BY cta_type
    ` as unknown as Promise<{ cta_type: string; count: number }[]>,
    sql`
      SELECT id, cta_type, location, source_slug, created_at
      FROM cta_clicks
      ORDER BY created_at DESC
      LIMIT 10
    ` as unknown as Promise<{ id: string; cta_type: string; location: string | null; source_slug: string; created_at: string }[]>,
  ]);

  const byType: Record<string, number> = {};
  let totalLast30Days = 0;
  for (const row of byTypeRows) {
    byType[row.cta_type] = row.count;
    totalLast30Days += row.count;
  }

  return {
    totalLast30Days,
    byType,
    recent: recentRows.map((r) => ({
      id: r.id,
      ctaType: r.cta_type,
      location: r.location,
      sourceSlug: r.source_slug,
      createdAt: r.created_at,
    })),
  };
}


export type PipelineSummary = {
  openValue: number;       // סך שווי העסקאות הפתוחות (בדולר)
  weightedValue: number;   // שווי משוקלל לפי סיכוי סגירה
  openCount: number;       // כמה עסקאות פתוחות עם שווי
  wonValueMonth: number;   // נסגר החודש (בדולר)
  wonCountMonth: number;   // כמה עסקאות נסגרו החודש
  byProbability: { low: number; medium: number; high: number }; // סך שווי לפי סיכוי
};

/** סיכום צנרת המכירות: כמה כסף פתוח, משוקלל, ונסגר — לווידג'ט הדשבורד.
 * משקלים: low=25%, medium=55%, high=85%. עסקה סגורה = status closed_won. */
export async function getPipelineSummary(sourceSlug?: string, allowedSources?: string[] | null): Promise<PipelineSummary> {
  const sql = getSql();
  const source = sourceSlug && sourceSlug.trim() ? sourceSlug.trim() : null;
  const allowed = allowedSources && allowedSources.length > 0 ? allowedSources : null;

  // עסקאות פתוחות (לא סגורות/לא-רלוונטיות) עם שווי מוגדר
  const openRows = (await sql`
    SELECT deal_probability AS prob, COALESCE(SUM(deal_value),0)::float8 AS total, COUNT(*)::int AS cnt
    FROM leads
    WHERE deal_value IS NOT NULL
      AND status NOT IN ('closed_won','not_relevant')
      AND (${source}::text IS NULL OR source_slug = ${source}::text)
      AND (${allowed}::text[] IS NULL OR source_slug = ANY(${allowed}::text[]))
    GROUP BY deal_probability
  `) as unknown as { prob: string | null; total: number; cnt: number }[];

  const weight: Record<string, number> = { low: 0.25, medium: 0.55, high: 0.85 };
  const byProbability = { low: 0, medium: 0, high: 0 };
  let openValue = 0, weightedValue = 0, openCount = 0;
  for (const r of openRows) {
    openValue += r.total;
    openCount += r.cnt;
    const w = r.prob && weight[r.prob] !== undefined ? weight[r.prob] : 0.5;
    weightedValue += r.total * w;
    if (r.prob === "low" || r.prob === "medium" || r.prob === "high") byProbability[r.prob] += r.total;
  }

  // נסגר החודש
  const wonRows = (await sql`
    SELECT COALESCE(SUM(deal_value),0)::float8 AS total, COUNT(*)::int AS cnt
    FROM leads
    WHERE status = 'closed_won'
      AND deal_value IS NOT NULL
      AND date_trunc('month', updated_at) = date_trunc('month', now())
      AND (${source}::text IS NULL OR source_slug = ${source}::text)
      AND (${allowed}::text[] IS NULL OR source_slug = ANY(${allowed}::text[]))
  `) as unknown as { total: number; cnt: number }[];

  return {
    openValue: Math.round(openValue),
    weightedValue: Math.round(weightedValue),
    openCount,
    wonValueMonth: Math.round(wonRows[0]?.total ?? 0),
    wonCountMonth: wonRows[0]?.cnt ?? 0,
    byProbability: {
      low: Math.round(byProbability.low),
      medium: Math.round(byProbability.medium),
      high: Math.round(byProbability.high),
    },
  };
}
