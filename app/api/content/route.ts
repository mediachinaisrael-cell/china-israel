import { NextRequest, NextResponse } from "next/server";
import { getPageContent, mergePageContent } from "@/lib/crm/content";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import type { PartialPageContent } from "@/lib/content/cash-on-cloud.defaults";

async function requireAuth(request: NextRequest) {
  return verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
}

const SLUG = "cash-on-cloud";

export async function GET(request: NextRequest) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const content = await getPageContent(SLUG);
  return NextResponse.json({ content });
}

export async function PATCH(request: NextRequest) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: PartialPageContent;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // מיזוג אטומי בתוך Postgres (mergePageContent) — לא read-then-write מה-JS.
  // תמונות מנוהלות בנפרד דרך /api/content/images, גם הן אטומיות משם.
  const partial: PartialPageContent = {
    heroHeadlineLine1: body.heroHeadlineLine1,
    heroHeadlineLine2: body.heroHeadlineLine2,
    heroSubheadline: body.heroSubheadline,
    problems: body.problems,
    steps: body.steps,
    whyUs: body.whyUs,
    results: body.results,
    heroImagePosition: body.heroImagePosition,
  };
  await mergePageContent(SLUG, partial);
  const content = await getPageContent(SLUG);
  return NextResponse.json({ content });
}
