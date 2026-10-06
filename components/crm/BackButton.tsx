"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useT, useLang } from "@/lib/crm/LangContext";

/**
 * כפתור "חזרה" חכם: חוזר לדף הקודם בהיסטוריית הדפדפן (router.back), כך
 * שמי שהגיע מלוח המכירות / מדף מסונן חוזר בדיוק לשם עם הבחירה שלו — במקום
 * לקפוץ לדף הבית הריק. אם אין היסטוריה (נכנסו ישירות), נופל חזרה ל-fallback.
 */
export default function BackButton({
  fallback = "/crm",
  label,
}: {
  fallback?: string;
  label?: string;
}) {
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const resolvedLabel = label ?? t("back.default");
  const BackArrow = lang === "he" ? ArrowRight : ArrowLeft;

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallback);
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="inline-flex items-center gap-1.5 text-sm text-crm-muted transition-colors hover:text-slate-700"
    >
      <BackArrow className="h-4 w-4" />
      {resolvedLabel}
    </button>
  );
}
