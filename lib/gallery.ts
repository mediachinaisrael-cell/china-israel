import fs from "fs";
import path from "path";

const IMG_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

/**
 * מחזיר את כל קבצי התמונה שבתיקייה public/images/<subdir>
 * כנתיבי-web מוכנים לשימוש (למשל "/images/product/a.jpg").
 * רץ בצד שרת (בזמן build/dev) — פשוט מפילים קבצים לתיקייה והם מופיעים.
 */
export function listImages(subdir: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", subdir);
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => IMG_RE.test(f))
      .sort((a, b) => a.localeCompare(b, "he", { numeric: true }))
      .map((f) => `/images/${subdir}/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

/** התמונה הראשונה בתיקייה (או null אם ריקה) — שימושי ללוגו */
export function firstImage(subdir: string): string | null {
  return listImages(subdir)[0] ?? null;
}
