import { NextRequest, NextResponse } from "next/server";
import { createLead, listLeads, deleteLeads } from "@/lib/crm/db";
import { notifyNewLead } from "@/lib/crm/notify";
import { sendLeadToCapi } from "@/lib/crm/capi";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { getUserAllowedSources } from "@/lib/crm/users";
import { isLeadStatus } from "@/lib/crm/statuses";
import type { CreateLeadPayload } from "@/lib/crm/types";

/** יצירת ליד חדש — פתוח לכולם, נקרא מטופס הלידים בדפי הנחיתה */
export async function POST(request: NextRequest) {
  let body: CreateLeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!body.fullName?.trim() || !body.phone?.trim() || !body.sourceSlug?.trim()) {
    return NextResponse.json({ error: "missing_required_fields" }, { status: 400 });
  }

  try {
    const input = {
      fullName: body.fullName.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim() || null,
      businessName: body.businessName?.trim() || null,
      industry: body.industry?.trim() || null,
      initialMessage: body.initialMessage?.trim() || null,
      sourceSlug: body.sourceSlug.trim(),
      utmSource: body.utmSource?.trim() || null,
      utmMedium: body.utmMedium?.trim() || null,
      utmCampaign: body.utmCampaign?.trim() || null,
      utmTerm: body.utmTerm?.trim() || null,
      utmContent: body.utmContent?.trim() || null,
      landingUrl: body.landingUrl?.trim() || null,
    };
    const lead = await createLead(input);
    // התראות ליד חדש (מייל + טלגרם + מענה WhatsApp אוטומטי) — fire-and-forget,
    // never-throws, לא מאט/שובר את התגובה ללקוח.
    notifyNewLead(input);

    // Meta CAPI — אירוע Lead מהשרת. event_id זהה לאירוע הדפדפן (dedupe).
    // fire-and-forget: כשל כאן לא משפיע על שמירת הליד או על התגובה ללקוח.
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
    sendLeadToCapi({
      fullName: input.fullName,
      phone: input.phone,
      email: input.email,
      eventId: body.eventId?.trim() || `lead_${lead.id}`,
      eventSourceUrl: input.landingUrl,
      clientIp,
      clientUserAgent: request.headers.get("user-agent"),
      fbp: body.fbp?.trim() || request.cookies.get("_fbp")?.value || null,
      fbc: body.fbc?.trim() || request.cookies.get("_fbc")?.value || null,
    }).catch((err) => console.error("[api/leads] CAPI Lead event failed:", err));

    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    console.error("[api/leads POST] failed to persist lead:", err);
    return NextResponse.json({ error: "persist_failed" }, { status: 500 });
  }
}

/** רשימת לידים מסוננת — דורש התחברות (נבדק גם ב-middleware, נבדק שוב כהגנה כפולה) */
export async function GET(request: NextRequest) {
  const authed = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!authed) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const statusParam = searchParams.get("status") || undefined;

  const allowed = authed?.isAdmin ? null : authed ? await getUserAllowedSources(authed.userId) : null;
  const leads = await listLeads({
    search: searchParams.get("search") || undefined,
    status: statusParam && isLeadStatus(statusParam) ? statusParam : undefined,
    sourceSlug: searchParams.get("source") || undefined,
    assignedTo: searchParams.get("assignedTo") || undefined,
    from: searchParams.get("from") || undefined,
    to: searchParams.get("to") || undefined,
    allowedSources: allowed,
  });

  return NextResponse.json({ leads });
}

/** מחיקת לידים לפי מזהים — דורש התחברות. מחיקה אמיתית ובלתי הפיכה. */
export async function DELETE(request: NextRequest) {
  const authed = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!authed) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: { ids?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const ids = Array.isArray(body.ids)
    ? body.ids.filter((x): x is string => typeof x === "string" && x.length > 0)
    : [];
  if (ids.length === 0) {
    return NextResponse.json({ error: "no_ids" }, { status: 400 });
  }

  try {
    const deleted = await deleteLeads(ids);
    return NextResponse.json({ deleted });
  } catch (err) {
    console.error("[api/leads DELETE] failed to delete leads:", err);
    return NextResponse.json({ error: "delete_failed" }, { status: 500 });
  }
}
