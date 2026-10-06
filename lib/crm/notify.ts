import type { CreateLeadInput } from "./db";
import { sendLeadNotification } from "./email";
import { sendLeadTelegram } from "./telegram";
import { sendWhatsAppAutoReply } from "./whatsapp";

/**
 * מרכז את כל ההתראות/הפעולות שקורות כשליד חדש נכנס:
 *   1. מייל לצוות (Resend) — קיים
 *   2. התראת טלגרם לצוות — מיידי לנייד
 *   3. מענה WhatsApp אוטומטי ללקוח — "רדום" עד שמוגדרים env של WhatsApp
 *
 * כל שלושתם never-throws ומדלגים בשקט אם ה-env שלהם חסר, כך שקריאה אחת
 * ל-notifyNewLead בטוחה תמיד. נקראת fire-and-forget (בלי await) משני מקורות
 * הלידים — POST /api/leads וה-webhook של אינסטגרם — כדי שאף מקור לא יישכח.
 *
 * חשוב: אנחנו מפעילים את שלושתם במקביל אבל **לא** מפילים אחד את השני —
 * כל אחד עטוף .catch() משלו, וגם הפונקציה כולה עטופה, כדי שכשל בערוץ אחד
 * (או ב-await Promise.all) לא ימנע את האחרים ולא ישבור את שמירת הליד.
 */
export function notifyNewLead(lead: CreateLeadInput): void {
  // מייל + טלגרם — התראות פנימיות לצוות
  sendLeadNotification(lead).catch((err) => console.error("[notify] email failed:", err));
  sendLeadTelegram(lead).catch((err) => console.error("[notify] telegram failed:", err));

  // מענה אוטומטי ללקוח ב-WhatsApp (רדום עד שמוגדר ספק/טוקן).
  // הפרמטר הראשון ב-template הוא שם הלקוח (מותאם ל-template עם {{1}}).
  sendWhatsAppAutoReply({ toPhone: lead.phone, bodyParams: [lead.fullName] }).catch((err) =>
    console.error("[notify] whatsapp auto-reply failed:", err),
  );
}
