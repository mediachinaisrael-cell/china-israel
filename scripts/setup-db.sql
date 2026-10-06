-- הרצה חד-פעמית: יוצר את טבלת הלידים.
-- הרצה: פותחים את הפרויקט ב-Vercel Dashboard → Storage → (מסד הנתונים) → Query,
-- ומדביקים את כל הקובץ. או: psql "$POSTGRES_URL" -f scripts/setup-db.sql

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS leads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       TEXT NOT NULL,
  phone           TEXT NOT NULL,
  email           TEXT,
  business_name   TEXT,
  industry        TEXT,
  initial_message TEXT,
  source_slug     TEXT NOT NULL,
  utm_source      TEXT,
  utm_medium      TEXT,
  utm_campaign    TEXT,
  utm_term        TEXT,
  utm_content     TEXT,
  landing_url     TEXT,
  status          TEXT NOT NULL DEFAULT 'new',
  assigned_to     TEXT,
  notes           JSONB NOT NULL DEFAULT '[]'::jsonb,
  status_history  JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_status_idx      ON leads (status);
CREATE INDEX IF NOT EXISTS leads_source_slug_idx ON leads (source_slug);
CREATE INDEX IF NOT EXISTS leads_created_at_idx  ON leads (created_at DESC);

-- לידים שמגיעים אוטומטית מטופס האינסטגרם (Meta Instant Form, דרך Zapier)
-- נושאים את מזהה ה-leadgen המקורי של Meta, כדי שלא ניצור כפילות אם ה-webhook
-- נשלח פעמיים (retry). לידים "רגילים" (מהדף) לא ממלאים את השדה הזה.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS meta_leadgen_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS leads_meta_leadgen_id_idx
  ON leads (meta_leadgen_id) WHERE meta_leadgen_id IS NOT NULL;

-- תזכורת follow-up לליד: מתי לחזור אליו (next_followup_at) + הערה קצרה.
-- מוצג ב"משימות היום" בדשבורד. NULL = אין תזכורת פעילה.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS next_followup_at TIMESTAMPTZ;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS followup_note    TEXT;
CREATE INDEX IF NOT EXISTS leads_next_followup_idx
  ON leads (next_followup_at) WHERE next_followup_at IS NOT NULL;

-- מעקב עסקה: שווי משוער בדולר (deal_value) + סיכוי סגירה (low/medium/high).
-- מזין את ווידג'ט הצנרת בדשבורד. NULL = טרם הוערך.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS deal_value       NUMERIC;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS deal_probability TEXT;

-- לחיצות על כפתורי וואטסאפ/טלפון בדף הנחיתה — אין שם/טלפון בשלב הזה (המבקר
-- עוד לא מסר פרטים), רק תיעוד שמישהו לחץ, מאיפה ומתי. לא "ליד" מלא, אבל
-- עדיף לתעד את זה מאשר לאבד את הסיגנל הזה כליל.
CREATE TABLE IF NOT EXISTS cta_clicks (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cta_type      TEXT NOT NULL,
  location      TEXT,
  source_slug   TEXT NOT NULL,
  utm_source    TEXT,
  utm_medium    TEXT,
  utm_campaign  TEXT,
  utm_term      TEXT,
  utm_content   TEXT,
  landing_url   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS cta_clicks_created_at_idx  ON cta_clicks (created_at DESC);
CREATE INDEX IF NOT EXISTS cta_clicks_source_slug_idx ON cta_clicks (source_slug);

-- תוכן ותמונות ניתנים לעריכה דרך ה-CRM (/crm/content), במקום עריכת קוד + פריסה.
-- שורה אחת לכל דף נחיתה (slug); content הוא Partial<PageContent> — כל שדה
-- חסר נופל חזרה לברירת המחדל הקבועה בקוד (lib/content/*.defaults.ts).
CREATE TABLE IF NOT EXISTS page_content (
  slug        TEXT PRIMARY KEY,
  content     JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- משתמשי CRM אישיים (במקום סיסמה משותפת אחת) — כדי שכל הערה/שינוי סטטוס
-- ייוחסו למשתמש אמיתי ומאומת, לא לטקסט חופשי שכל אחד יכול להקליד.
CREATE TABLE IF NOT EXISTS crm_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  username      TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  is_admin      BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- הרשאות לפי קמפיין: רשימת source_slug שהמשתמש רשאי לראות.
-- NULL או מערך ריק = גישה לכל הקמפיינים (מנהל, או משתמש ללא הגבלה).
ALTER TABLE crm_users ADD COLUMN IF NOT EXISTS allowed_sources TEXT[];
