import { NextRequest, NextResponse } from "next/server";
import { put, del } from "@vercel/blob";
import {
  getPageContent,
  addImageToCategory,
  removeImageFromCategory,
  setHeroImageOverride,
} from "@/lib/crm/content";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";

async function requireAuth(request: NextRequest) {
  return verifySessionToken(request.cookies.get(CRM_COOKIE_NAME)?.value);
}

const SLUG = "cash-on-cloud";
const CATEGORIES = ["heroOverride", "product", "installations", "clientLogos"] as const;
type Category = (typeof CATEGORIES)[number];

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export async function POST(request: NextRequest) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "blob_not_configured" }, { status: 501 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const category = formData.get("category");
  if (!(file instanceof File) || !isCategory(category)) {
    return NextResponse.json({ error: "invalid_upload" }, { status: 400 });
  }

  const blob = await put(`cash-on-cloud/${category}/${Date.now()}-${file.name}`, file, {
    access: "public",
  });

  // כתיבה אטומית (jsonb_set בתוך Postgres) — לא read-then-write מה-JS,
  // כדי לא לחזור על אותה שחיתות מקביליות שכבר קרתה בטקסטים.
  if (category === "heroOverride") {
    await setHeroImageOverride(SLUG, blob.url);
  } else {
    await addImageToCategory(SLUG, category, blob.url);
  }

  const content = await getPageContent(SLUG);
  return NextResponse.json({ url: blob.url, images: content.images });
}

export async function DELETE(request: NextRequest) {
  if (!(await requireAuth(request))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: { url?: string; category?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!body.url || !isCategory(body.category)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  if (body.category === "heroOverride") {
    await setHeroImageOverride(SLUG, null);
  } else {
    await removeImageFromCategory(SLUG, body.category, body.url);
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await del(body.url);
    } catch (err) {
      console.error("[content/images] failed to delete blob:", err);
    }
  }

  const content = await getPageContent(SLUG);
  return NextResponse.json({ images: content.images });
}
