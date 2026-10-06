import type { Lead } from "./types";
import { t, type Lang, DEFAULT_LANG } from "./i18n";

/**
 * מנוע לוח המכירות. המטרה: להוביל כל ליד לסגירה.
 * - כל ליד מקבל "שלב מכירה" (stage) הנגזר מהסטטוס + ההערה האחרונה.
 * - מכל שלב נגזרת "פעולת הסגירה" — מה בדיוק לעשות כדי להתקדם למכירה.
 * - סידור: לידים דחופים/מוזנחים בראש; ליד שטיפלת בו עכשיו יורד לתחתית
 *   (או עד למועד התזכורת שקבעת). אין שדה DB חדש — הכל נגזר.
 */

export type Bucket = "overdue" | "today" | "stale" | "soon";

/** שלב בתהליך המכירה — מוביל מפנייה ראשונה עד סגירה */
export type Stage =
  | "new"        // ליד חדש, טרם נגעת
  | "reaching"   // מנסה ליצור קשר
  | "engaged"    // בשיחה / הראה עניין
  | "quoted"     // נשלח מחיר/הצעה
  | "closing";   // בשלים לסגירה

export type BoardItem = {
  lead: Lead;
  bucket: Bucket;
  stage: Stage;
  stageLabel: string;
  why: string;
  step: string;            // פעולת הסגירה — מה לעשות עכשיו
  wantsWhatsApp: boolean;
  lastNote: string | null;
  waMessage: string;
  sortKey: number;         // לזמן המיון בתוך הדלי (קטן = דחוף יותר / בראש)
};

export const BUCKET_META: Record<Bucket, { title: string; emoji: string; tone: string }> = {
  overdue: { title: "עבר זמן — דחוף", emoji: "🔴", tone: "red" },
  today: { title: "לטיפול היום", emoji: "🟠", tone: "orange" },
  stale: { title: "תקוע — כדאי לחזור", emoji: "🟡", tone: "yellow" },
  soon: { title: "בהמשך", emoji: "🔵", tone: "blue" },
};

export const STAGE_META: Record<Stage, { label: string; emoji: string }> = {
  new: { label: "ליד חדש", emoji: "🆕" },
  reaching: { label: "יצירת קשר", emoji: "📞" },
  engaged: { label: "בשיחה", emoji: "💬" },
  quoted: { label: "נשלחה הצעה", emoji: "📄" },
  closing: { label: "לקראת סגירה", emoji: "🤝" },
};

const DAY = 86400000;
function toTime(v: string | Date | null): number | null {
  if (!v) return null;
  const t = v instanceof Date ? v.getTime() : new Date(v).getTime();
  return isNaN(t) ? null : t;
}
function fmtDate(v: string | Date | null): string {
  const t = toTime(v);
  return t === null ? "" : new Date(t).toISOString().slice(0, 10);
}
function daysSince(v: string | Date | null, now: number): number | null {
  const t = toTime(v);
  return t === null ? null : Math.floor((now - t) / DAY);
}

const WA_HINT = /וואצאפ|וואטסאפ|בוואצאפ|רק בוו|whatsapp/i;
function firstName(full: string): string {
  return (full || "").trim().split(/\s+/)[0] || "";
}

/** מזהה את שלב המכירה מהסטטוס + כל ההערות */
function detectStage(lead: Lead, allNotesText: string): Stage {
  const t = allNotesText;
  // סימנים לשלב מתקדם קודם — הכי קרוב לסגירה מנצח
  if (/סגור|נסגר|מתקדמים|רוצה להזמין|שולח חוזה|תשלום|קונה|מזמין|אישר|מאשר|סיכמנו|שריין/.test(t)) return "closing";
  if (/מחיר|הצעת מחיר|מחירון|הצעה|שלחתי מחיר|שלחתי הצעה|שלחתי דוגמ|צילום|מידות|יקר|טלוויזי/.test(t)) return "quoted";
  if (lead.status === "in_progress" || /דיברנו|ענה|מתעניין|רוצה לשמוע|שאל|ביקש|חזר אליי/.test(t)) return "engaged";
  const notesCount = Array.isArray(lead.notes) ? lead.notes.length : 0;
  if (notesCount > 0 || /שלחתי|התקשרתי|ניסיתי|לא ענה|נתק/.test(t)) return "reaching";
  return "new";
}

/** מכל שלב — פעולת הסגירה הבאה לפי שיטת המכירה (אבחון → המלצה → 2 מחירים → סגירה) */
function closeStep(stage: Stage, lead: Lead, noteText: string, lang: Lang): string {
  const notesCount = Array.isArray(lead.notes) ? lead.notes.length : 0;
  switch (stage) {
    case "new":
      return t(lang, "board.step.new");
    case "reaching":
      return t(lang, "board.step.reaching").replace("{n}", String(notesCount + 1));
    case "engaged":
      return t(lang, "board.step.engaged");
    case "quoted":
      if (/יקר|מתלבט|אחשוב|לא בטוח|טלוויזי|זול/.test(noteText))
        return t(lang, "board.step.quotedObjection");
      return t(lang, "board.step.quoted");
    case "closing":
      return t(lang, "board.step.closing");
  }
}

/** בונה BoardItem יחיד מ-Lead */
export function toBoardItem(lead: Lead, lang: Lang = DEFAULT_LANG, now: number = Date.now()): BoardItem | null {
  if (lead.status === "closed_won" || lead.status === "not_relevant") return null;

  const notes = Array.isArray(lead.notes) ? lead.notes : [];
  const lastNote = notes.length ? (notes[notes.length - 1].text || "").trim() : null;
  const noteText = lastNote || "";
  const allNotesText = notes.map((n) => n.text || "").join(" ");
  const wantsWhatsApp = WA_HINT.test(allNotesText) || WA_HINT.test(lead.fullName || "");

  const sinceUpdate = daysSince(lead.updatedAt, now) ?? 0;
  const fuTime = toTime(lead.nextFollowupAt);
  const fuDays = daysSince(lead.nextFollowupAt, now);

  // ---- דלי דחיפות ----
  let bucket: Bucket;
  let why: string;
  if (fuTime !== null && fuDays !== null && fuDays >= 0) {
    // תזכורת שהגיע/עבר זמנה — הכי דחוף
    bucket = "overdue";
    why = t(lang, "board.why.dueReminder").replace("{date}", fmtDate(lead.nextFollowupAt));
  } else if (fuTime !== null && fuDays !== null && fuDays < 0) {
    // תזכורת עתידית — לא היום, יורד להמשך
    bucket = "soon";
    why = t(lang, "board.why.futureReminder").replace("{date}", fmtDate(lead.nextFollowupAt));
  } else if (lead.status === "needs_followup" || lead.status === "in_progress") {
    bucket = "today";
    why = lead.status === "in_progress" ? t(lang, "board.why.activeWork") : t(lang, "board.why.markedFollowup");
  } else if (lead.status === "waiting") {
    bucket = sinceUpdate >= 3 ? "stale" : "soon";
    why = sinceUpdate >= 3
      ? t(lang, "board.why.waitingDays").replace("{n}", String(sinceUpdate))
      : t(lang, "board.why.waitingReply");
  } else {
    bucket = "soon";
    why = t(lang, "board.why.newUntouched");
  }

  const stage = detectStage(lead, allNotesText);
  const step = closeStep(stage, lead, noteText, lang);

  // ---- מפתח מיון בתוך הדלי ----
  // כלל: מי שנגעת בו לאחרונה יורד לתחתית; מי שמוזנח עולה לראש.
  // אם יש תזכורת עתידית — ממיין לפי מועד התזכורת (הקרוב קודם).
  // sortKey קטן => בראש. משתמשים בזמן העדכון האחרון: ישן => קטן => בראש.
  const updatedTime = toTime(lead.updatedAt) ?? 0;
  const sortKey = fuTime !== null && fuDays !== null && fuDays < 0 ? fuTime : updatedTime;

  const fn = firstName(lead.fullName);
  const waMessage = wantsWhatsApp
    ? "היי " + fn + " 🙂 טל מ-China Israel לגבי מסך הפרסום. רציתי להמשיך מאיפה שעצרנו — נוח לך שנתקדם כאן בוואטסאפ?"
    : "היי " + fn + " 🙂 כאן טל מ-China Israel לגבי מסך הפרסום שהתעניינת בו. מתי נוח לך לדבר דקה?";

  return {
    lead, bucket, stage, stageLabel: t(lang, "board.stage." + stage),
    why, step, wantsWhatsApp, lastNote, waMessage, sortKey,
  };
}

const ORDER: Record<Bucket, number> = { overdue: 0, today: 1, stale: 2, soon: 3 };

export function buildBoard(leads: Lead[], lang: Lang = DEFAULT_LANG, now: number = Date.now()): BoardItem[] {
  const items: BoardItem[] = [];
  for (const l of leads) {
    const it = toBoardItem(l, lang, now);
    if (it) items.push(it);
  }
  items.sort((a, b) => {
    const d = ORDER[a.bucket] - ORDER[b.bucket];
    if (d !== 0) return d;
    // בתוך אותו דלי: sortKey קטן (נגעת מזמן / תזכורת קרובה) בראש;
    // מי שעודכן עכשיו => sortKey גדול => יורד לתחתית.
    return a.sortKey - b.sortKey;
  });
  return items;
}
