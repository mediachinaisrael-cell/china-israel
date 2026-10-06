/**
 * קריאת פרטי ליד מצילום מסך (Meta Lead Center / וואטסאפ) באמצעות Claude Vision.
 *
 * הרעיון: במקום להקליד ידנית כל ליד שנכנס מ-Meta, מעלים צילום מסך של הליד
 * וה-AI מחלץ שם / טלפון / אימייל אוטומטית. הטלפון מנורמל לפורמט ישראלי (0...).
 *
 * דורש משתנה סביבה אחד:
 *   ANTHROPIC_API_KEY — מפתח מ-console.anthropic.com
 * אם חסר — מחזיר שגיאה מסודרת (לא זורק), והטופס עדיין עובד למילוי ידני.
 */

const ANTHROPIC_VERSION = "2023-06-01";
const MODEL = "claude-opus-4-8";

export type ParsedLead = {
  fullName: string | null;
  phone: string | null;
  email: string | null;
};

export type ParseResult =
  | { ok: true; lead: ParsedLead }
  | { ok: false; error: string };

/** ממיר מספר טלפון (בכל פורמט: 972.., +972.., 05..) לפורמט ישראלי 0XXXXXXXXX */
function toIsraeliPhone(raw: string | null): string | null {
  if (!raw) return null;
  let d = raw.replace(/\D/g, "");
  if (!d) return null;
  if (d.startsWith("972")) d = "0" + d.slice(3);
  if (!d.startsWith("0")) d = "0" + d;
  // אם האורך לא סביר — מחזיר את המקור כפי שהוא, שהמשתמש יתקן ידנית
  if (d.length < 9 || d.length > 10) return raw.trim();
  return d;
}

const SYSTEM_PROMPT =
  "You extract lead contact details from a screenshot of a Meta (Facebook/Instagram) " +
  "Lead Center card or a WhatsApp chat. Return ONLY a JSON object with keys " +
  '"fullName", "phone", "email". Use null for any field you cannot find. ' +
  "The name may be in Hebrew or English — return it exactly as shown. " +
  "The phone may appear in international format (e.g. +972...) — return the digits as shown. " +
  "Do not invent data. Do not add any text outside the JSON.";

/**
 * שולח את התמונה ל-Claude ומחזיר את הפרטים שחולצו.
 * @param base64 תוכן התמונה ב-base64 (ללא הקידומת data:)
 * @param mediaType סוג התמונה, למשל image/png או image/jpeg
 */
export async function parseLeadImage(base64: string, mediaType: string): Promise<ParseResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "not_configured" };
  }

  let res: Response;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": ANTHROPIC_VERSION,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 300,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: mediaType, data: base64 },
              },
              {
                type: "text",
                text: 'חלץ את פרטי הליד והחזר JSON בלבד: {"fullName":..., "phone":..., "email":...}',
              },
            ],
          },
        ],
      }),
    });
  } catch (err) {
    console.error("[parse-lead-image] network error:", err);
    return { ok: false, error: "network_error" };
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[parse-lead-image] Anthropic error:", res.status, detail.slice(0, 500));
    return { ok: false, error: res.status === 401 ? "bad_api_key" : "ai_error" };
  }

  let payload: unknown;
  try {
    payload = await res.json();
  } catch {
    return { ok: false, error: "ai_error" };
  }

  // תוכן התשובה: { content: [{ type:"text", text:"...json..." }] }
  const text =
    (payload as { content?: Array<{ type: string; text?: string }> }).content
      ?.filter((c) => c.type === "text")
      .map((c) => c.text ?? "")
      .join("")
      .trim() ?? "";

  const jsonStr = extractJson(text);
  if (!jsonStr) {
    console.error("[parse-lead-image] no JSON in response:", text.slice(0, 300));
    return { ok: false, error: "parse_failed" };
  }

  let parsed: { fullName?: unknown; phone?: unknown; email?: unknown };
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    return { ok: false, error: "parse_failed" };
  }

  const str = (v: unknown): string | null =>
    typeof v === "string" && v.trim() ? v.trim() : null;

  return {
    ok: true,
    lead: {
      fullName: str(parsed.fullName),
      phone: toIsraeliPhone(str(parsed.phone)),
      email: str(parsed.email),
    },
  };
}

/** מחלץ את אובייקט ה-JSON הראשון מתוך טקסט (למקרה שה-AI עטף בטקסט) */
function extractJson(text: string): string | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  return text.slice(start, end + 1);
}
