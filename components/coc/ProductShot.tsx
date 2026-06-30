"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

type ProductShotProps = {
  src: string;
  alt: string;
  className?: string;
  /** יחס גובה-רוחב של המסגרת (ברירת מחדל: דיוקן) */
  ratio?: string;
};

/**
 * מציג תמונת מוצר (רקע לבן) בתוך מסגרת בהירה — משתלב חלק על הרקע הכהה.
 * אם התמונה עדיין לא הועלתה, מוצג מציין מקום נקי במקום אייקון "תמונה שבורה".
 */
export default function ProductShot({
  src,
  alt,
  className = "",
  ratio = "aspect-[3/4]",
}: ProductShotProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-slate-200 p-4 shadow-card-light ring-1 ring-white/10 ${ratio} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 text-slate-400">
          <ImageIcon className="h-8 w-8" />
          <span className="px-4 text-center text-xs font-medium">{alt}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
