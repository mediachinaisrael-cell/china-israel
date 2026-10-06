"use client";

import type { AnchorHTMLAttributes } from "react";
import { captureLeadSource } from "@/lib/crm/utm";

type TrackedCtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  ctaType: "whatsapp" | "phone";
  /** איפה בדף הכפתור נמצא (hero/header/floating/mid_cta/contact/footer) — לצורכי ניתוח בלבד */
  location: string;
  sourceSlug: string;
};

/**
 * כפתור וואטסאפ/טלפון שמתעד את הלחיצה ב-CRM לפני שממשיך לניווט הרגיל —
 * כדי שלחיצה על הכפתור הכי בולט בדף לא תיעלם בלי שום תיעוד, גם אם המבקר
 * לא ממלא את הטופס. לא חוסם ולא מאט את הניווט: best-effort, נכשל בשקט.
 */
export default function TrackedCtaLink({
  ctaType,
  location,
  sourceSlug,
  onClick,
  ...anchorProps
}: TrackedCtaLinkProps) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    try {
      const source = captureLeadSource(sourceSlug);
      const payload = JSON.stringify({ ctaType, location, ...source });
      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/cta-clicks", blob);
      } else {
        fetch("/api/cta-clicks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch (err) {
      console.error("[TrackedCtaLink] failed to log click:", err);
    }
    onClick?.(e);
  }

  return <a {...anchorProps} onClick={handleClick} />;
}
