import { TrendingUp, Scale, Trophy } from "lucide-react";
import type { PipelineSummary } from "@/lib/crm/db";
import { t, type Lang } from "@/lib/crm/i18n";

/** ווידג'ט צנרת המכירות בדשבורד: כמה כסף פתוח, משוקלל, ונסגר החודש. */
export default function PipelineSummaryWidget({ summary, lang }: { summary: PipelineSummary; lang: Lang }) {
  const fmt = (n: number) => "$" + n.toLocaleString("en-US");
  const { openValue, weightedValue, openCount, wonValueMonth, wonCountMonth, byProbability } = summary;

  // אין נתונים בכלל — לא מציגים ווידג'ט ריק
  if (openValue === 0 && wonValueMonth === 0) {
    return (
      <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <TrendingUp className="h-4 w-4 text-crm-accent" />
          {t(lang, "pipeline.title")}
        </h2>
        <p className="mt-2 text-sm text-crm-muted">
          {t(lang, "pipeline.empty")}
        </p>
      </div>
    );
  }

  const barTotal = byProbability.low + byProbability.medium + byProbability.high || 1;
  const pct = (n: number) => `${Math.round((n / barTotal) * 100)}%`;

  return (
    <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <TrendingUp className="h-4 w-4 text-crm-accent" />
        {t(lang, "pipeline.title")}
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-sky-50 p-4 ring-1 ring-sky-200">
          <div className="flex items-center gap-1.5 text-xs font-medium text-sky-700">
            <TrendingUp className="h-3.5 w-3.5" /> {t(lang, "pipeline.open")}
          </div>
          <div className="mt-1.5 text-2xl font-extrabold tabular-nums text-sky-700">{fmt(openValue)}</div>
          <div className="mt-0.5 text-xs text-crm-muted">{openCount} {t(lang, "pipeline.activeDeals")}</div>
        </div>

        <div className="rounded-xl bg-violet-50 p-4 ring-1 ring-violet-200">
          <div className="flex items-center gap-1.5 text-xs font-medium text-violet-700">
            <Scale className="h-3.5 w-3.5" /> {t(lang, "pipeline.weighted")}
          </div>
          <div className="mt-1.5 text-2xl font-extrabold tabular-nums text-violet-700">{fmt(weightedValue)}</div>
          <div className="mt-0.5 text-xs text-crm-muted">{t(lang, "pipeline.byProb")}</div>
        </div>

        <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <Trophy className="h-3.5 w-3.5" /> {t(lang, "pipeline.won")}
          </div>
          <div className="mt-1.5 text-2xl font-extrabold tabular-nums text-emerald-700">{fmt(wonValueMonth)}</div>
          <div className="mt-0.5 text-xs text-crm-muted">{wonCountMonth} {t(lang, "pipeline.deals")}</div>
        </div>
      </div>

      {barTotal > 1 && (
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-xs text-crm-muted">
            <span>{t(lang, "pipeline.breakdown")}</span>
          </div>
          <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="bg-emerald-500" style={{ width: pct(byProbability.high) }} title={`${t(lang, "pipeline.high")}: ${fmt(byProbability.high)}`} />
            <div className="bg-amber-400" style={{ width: pct(byProbability.medium) }} title={`${t(lang, "pipeline.medium")}: ${fmt(byProbability.medium)}`} />
            <div className="bg-rose-400" style={{ width: pct(byProbability.low) }} title={`${t(lang, "pipeline.low")}: ${fmt(byProbability.low)}`} />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-crm-muted">
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> {t(lang, "pipeline.high")} {fmt(byProbability.high)}</span>
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" /> {t(lang, "pipeline.medium")} {fmt(byProbability.medium)}</span>
            <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-400" /> {t(lang, "pipeline.low")} {fmt(byProbability.low)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
