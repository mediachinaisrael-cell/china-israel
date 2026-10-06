import { NextRequest, NextResponse } from "next/server";
import { bulkUpdateStatus, getLead } from "@/lib/crm/db";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { getUserAllowedSources } from "@/lib/crm/users";
import { isLeadStatus } from "@/lib/crm/statuses";

/** עדכון סטטוס בכמות לכמה לידים בבת אחת (למשל מהתצוגה עם תיבות הסימון) */
export async function PATCH(request: NextRequest) {
  const session = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: { ids?: string[]; status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!Array.isArray(body.ids) || body.ids.length === 0) {
    return NextResponse.json({ error: "missing_ids" }, { status: 400 });
  }
  if (!body.status || !isLeadStatus(body.status)) {
    return NextResponse.json({ error: "invalid_status" }, { status: 400 });
  }

  let ids: string[] = body.ids;
  if (!session.isAdmin) {
    const allowed = await getUserAllowedSources(session.userId);
    if (allowed !== null) {
      const checked = await Promise.all(
        body.ids.map(async (id: string) => {
          const l = await getLead(id);
          return l && allowed.includes(l.sourceSlug) ? id : null;
        }),
      );
      ids = checked.filter((x): x is string => x !== null);
    }
  }
  const updated = await bulkUpdateStatus(ids, body.status, session.name);
  return NextResponse.json({ updated });
}
