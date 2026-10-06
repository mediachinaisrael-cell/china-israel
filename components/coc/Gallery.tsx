"use client";

import { useLightbox } from "./useLightbox";
import Lightbox from "./Lightbox";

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
  const isProduct = variant === "product";
  const { active, setActive, close, step } = useLightbox(images.length);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label="הגדלת תמונה"
            className={`card-light group relative block aspect-square cursor-pointer overflow-hidden transition-all hover:-translate-y-1 hover:shadow-premium hover:ring-1 hover:ring-brand-cyan/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
              isProduct ? "p-4" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              loading="lazy"
              className={`h-full w-full rounded-xl transition-transform duration-500 group-hover:scale-105 ${
                isProduct
                  ? "object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
                  : "object-cover"
              }`}
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <Lightbox images={images} active={active} onClose={close} onStep={step} />
      )}
    </>
  );
}
