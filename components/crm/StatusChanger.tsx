"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { LEAD_STATUSES, STATUS_COLORS, type LeadStatus } from "@/lib/crm/statuses";
import { useT } from "@/lib/crm/LangContext";

const ACTIVE_RING: Record<LeadStatus, string> = {
  new: "ring-slate-400",
  in_progress: "ring-sky-400",
  waiting: "ring-amber-400",
  needs_followup: "ring-orange-400",
  closed_won: "ring-emerald-400",
  not_relevant: "ring-rose-400",
};

export default function StatusChanger({ leadId, status }: { leadId: string; status: LeadStatus }) {
  const router = useRouter();
  const t = useT();
  const [saving, setSaving] = useState<LeadStatus | null>(null);
  const [error, setError] = useState(false);

  async function handleChange(next: LeadStatus) {
    if (next === status || saving) return;
    setSaving(next);
    setError(false);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error("request failed");
      router.refresh();
    } catch (err) {
      console.error("[StatusChanger] failed to update status:", err);
      setError(true);
    } finally {
      setSaving(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("statusChanger.aria")}>
        {LEAD_STATUSES.map((s) => {
          const isActive = s === status;
          const isSaving = saving === s;
          return (
            <button
              key={s}
              type="button"
              disabled={saving !== null}
              onClick={() => handleChange(s)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${
                isActive
                  ? `${STATUS_COLORS[s]} ring-2 ${ACTIVE_RING[s]} disabled:opacity-100`
                  : "bg-white text-slate-600 ring-1 ring-inset ring-crm-border hover:bg-slate-50 disabled:opacity-60"
              }`}
            >
              {isSaving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : isActive ? (
                <Check className="h-3.5 w-3.5" />
              ) : null}
              {t(`status.${s}`)}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-rose-600">
          {t("statusChanger.updateFailed")}
        </p>
      )}
    </div>
  );
}
