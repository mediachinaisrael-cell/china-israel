import { NextRequest, NextResponse } from "next/server";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { parseLeadImage } from "@/lib/crm/parse-lead-image";

/**
 * מקבל צילום מסך של ליד (מ-Meta Lead Center או וואטסאפ) ומחזיר את הפרטים
 * שחולצו על ידי Claude Vision — שם / טלפון / אימייל — כדי למלא אוטומטית את
 * טופס הוספת הליד ב-CRM. מוגן (הנתיב תחת /api/content/* שכבר ב-matcher של
 * ה-middleware) + בדיקת auth בתוך ה-route, כמו שאר ה-mutations.
 */

async function requireAuth(request: NextRequest) {
  return verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
}

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif"];

export async function POST(request: NextRequest) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "invalid_upload" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "invalid_upload" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "file_too_large" }, { status: 400 });
  }
  const mediaType = ALLOWED.includes(file.type) ? file.type : "image/png";

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");

  const result = await parseLeadImage(base64, mediaType);
  if (!result.ok) {
    // מיפוי לשגיאות ידידותיות שהטופס יציג
    const status = result.error === "not_configured" || result.error === "bad_api_key" ? 501 : 502;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json({ lead: result.lead }, { status: 200 });
}
