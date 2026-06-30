"use client";

import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type GalleryProps = {
  images: string[];
  /**
   * "product" — צילומי מוצר על רקע לבן, ממוסגרים (object-contain).
   * "field"   — תמונות אמיתיות מהשטח, חתוכות יפה (object-cover).
   */
  variant?: "product" | "field";
};

/**
 * גלריית תמונות עם תצוגה מוגדלת (lightbox). מקבלת רשימת נתיבי-web
 * (מ-listImages) ומציגה רשת לחיצה; לחיצה פותחת את התמונה במסך מלא.
 */
export default function Gallery({ images, variant = "field" }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const isProduct = variant === "product";

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) =>
      setActive((i) =>
        i === null ? i : (i + dir + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // RTL: חץ שמאלה = הבא, חץ ימינה = הקודם
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label="הגדלת תמונה"
            className={`group relative block aspect-square overflow-hidden rounded-2xl ring-1 ring-white/10 transition-all hover:-translate-y-1 hover:ring-brand-cyan/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
              isProduct
                ? "bg-gradient-to-b from-white to-slate-200 p-3"
                : "bg-white/[0.03]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              loading="lazy"
              className={`h-full w-full rounded-xl transition-transform duration-500 group-hover:scale-105 ${
                isProduct ? "object-contain" : "object-cover"
              }`}
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="סגירה"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              {/* הבא (RTL: בצד שמאל) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="התמונה הבאה"
                className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              {/* הקודם (RTL: בצד ימין) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="התמונה הקודמת"
                className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[active]}
            alt=""
            onClick={(e) => e.stopPropagation()}
            className={`max-h-full max-w-full rounded-2xl object-contain shadow-card ${
              isProduct ? "bg-white p-4" : ""
            }`}
          />
        </div>
      )}
    </>
  );
}
