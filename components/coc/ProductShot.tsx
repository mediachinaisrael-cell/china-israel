"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

type ProductShotProps = {
  src: string;
  alt: string;
  className?: string;
  /** יחס גובה-רוחב של המסגרת (ברירת מחדל: דיוקן) */
  ratio?: string;
  /** תמונת הירו שצריכה להיטען מוקדם (לא lazy) — יש רק אחת כזו בכל דף */
  priority?: boolean;
};

/**
 * מציג תמונת מוצר (רקע שקוף) צפה חלק על הרקע הכהה, עם צל רך שנותן עומק.
 * אם התמונה עדיין לא הועלתה, מוצג מציין מקום נקי במקום אייקון "תמונה שבורה".
 */
export default function ProductShot({
  src,
  alt,
  className = "",
  ratio = "aspect-[3/4]",
  priority = false,
}: ProductShotProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative ${ratio} ${className}`}>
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
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain drop-shadow-[0_30px_45px_rgba(15,23,42,0.25)]"
        />
      )}
    </div>
  );
}
