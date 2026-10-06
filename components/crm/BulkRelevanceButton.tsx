"use client";

import { useState } from "react";
import { MessageCircle, X, Check, SkipForward } from "lucide-react";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { useT } from "@/lib/crm/LangContext";

/**
 * "בדיקת רלוונטיות לכולם" — עובר ליד-אחר-ליד: פותח וואטסאפ עם הודעת בדיקה
 * מוכנה לכל ליד, המשתמש שולח, וממשיך לבא. שליחה 1-1 (לא המונית) — כדי לא
 * לסכן חסימה של המספר. עובד רק על הלידים שהועברו (למשל מסכי פרסום).
 */

type Target = { name: string; phone: string };

function relevanceMessage(name: string): string {
  const first = (name || "").trim().split(/\s+/)[0] || "";
  return (
    `היי ${first} 🙂 כאן טל מ-China Israel.\n` +
    `פנית אלינו בעבר לגבי מסך פרסום לעסק, ואני עושה סדר בפניות הפתוחות.\n\n` +
    `רק כדי לדעת איך להתקדם — הנושא עדיין רלוונטי עבורך?\n` +
    `אם כן, אשמח להתאים לך את המסך הנכון ולשלוח מחיר. אם לא הזמן — תגיד לי ואשאיר אותך בשקט 🙏`
  );
}

export default function BulkRelevanceButton({ targets }: { targets: Target[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [sent, setSent] = useState<Set<number>>(new Set());

  if (targets.length === 0) return null;

  const current = targets[idx];
  const done = idx >= targets.length;

  function sendCurrent() {
    if (!current) return;
    const url = leadWhatsAppLink(current.phone, relevanceMessage(current.name));
    window.open(url, "_blank");
    setSent((s) => new Set(s).add(idx));
  }
  function next() {
    setIdx((i) => Math.min(i + 1, targets.length));
  }
  function reset() {
    setOpen(false);
    setIdx(0);
    setSent(new Set());
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/25"
      >
        <MessageCircle className="h-4 w-4" />
        {t("bulk.button")} ({targets.length})
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={reset}>
          <div
            className="w-full max-w-md rounded-2xl bg-crm-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            dir={t.lang === "he" ? "rtl" : "ltr"}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-bold text-slate-900">{t("bulk.title")}</h3>
              <button type="button" onClick={reset} className="text-crm-muted hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            {done ? (
              <div className="mt-4 text-center">
                <div className="text-4xl">🎉</div>
                <p className="mt-2 font-semibold text-slate-900">{t("bulk.doneTitle")}</p>
                <p className="mt-1 text-sm text-crm-muted">
                  {t("bulk.doneCount").replace("{sent}", String(sent.size)).replace("{total}", String(targets.length))}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-crm-accent px-5 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  {t("bulk.close")}
                </button>
              </div>
            ) : (
              <>
                <p className="mt-1 text-sm text-crm-muted">
                  {t("bulk.progress").replace("{n}", String(idx + 1)).replace("{total}", String(targets.length))}
                </p>

                <div className="mt-4 rounded-xl border border-crm-border bg-crm-bg p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{current.name}</span>
                    <span dir="ltr" className="text-sm tabular-nums text-crm-muted">{current.phone}</span>
                  </div>
                  <p dir="rtl" className="mt-2 whitespace-pre-wrap text-[13px] leading-relaxed text-slate-600">
                    {relevanceMessage(current.name)}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={sendCurrent}
                    className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 text-sm font-bold text-white hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {sent.has(idx) ? t("bulk.sentReopen") : t("bulk.openSend")}
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-crm-border bg-crm-surface px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {sent.has(idx) ? <Check className="h-4 w-4 text-emerald-600" /> : <SkipForward className="h-4 w-4" />}
                    {t("bulk.next")}
                  </button>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-crm-accent transition-all"
                    style={{ width: `${Math.round((idx / targets.length) * 100)}%` }}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
