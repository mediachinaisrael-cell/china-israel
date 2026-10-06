"use client";

import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, Check, Ruler } from "lucide-react";
import { useLightbox } from "@/components/coc/useLightbox";
import type { ScreenType } from "@/lib/content/digital-signage";

type ScreenTypesGridProps = {
  items: ScreenType[];
};

/**
 * רשת סוגי המסכים — לחיצה על כרטיס פותחת מודאל עם המפרט המלא (לא רק תמונה
 * מוגדלת, כמו ב-Gallery/Lightbox הרגילים). ה-portal ל-document.body קיים
 * מאותה סיבה כמו ב-Lightbox: לברוח מ-transform של עטיפת ה-Reveal.
 */
export default function ScreenTypesGrid({ items }: ScreenTypesGridProps) {
  const { active, setActive, close, step } = useLightbox(items.length);
  const current = active !== null ? items[active] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setActive(i)}
            className="card-light group relative flex flex-col overflow-hidden text-right transition-all hover:-translate-y-1 hover:shadow-premium hover:ring-1 hover:ring-signage-violet/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet"
          >
            <div className="aspect-square w-full p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="border-t border-black/5 px-3 py-3">
              <p className="text-sm font-bold text-slate-900">{item.name}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.tagline}</p>
            </div>
          </button>
        ))}
      </div>

      {current &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-100/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="סגירה"
              className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet"
            >
              <X className="h-5 w-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="הסוג הבא"
                  className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet sm:grid"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="הסוג הקודם"
                  className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-ink-950 shadow-card transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet sm:grid"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[85vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-3xl bg-white shadow-card sm:grid-cols-2 sm:overflow-hidden"
            >
              <div className="flex items-center justify-center bg-slate-50 p-6 sm:p-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.name}
                  className="max-h-[26vh] w-full object-contain sm:max-h-[70vh]"
                />
              </div>
              <div className="p-6 sm:overflow-y-auto sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-signage-violet/25 bg-signage-violet/10 px-3 py-1 text-xs font-medium text-signage-violet">
                  <Ruler className="h-3.5 w-3.5" />
                  {current.sizes}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  {current.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{current.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {current.useCase}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {current.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signage-violet" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
