import { NextRequest, NextResponse } from "next/server";
import { logCtaClick } from "@/lib/crm/db";

type CtaClickPayload = {
  ctaType?: string;
  location?: string;
  sourceSlug?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingUrl?: string;
};

/** תיעוד לחיצה על כפתור וואטסאפ/טלפון בדף נחיתה — פתוח לכולם, בלי התחברות.
 * לא חוסם את הניווט: הקריאה הזו היא best-effort, נכשלת בשקט אם היא נכשלת. */
export async function POST(request: NextRequest) {
  let body: CtaClickPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (
    (body.ctaType !== "whatsapp" && body.ctaType !== "phone") ||
    !body.sourceSlug?.trim()
  ) {
    return NextResponse.json({ error: "missing_required_fields" }, { status: 400 });
  }

  try {
    await logCtaClick({
      ctaType: body.ctaType,
      location: body.location?.trim() || undefined,
      sourceSlug: body.sourceSlug.trim(),
      utmSource: body.utmSource?.trim() || undefined,
      utmMedium: body.utmMedium?.trim() || undefined,
      utmCampaign: body.utmCampaign?.trim() || undefined,
      utmTerm: body.utmTerm?.trim() || undefined,
      utmContent: body.utmContent?.trim() || undefined,
      landingUrl: body.landingUrl?.trim() || undefined,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[api/cta-clicks POST] failed to persist click:", err);
    return NextResponse.json({ error: "persist_failed" }, { status: 500 });
  }
}
