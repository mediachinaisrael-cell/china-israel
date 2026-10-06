import { NextRequest, NextResponse } from "next/server";
import { CRM_COOKIE_NAME, createSessionToken } from "@/lib/crm/auth";
import { verifyCrmUserPassword } from "@/lib/crm/users";

export async function POST(request: NextRequest) {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!body.username?.trim() || !body.password) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  const user = await verifyCrmUserPassword(body.username, body.password);
  if (!user) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  const token = await createSessionToken({ userId: user.id, name: user.name, isAdmin: user.isAdmin, allowedSources: user.allowedSources });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(CRM_COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(CRM_COOKIE_NAME);
  return response;
}
