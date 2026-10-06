import postgres from "postgres";
import type { PartialPageContent } from "@/lib/content/cash-on-cloud.defaults";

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

type PageContentRow = {
  slug: string;
  content: unknown;
  updated_at: string;
};

/**
 * שני `sql.json()` שרצים במקביל על אותו client (postgres.js) גורמים
 * ל-double-encoding בפועל — נבדק ואושר: גם עם מיזוג אטומי בצד ה-SQL
 * (jsonb `||`/`jsonb_set`), עשרים בקשות כתיבה בו-זמניות עדיין שיחתו את
 * ה-content למערך עם רכיבי מחרוזת. זו תקלה בשכבת ה-driver, לא ב-SQL עצמו
 * (ראו גם ההערה על bulkUpdateStatus ב-db.ts). הפתרון: לתור את כל הכתיבות
 * (לא הקריאות) כדי שלעולם לא ירוצו שני sql.json() בו-זמנית על אותו client
 * בתוך אותו תהליך שרת.
 */
let writeQueue: Promise<unknown> = Promise.resolve();
function serializeWrite<T>(fn: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(fn, fn);
  writeQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

export async function getPageContent(slug: string): Promise<PartialPageContent> {
  const sql = getSql();
  const rows = (await sql`
    SELECT content FROM page_content WHERE slug = ${slug}
  `) as unknown as PageContentRow[];
  if (!rows[0]) return {};
  return (rows[0].content ?? {}) as PartialPageContent;
}

/**
 * מיזוג שכבתי (top-level) אטומי לגמרי בתוך Postgres — לא read-then-write
 * מה-JS. חובה: כתיבת JSONB דרך read-modify-write (SELECT ואז UPDATE עם
 * האובייקט המלא) גרמה בפועל לשחיתות נתונים תחת מקביליות (בדיוק כמו הבעיה
 * המתועדת ב-db.ts עבור notes/status_history) — שני PATCH-ים בו-זמנית
 * (טאב כפול, לחיצה כפולה על שמירה) גרמו ל-double-encoding שהפך את כל
 * ה-content למחרוזת שנפרשׂה תו-אחר-תו. אופרטור ה-`||` של jsonb מבצע את
 * המיזוג בתוך שאילתת UPDATE יחידה, אז אין חלון זמן שבו שתי בקשות "מתנגשות".
 */
export async function mergePageContent(slug: string, partial: PartialPageContent): Promise<void> {
  await serializeWrite(async () => {
    const sql = getSql();
    await sql`
      INSERT INTO page_content (slug, content, updated_at)
      VALUES (${slug}, ${sql.json(partial)}::jsonb, now())
      ON CONFLICT (slug) DO UPDATE SET
        content = page_content.content || ${sql.json(partial)}::jsonb,
        updated_at = now()
    `;
  });
}

type ArrayImageCategory = "product" | "installations" | "clientLogos";

/** מוסיף URL למערך תמונות של קטגוריה — אטומי (jsonb_set בתוך SQL, לא ב-JS) */
export async function addImageToCategory(
  slug: string,
  category: ArrayImageCategory,
  url: string,
): Promise<void> {
  await serializeWrite(async () => {
    const sql = getSql();
    const path = ["images", category];
    await sql`
      INSERT INTO page_content (slug, content, updated_at)
      VALUES (
        ${slug},
        jsonb_build_object('images', jsonb_build_object(${category}, jsonb_build_array(${url}::text))),
        now()
      )
      ON CONFLICT (slug) DO UPDATE SET
        content = jsonb_set(
          page_content.content,
          ${sql.array(path)},
          COALESCE(page_content.content #> ${sql.array(path)}, '[]'::jsonb) || jsonb_build_array(${url}::text),
          true
        ),
        updated_at = now()
    `;
  });
}

/** מסיר URL ממערך תמונות של קטגוריה — אטומי */
export async function removeImageFromCategory(
  slug: string,
  category: ArrayImageCategory,
  url: string,
): Promise<void> {
  await serializeWrite(async () => {
    const sql = getSql();
    const path = ["images", category];
    await sql`
      UPDATE page_content SET
        content = jsonb_set(
          content,
          ${sql.array(path)},
          COALESCE(
            (
              SELECT jsonb_agg(elem)
              FROM jsonb_array_elements_text(COALESCE(content #> ${sql.array(path)}, '[]'::jsonb)) AS elem
              WHERE elem <> ${url}
            ),
            '[]'::jsonb
          ),
          true
        ),
        updated_at = now()
      WHERE slug = ${slug}
    `;
  });
}

/** קובע/מנקה את תמונת הירו החלופית — אטומי */
export async function setHeroImageOverride(slug: string, url: string | null): Promise<void> {
  await serializeWrite(async () => {
    const sql = getSql();
    const path = ["images", "heroOverride"];
    await sql`
      INSERT INTO page_content (slug, content, updated_at)
      VALUES (${slug}, jsonb_build_object('images', jsonb_build_object('heroOverride', ${sql.json(url)})), now())
      ON CONFLICT (slug) DO UPDATE SET
        content = jsonb_set(page_content.content, ${sql.array(path)}, ${sql.json(url)}, true),
        updated_at = now()
    `;
  });
}
