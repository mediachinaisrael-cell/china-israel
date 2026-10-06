import { NextRequest, NextResponse } from "next/server";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { createCrmUser } from "@/lib/crm/users";

export async function POST(request: NextRequest) {
  const session = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (!session?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const { name, username, password, allowedSources } = await request.json();

    if (!name || !username || !password) {
      return NextResponse.json(
        { error: "name, username, and password are required" },
        { status: 400 },
      );
    }

    const user = await createCrmUser({
      name,
      username,
      password,
      isAdmin: false,
      allowedSources: Array.isArray(allowedSources) ? allowedSources : null,
    });

    return NextResponse.json(user, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    if (message.includes("duplicate")) {
      return NextResponse.json(
        { error: "username already exists" },
        { status: 409 },
      );
    }
    console.error("[POST /api/crm-users]", err);
    return NextResponse.json({ error: "failed to create user" }, { status: 500 });
  }
}
