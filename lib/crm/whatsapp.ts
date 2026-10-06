import { toWhatsAppNumber } from "./phone";

/**
 * שליחת הודעת WhatsApp אוטומטית ללקוח דרך Meta WhatsApp Cloud API.
 *
 * מטרה: מענה מיידי לליד חדש (כמו MoreThan) — ברגע שליד נכנס, נשלחת אליו
 * הודעת פתיחה אוטומטית. מחקרים מראים שמענה בדקות הראשונות מכפיל סגירות.
 *
 * דורש שלושה משתני סביבה (נוצרים ב-Meta / WhatsApp Manager):
 *   WHATSAPP_TOKEN            — Access token של ה-WhatsApp Business
 *   WHATSAPP_PHONE_NUMBER_ID  — ה-Phone Number ID של מספר השולח
 *   WHATSAPP_TEMPLATE_NAME    — שם ה-template המאושר (ראה הערה למטה)
 * (אופציונלי) WHATSAPP_TEMPLATE_LANG — קוד שפה של ה-template, ברירת מחדל he
 *
 * אם חסר משתנה — הפונקציה מדלגת בשקט (warn + return false). כך בטוח לקרוא
 * לה עוד לפני שההגדרה הושלמה — הפיצ'ר פשוט "רדום" עד שמוסיפים את הטוקן.
 *
 * ⚠️ חשוב: WhatsApp לא מרשה לשלוח טקסט חופשי ללקוח שלא כתב אליך ב-24 השעות
 * האחרונות. הודעה יזומה ראשונה חייבת להיות "template" מאושר מראש (מוגדר
 * ב-WhatsApp Manager). לכן שולחים כאן template ולא טקסט חופשי.
 */

const GRAPH_VERSION = "v21.0";

export async function sendWhatsAppAutoReply(params: {
  toPhone: string;
  /** פרמטרים למילוי ה-{{1}}, {{2}}... ב-body של ה-template. למשל [שם הליד]. */
  bodyParams?: string[];
}): Promise<boolean> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "he";

  if (!token || !phoneNumberId || !templateName) {
    console.warn(
      "[whatsapp] WHATSAPP_TOKEN / WHATSAPP_PHONE_NUMBER_ID / WHATSAPP_TEMPLATE_NAME not set — skipping auto-reply",
    );
    return false;
  }

  const to = toWhatsAppNumber(params.toPhone); // 972… ללא + וללא 0 מוביל
  const components = params.bodyParams?.length
    ? [
        {
          type: "body",
          parameters: params.bodyParams.map((text) => ({ type: "text", text })),
        },
      ]
    : undefined;

  const body = {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: templateName,
      language: { code: templateLang },
      ...(components ? { components } : {}),
    },
  };

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`[whatsapp] auto-reply rejected (${res.status}):`, text);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[whatsapp] failed to send auto-reply:", err);
    return false;
  }
}
