import { NextRequest, NextResponse } from "next/server";
import { listLeads } from "@/lib/crm/db";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { getUserAllowedSources } from "@/lib/crm/users";
import { isLeadStatus, STATUS_LABELS } from "@/lib/crm/statuses";
import { landingPages } from "@/lib/landing-pages";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

/** עוטף שדה בגרשיים אם צריך, לפי כללי ה-CSV הסטנדרטיים */
function csvCell(value: string | number | null | undefined): string {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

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

  const headers = [
    "שם מלא",
    "טלפון",
    "אימייל",
    "עסק",
    "תחום",
    "מקור",
    "קמפיין",
    "סטטוס",
    "מטפל",
    "תאריך כניסה",
    "עדכון אחרון",
    "הערה מהטופס",
  ];

  const rows = leads.map((lead) =>
    [
      lead.fullName,
      lead.phone,
      lead.email,
      lead.businessName,
      lead.industry,
      sourceLabel(lead.sourceSlug),
      lead.utmCampaign,
      STATUS_LABELS[lead.status],
      lead.assignedTo,
      new Date(lead.createdAt).toLocaleString("he-IL"),
      new Date(lead.updatedAt).toLocaleString("he-IL"),
      lead.initialMessage,
    ]
      .map(csvCell)
      .join(","),
  );

  // ﻿ (BOM) בתחילת הקובץ כדי ש-Excel יזהה UTF-8 ויציג עברית נכון
  const csv = "﻿" + [headers.join(","), ...rows].join("\r\n");

  const filename = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
