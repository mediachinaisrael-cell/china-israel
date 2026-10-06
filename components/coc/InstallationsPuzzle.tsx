"use client";

import { useEffect, useRef, useState } from "react";
import { useLightbox } from "./useLightbox";
import Lightbox from "./Lightbox";

type InstallationsPuzzleProps = {
  images: string[];
  /** מאפשר לדפים עם צבע מותג אחר (למשל מסכי פרסום, סגול) לשמור על עקביות הצבע */
  accentClassName?: string;
  /** אותו עניין, בשביל טבעת ה-focus במודאל התצוגה המוגדלת */
  lightboxFocusRingClassName?: string;
};

// גודל כל "חלק פאזל" ברשת — חוזר על עצמו במחזוריות כדי ליצור מוזאיקה
// לא-אחידה בלי תלות במספר התמונות בפועל.
const TILE_SPAN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
];

// סיבוב קל לפני ה"הרכבה" של הפאזל — לכל אריח כיוון קצת אחר
const TILT_CLASS = [
  "rotate-[-4deg]",
  "rotate-[3deg]",
  "rotate-[-3deg]",
  "rotate-[4deg]",
  "rotate-[-2deg]",
  "rotate-[2deg]",
];

/**
 * מוזאיקת "פאזל" של תמונות התקנה: אריחים בגדלים שונים שנכנסים למקום
 * (סקייל+סיבוב+שקיפות) כשהרשת נכנסת למסך, בלי ספריית אנימציה חיצונית.
 */
export default function InstallationsPuzzle({
  images,
  accentClassName = "hover:shadow-glow focus-visible:ring-brand-cyan",
  lightboxFocusRingClassName,
}: InstallationsPuzzleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const { active, setActive, close, step } = useLightbox(images.length);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (images.length === 0) return null;

  return (
    <>
      <div
        ref={ref}
        className="grid grid-cols-2 gap-3 [grid-auto-flow:dense] auto-rows-[130px] sm:grid-cols-4 sm:gap-4 sm:auto-rows-[160px] lg:auto-rows-[180px]"
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label="הגדלת תמונה"
            style={{ transitionDelay: shown ? `${(i % 10) * 70}ms` : undefined }}
            className={`group relative block cursor-pointer overflow-hidden rounded-2xl ring-1 ring-black/5 shadow-premium transition-all duration-700 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 ${accentClassName} ${
              TILE_SPAN[i % TILE_SPAN.length]
            } ${
              shown
                ? "scale-100 rotate-0 opacity-100"
                : `scale-75 opacity-0 ${TILT_CLASS[i % TILT_CLASS.length]}`
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {active !== null && (
        <Lightbox
          images={images}
          active={active}
          onClose={close}
          onStep={step}
          focusRingClassName={lightboxFocusRingClassName}
        />
      )}
    </>
  );
}
