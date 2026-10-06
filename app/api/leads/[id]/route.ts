import { NextRequest, NextResponse } from "next/server";
import { getLead, updateLead } from "@/lib/crm/db";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { getUserAllowedSources } from "@/lib/crm/users";
import { isLeadStatus } from "@/lib/crm/statuses";
import type { UpdateLeadPayload } from "@/lib/crm/types";

async function requireAuth(request: NextRequest) {
  return verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAuth(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const allowedGet = session.isAdmin ? null : await getUserAllowedSources(session.userId);
  if (allowedGet !== null && !allowedGet.includes(lead.sourceSlug)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  return NextResponse.json({ lead });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAuth(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: UpdateLeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (body.status && !isLeadStatus(body.status)) {
    return NextResponse.json({ error: "invalid_status" }, { status: 400 });
  }

  // תזכורת follow-up: null = ניקוי, אובייקט = קביעה (ולידציה של התאריך), undefined = ללא שינוי
  let setFollowup: { at: string; note: string | null } | null | undefined;
  if (body.setFollowup === null) {
    setFollowup = null;
  } else if (body.setFollowup) {
    const at = new Date(body.setFollowup.at);
    if (isNaN(at.getTime())) {
      return NextResponse.json({ error: "invalid_followup_date" }, { status: 400 });
    }
    setFollowup = { at: at.toISOString(), note: body.setFollowup.note?.trim() || null };
  }

  // מעקב עסקה: ולידציה קלה
  if (body.dealProbability != null && !["low", "medium", "high"].includes(body.dealProbability)) {
    return NextResponse.json({ error: "invalid_probability" }, { status: 400 });
  }
  if (body.dealValue != null && (typeof body.dealValue !== "number" || body.dealValue < 0)) {
    return NextResponse.json({ error: "invalid_deal_value" }, { status: 400 });
  }

  const existing = await getLead(params.id);
  if (existing) {
    const allowedPatch = session.isAdmin ? null : await getUserAllowedSources(session.userId);
    if (allowedPatch !== null && !allowedPatch.includes(existing.sourceSlug)) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
  }
  const lead = await updateLead(params.id, {
    status: body.status,
    assignedTo: body.assignedTo,
    dealValue: body.dealValue,
    dealProbability: body.dealProbability,
    addNote: body.addNote ? { text: body.addNote.text, author: session.name } : undefined,
    changedBy: session.name,
    setFollowup,
  });
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ lead });
}
