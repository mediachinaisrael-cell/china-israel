import { NextRequest, NextResponse } from "next/server";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";

export const config = {
  matcher: ["/crm/:path*", "/api/leads/:path*", "/api/crm-users/:path*", "/api/content/:path*"],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // דף ההתחברות עצמו וה-API של ההתחברות תמיד פתוחים
  if (pathname === "/crm/login") {
    return NextResponse.next();
  }

  // יצירת ליד חדש מטופס בדף נחיתה — פתוח לכולם, בלי התחברות
  if (pathname === "/api/leads" && request.method === "POST") {
    return NextResponse.next();
  }

  const authed = await verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
  if (authed) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/crm/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}
