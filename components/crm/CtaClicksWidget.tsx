import { MessageCircle, Phone, MousePointerClick } from "lucide-react";
import type { CtaClickSummary } from "@/lib/crm/db";
import { t, type Lang } from "@/lib/crm/i18n";

function formatDateTime(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleString(lang === "he" ? "he-IL" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * לחיצות על וואטסאפ/טלפון בדף הנחיתה לא יוצרות ליד מלא (אין שם/טלפון של
 * המבקר), אבל עדיין שווה לראות שהן קרו — כדי שהאינטרס הזה לא "יתפוגג" בלי
 * שום עקבה רק כי לא מולא טופס.
 */
export default function CtaClicksWidget({ summary, lang }: { summary: CtaClickSummary; lang: Lang }) {
  const ctaLabel = (type: string) => {
    const k = "cta.type." + type;
    const label = t(lang, k);
    return label === k ? type : label;
  };
  const locLabel = (loc: string) => {
    const k = "cta.loc." + loc;
    const label = t(lang, k);
    return label === k ? loc : label;
  };

  return (
    <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <MousePointerClick className="h-4 w-4 text-crm-muted" />
          {t(lang, "cta.title")}
        </h2>
        <span className="text-xs text-crm-muted">{t(lang, "cta.last30")}</span>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-emerald-700">
          <MessageCircle className="h-4 w-4" />
          <span className="text-sm font-medium">{summary.byType.whatsapp ?? 0} {t(lang, "cta.whatsapp")}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-sky-50 px-3 py-2 text-sky-700">
          <Phone className="h-4 w-4" />
          <span className="text-sm font-medium">{summary.byType.phone ?? 0} {t(lang, "cta.phone")}</span>
        </div>
      </div>

      {summary.recent.length === 0 ? (
        <p className="mt-4 text-sm text-crm-muted">{t(lang, "cta.empty")}</p>
      ) : (
        <div className="mt-4 space-y-1.5">
          {summary.recent.map((click) => (
            <div
              key={click.id}
              className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
            >
              <span className="flex items-center gap-2">
                {click.ctaType === "whatsapp" ? (
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Phone className="h-3.5 w-3.5 text-sky-600" />
                )}
                {ctaLabel(click.ctaType)}
                <span className="text-crm-muted">
                  · {click.location ? locLabel(click.location) : "—"}
                </span>
              </span>
              <span className="text-xs text-crm-muted">{formatDateTime(click.createdAt, lang)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
