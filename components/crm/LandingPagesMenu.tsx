"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, ChevronDown } from "lucide-react";
import { landingPages } from "@/lib/landing-pages";
import { useT } from "@/lib/crm/LangContext";

/**
 * תפריט לכל דפי הנחיתה, נגזר אוטומטית מ-lib/landing-pages.ts — כשמוסיפים
 * דף נחיתה חדש לרשימה הזו הוא מופיע כאן בלי שום שינוי נוסף.
 */
export default function LandingPagesMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  // מקורות form-only (טופס מטא) אינם דפי נחיתה — קישור ל-/lp/<slug> היה נשבר
  const pages = landingPages.filter((p) => !p.formOnly);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  if (pages.length === 0) return null;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {t("nav.landingPages")}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute top-full z-20 mt-1 w-64 rounded-xl border border-crm-border bg-crm-surface py-1.5 shadow-card-light ltr:left-0 rtl:right-0">
          {pages.map((page) => (
            <a
              key={page.slug}
              href={`/lp/${page.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] items-center justify-between gap-2 px-3.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
            >
              <span className="font-medium text-slate-900">{page.title}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-crm-muted" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
