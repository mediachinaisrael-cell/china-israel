import { NextRequest, NextResponse } from "next/server";
import { createLead, hasLeadWithMetaLeadgenId } from "@/lib/crm/db";
import { notifyNewLead } from "@/lib/crm/notify";

/**
 * מקבל לידים אוטומטית מ-Zapier (טריגר "New Lead in Facebook Lead Ads"),
 * כדי שלידים שמגיעים דרך טופס האינסטגרם (Meta Instant Form) ייכנסו ל-CRM
 * בלי צורך בייצוא/העלאה ידניים. מוגן בסוד משותף (לא בקוקי CRM — זו קריאה
 * מכונה-למכונה, לא כניסת משתמש), ולא נכלל ב-middleware בכוונה.
 *
 * דוגמת URL להדבקה ב-Zapier (שלב "Webhooks by Zapier" → POST):
 * https://<domain>/api/webhooks/instagram-leads?secret=<INSTAGRAM_WEBHOOK_SECRET>
 */

function pick(body: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.INSTAGRAM_WEBHOOK_SECRET;
  if (!expectedSecret) {
    console.error("[webhooks/instagram-leads] INSTAGRAM_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const providedSecret = searchParams.get("secret") || request.headers.get("x-webhook-secret");
  if (providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const phone = pick(body, ["phone_number", "phone", "Phone Number", "phone_number_1"]);
  if (!phone) {
    return NextResponse.json({ error: "missing_phone" }, { status: 400 });
  }

  const leadgenId = pick(body, ["leadgen_id", "lead_id", "Lead ID", "id"]);
  if (leadgenId && (await hasLeadWithMetaLeadgenId(leadgenId))) {
    return NextResponse.json({ status: "already_exists" }, { status: 200 });
  }

  const fullName =
    pick(body, ["full_name", "fullName", "name", "Full Name"]) ?? "ליד חדש מאינסטגרם (ללא שם)";
  const email = pick(body, ["email", "Email"]);
  const sourceSlug = pick(body, ["source_slug", "sourceSlug"]) ?? "cash-on-cloud";
  const utmCampaign = pick(body, ["utm_campaign", "campaign_name", "Campaign Name", "campaign"]);

  const input = {
    fullName,
    phone,
    email,
    businessName: null,
    industry: null,
    initialMessage: "התקבל אוטומטית מטופס האינסטגרם (Meta Instant Form) דרך Zapier.",
    sourceSlug,
    utmSource: "ig",
    utmMedium: "instant_form",
    utmCampaign,
    utmTerm: null,
    utmContent: null,
    landingUrl: null,
  };

  try {
    const lead = await createLead(input, { metaLeadgenId: leadgenId });
    notifyNewLead(input);
    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    console.error("[webhooks/instagram-leads] failed to persist lead:", err);
    return NextResponse.json({ error: "persist_failed" }, { status: 500 });
  }
}
