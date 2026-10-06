export const CRM_COOKIE_NAME = "crm_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 30; // 30 יום

function getSecret(): string {
  const secret = process.env.CRM_SESSION_SECRET;
  if (!secret) {
    throw new Error("CRM_SESSION_SECRET is not set.");
  }
  return secret;
}

async function hmac(message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export type SessionPayload = {
  userId: string;
  name: string;
  isAdmin: boolean;
  /** קמפיינים מותרים בעת ההתחברות (source_slug). null = כל הקמפיינים.
   * הערך העדכני נטען מה-DB בכל בקשה — זה רק ברירת מחדל מה-token. */
  allowedSources?: string[] | null;
  exp: number;
};

/** יוצר עוגיית סשן חתומה שנושאת את זהות המשתמש המחובר (לא רק "מחובר/לא מחובר") */
export async function createSessionToken(user: { userId: string; name: string; isAdmin: boolean; allowedSources?: string[] | null }): Promise<string> {
  const payload: SessionPayload = { ...user, exp: Date.now() + SESSION_DURATION_MS };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = await hmac(encoded);
  return `${encoded}.${signature}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<SessionPayload | null> {
  if (!token) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const expectedSignature = await hmac(encoded);
  if (!timingSafeEqual(signature, expectedSignature)) return null;
  let payload: SessionPayload;
  try {
    payload = JSON.parse(Buffer.from(encoded, "base64url").toString());
  } catch {
    return null;
  }
  if (Date.now() > payload.exp) return null;
  return payload;
}
