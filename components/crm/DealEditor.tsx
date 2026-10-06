"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DollarSign, Check, AlertCircle } from "lucide-react";
import { useT } from "@/lib/crm/LangContext";

/**
 * עורך עסקה בכרטיס הליד: שווי משוער בדולר + סיכוי סגירה (נמוך/בינוני/גבוה).
 * מזין את ווידג'ט הצנרת בדשבורד. שומר דרך PATCH /api/leads/{id} + router.refresh.
 */

type Prob = "low" | "medium" | "high";
const PROBS: { value: Prob; labelKey: string; cls: string }[] = [
  { value: "low", labelKey: "dealEditor.probLow", cls: "bg-rose-100 text-rose-700 ring-rose-300" },
  { value: "medium", labelKey: "dealEditor.probMed", cls: "bg-amber-100 text-amber-700 ring-amber-300" },
  { value: "high", labelKey: "dealEditor.probHigh", cls: "bg-emerald-100 text-emerald-700 ring-emerald-300" },
];

export default function DealEditor({
  leadId,
  dealValue,
  dealProbability,
}: {
  leadId: string;
  dealValue: number | null;
  dealProbability: Prob | null;
}) {
  const router = useRouter();
  const t = useT();
  const [value, setValue] = useState(dealValue != null ? String(dealValue) : "");
  const [prob, setProb] = useState<Prob | null>(dealProbability);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);

  async function patch(body: unknown) {
    setSaving(true);
    setError(false);
    setSaved(false);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("request failed");
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
      router.refresh();
    } catch (err) {
      console.error("[DealEditor] save failed:", err);
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  function save() {
    const num = value.trim() === "" ? null : Number(value.replace(/[^\d.]/g, ""));
    if (num !== null && (isNaN(num) || num < 0)) {
      setError(true);
      return;
    }
    patch({ dealValue: num, dealProbability: prob });
  }

  function pickProb(p: Prob) {
    const next = prob === p ? null : p;
    setProb(next);
    // שמירה מיידית של הסיכוי (השווי נשמר בכפתור)
    const num = value.trim() === "" ? null : Number(value.replace(/[^\d.]/g, ""));
    patch({ dealValue: num !== null && !isNaN(num) ? num : null, dealProbability: next });
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs font-medium text-crm-muted">{t("dealEditor.valueLabel")}</label>
        <div className="relative">
          <DollarSign className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-crm-muted" />
          <input
            type="text"
            inputMode="numeric"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={saving}
            placeholder={t("dealEditor.valuePlaceholder")}
            className="h-12 w-full rounded-lg border border-crm-border bg-crm-surface pr-9 pl-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-crm-accent"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-crm-muted">{t("dealEditor.probLabel")}</label>
        <div className="flex gap-2">
          {PROBS.map((pr) => {
            const active = prob === pr.value;
            return (
              <button
                key={pr.value}
                type="button"
                onClick={() => pickProb(pr.value)}
                disabled={saving}
                className={`flex min-h-[40px] flex-1 items-center justify-center rounded-lg text-sm font-semibold ring-1 transition-all ${
                  active ? pr.cls : "bg-crm-surface text-slate-500 ring-crm-border hover:ring-crm-accent/50"
                }`}
              >
                {t(pr.labelKey)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-crm-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-60"
        >
          {saving ? t("dealEditor.saving") : t("dealEditor.saveValue")}
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1 text-sm text-emerald-600">
            <Check className="h-4 w-4" /> {t("dealEditor.saved")}
          </span>
        )}
        {error && (
          <span role="alert" className="inline-flex items-center gap-1 text-sm text-rose-600">
            <AlertCircle className="h-4 w-4" /> {t("dealEditor.error")}
          </span>
        )}
      </div>
    </div>
  );
}
