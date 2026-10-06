import { NextRequest, NextResponse } from "next/server";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { deleteCrmUser, resetCrmUserPassword, updateCrmUserAllowedSources } from "@/lib/crm/users";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const session = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!session?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const result = await deleteCrmUser(params.id);
    if (!result.ok) {
      if (result.error === "last_admin") {
        return NextResponse.json(
          { error: "לא ניתן למחוק את המנהל האחרון שנותר במערכת" },
          { status: 409 },
        );
      }
      if (result.error === "not_found") {
        return NextResponse.json({ error: "המשתמש לא נמצא" }, { status: 404 });
      }
      return NextResponse.json({ error: "failed to delete user" }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/crm-users/:id]", err);
    return NextResponse.json({ error: "failed to delete user" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const session = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!session?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();

    // עדכון הרשאות קמפיין (allowedSources: מערך slugs, או null = כל הקמפיינים)
    if ("allowedSources" in body) {
      const allowed = Array.isArray(body.allowedSources) ? body.allowedSources : null;
      await updateCrmUserAllowedSources(params.id, allowed);
      return NextResponse.json({ success: true });
    }

    // איפוס סיסמה
    if (body.newPassword) {
      await resetCrmUserPassword(params.id, body.newPassword);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "newPassword or allowedSources is required" }, { status: 400 });
  } catch (err) {
    console.error("[PATCH /api/crm-users/:id]", err);
    return NextResponse.json({ error: "failed to reset password" }, { status: 500 });
  }
}
