import { cookies } from "next/headers";
import { CRM_COOKIE_NAME, verifySessionToken, type SessionPayload } from "@/lib/crm/auth";
import { getUserAllowedSources } from "@/lib/crm/users";

export type CrmAccess = {
  session: SessionPayload;
  /** קמפיינים מותרים (source_slug). null = כל הקמפיינים (מנהל / ללא הגבלה). */
  allowedSources: string[] | null;
  isAdmin: boolean;
};

/**
 * מחזיר את המשתמש המחובר + הקמפיינים המותרים לו, כפי שהם *עכשיו* ב-DB
 * (לא מה-token — שחי 30 יום), כדי ששינוי הרשאה ייכנס לתוקף מיד.
 * מנהל תמיד מקבל גישה לכל הקמפיינים (allowedSources=null).
 * מחזיר null אם אין session תקין (הקורא יפנה ל-login/notFound).
 */
export async function getCrmAccess(): Promise<CrmAccess | null> {
  const session = await verifySessionToken(cookies().get(CRM_COOKIE_NAME)?.value);
  if (!session) return null;

  if (session.isAdmin) {
    return { session, allowedSources: null, isAdmin: true };
  }

  // משתמש רגיל — טוענים את ההרשאה העדכנית מה-DB
  let allowedSources: string[] | null = null;
  try {
    allowedSources = await getUserAllowedSources(session.userId);
  } catch (err) {
    // עמודת allowed_sources עדיין לא קיימת → ברירת מחדל בטוחה: לא לחסום
    if ((err as { code?: string })?.code !== "42703") throw err;
    allowedSources = null;
  }
  return { session, allowedSources, isAdmin: false };
}

/** האם מקור מסוים מותר למשתמש לפי ההרשאה שלו */
export function sourceAllowed(allowedSources: string[] | null, source: string): boolean {
  return allowedSources === null || allowedSources.includes(source);
}
