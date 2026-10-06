import crypto from "crypto";

/**
 * Meta Conversions API (server-side) — שולח אירוע Lead ישירות מהשרת ל-Meta.
 *
 * למה זה קריטי: האירוע מצד הלקוח (fbq('track','Lead')) אובד אם חוסם פרסומות
 * מפעיל, אם הסקריפט לא נטען, או ב-iOS/Safari. CAPI נשלח מהשרת בכל שליחת ליד
 * שנשמרת ב-DB, כך שכל ליד אמיתי נרשם ב-Meta ומאפשר אופטימיזציה אמינה.
 *
 * דורש שני משתני סביבה:
 *   META_PIXEL_ID       — מזהה הפיקסל (1658307408607369)
 *   META_CAPI_TOKEN     — Access Token מ-Events Manager → Conversions API
 * אם אחד מהם חסר — נשלח warning ולא נזרקת שגיאה (הליד עדיין נשמר).
 */

const GRAPH_VERSION = "v21.0";

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

/** נרמול + hash לפי דרישות Meta: lowercase, trim, ללא תווים מיותרים */
function hashEmail(email: string): string {
  return sha256(email.trim().toLowerCase());
}

/** טלפון: רק ספרות, כולל קידומת מדינה. ישראל: 05X... → 9725X... */
function hashPhone(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "972" + digits.slice(1);
  else if (!digits.startsWith("972") && digits.length <= 10) digits = "972" + digits;
  return sha256(digits);
}

function hashName(name: string): string {
  return sha256(name.trim().toLowerCase());
}

export type CapiLeadParams = {
  fullName: string;
  phone: string;
  email?: string | null;
  eventId: string; // לצורך dedupe מול אירוע הדפדפן — אותו ID בשני הצדדים
  eventSourceUrl?: string | null;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  fbp?: string | null; // cookie _fbp
  fbc?: string | null; // cookie _fbc
};

/**
 * שולח אירוע Lead ל-Meta CAPI. לא זורק — מחזיר true/false ורושם לוג.
 * בטוח לקרוא ללא await אם לא רוצים להאט את התגובה ללקוח.
 */
export async function sendLeadToCapi(params: CapiLeadParams): Promise<boolean> {
  const pixelId = process.env.META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;

  if (!pixelId || !token) {
    console.warn(
      "[capi] META_PIXEL_ID or META_CAPI_TOKEN not set — skipping server-side Lead event",
    );
    return false;
  }

  const [firstName, ...rest] = params.fullName.trim().split(/\s+/);
  const lastName = rest.join(" ");

  const userData: Record<string, unknown> = {
    ph: [hashPhone(params.phone)],
  };
  if (params.email) userData.em = [hashEmail(params.email)];
  if (firstName) userData.fn = [hashName(firstName)];
  if (lastName) userData.ln = [hashName(lastName)];
  if (params.clientIp) userData.client_ip_address = params.clientIp;
  if (params.clientUserAgent) userData.client_user_agent = params.clientUserAgent;
  if (params.fbp) userData.fbp = params.fbp;
  if (params.fbc) userData.fbc = params.fbc;

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        action_source: "website",
        event_source_url: params.eventSourceUrl || undefined,
        user_data: userData,
      },
    ],
  };

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(
    token,
  )}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`[capi] Lead event rejected (${res.status}):`, text);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[capi] failed to send Lead event:", err);
    return false;
  }
}
