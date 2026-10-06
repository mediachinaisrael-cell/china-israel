import { NextRequest, NextResponse } from "next/server";
import { LANG_COOKIE, isLang } from "@/lib/crm/i18n";

/** מגדיר את שפת ה-CRM ב-cookie. גוף: { lang: "he" | "en" }. */
export async function POST(request: NextRequest) {
  let body: { lang?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!isLang(body.lang)) {
    return NextResponse.json({ error: "invalid_lang" }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true, lang: body.lang });
  res.cookies.set(LANG_COOKIE, body.lang, {
    httpOnly: false, // הקליינט לא צריך לקרוא אותו, אבל אין סיבה להסתיר — נוח לדיבוג
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // שנה
  });
  return res;
}
