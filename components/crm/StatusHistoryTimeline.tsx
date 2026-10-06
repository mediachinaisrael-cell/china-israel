import { History } from "lucide-react";
import type { LeadStatusChange } from "@/lib/crm/types";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

function formatDateTime(iso: string, lang: "he" | "en"): string {
  return new Date(iso).toLocaleString(lang === "he" ? "he-IL" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StatusHistoryTimeline({ history }: { history: LeadStatusChange[] }) {
  const lang = getLang();
  return (
    <div>
      <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <History className="h-4 w-4" />
        {t(lang, "history.title")}
      </h2>
      <ol className="mt-3 space-y-2 border-r-2 border-crm-border pr-4">
        {history
          .slice()
          .reverse()
          .map((change, i) => (
            <li key={i} className="text-sm">
              <span className="font-medium text-slate-800">
                {change.from ? `${t(lang, "status." + change.from)} → ` : ""}
                {t(lang, "status." + change.to)}
              </span>
              <span className="mr-2 text-xs text-crm-muted">
                {formatDateTime(change.changedAt, lang)}
                {change.changedBy ? ` · ${change.changedBy}` : ""}
              </span>
            </li>
          ))}
      </ol>
    </div>
  );
}
