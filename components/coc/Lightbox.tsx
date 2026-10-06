"use client";

import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type LightboxProps = {
  images: string[];
  active: number;
  onClose: () => void;
  onStep: (dir: number) => void;
  /** מאפשר לדפים עם צבע מותג אחר לשמור על עקביות בטבעת ה-focus */
  focusRingClassName?: string;
};

/**
 * תצוגה מוגדלת במסך מלא, מבוצעת ב-portal ל-document.body כדי לא להיות
 * כלואה בתוך אב עם transform (למשל אנימציית Reveal) — position:fixed
 * נקבע יחסית לאב עם transform, לא לכל המסך, אם לא בורחים מהעץ.
 */
export default function Lightbox({
  images,
  active,
  onClose,
  onStep,
  focusRingClassName = "focus-visible:ring-brand-cyan",
}: LightboxProps) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-100/95 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="סגירה"
        className={`absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 ${focusRingClassName}`}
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
              onStep(1);
            }}
            aria-label="התמונה הבאה"
            className={`absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 ${focusRingClassName}`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          {/* הקודם (RTL: בצד ימין) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="התמונה הקודמת"
            className={`absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 ${focusRingClassName}`}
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
        className="max-h-full max-w-full rounded-2xl bg-white object-contain p-6 shadow-card"
      />
    </div>,
    document.body,
  );
}
