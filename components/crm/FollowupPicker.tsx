"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BellRing, AlertCircle, Check, X } from "lucide-react";
import { useT } from "@/lib/crm/LangContext";

/** ממיר ISO (UTC) לערך של &lt;input type="datetime-local"&gt; בזמן המקומי */
function isoToLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(
    d.getMinutes(),
  )}`;
}

export default function FollowupPicker({
  leadId,
  nextFollowupAt,
  followupNote,
}: {
  leadId: string;
  nextFollowupAt: string | null;
  followupNote: string | null;
}) {
  const router = useRouter();
  const t = useT();
  const [at, setAt] = useState(isoToLocalInput(nextFollowupAt));
  const [note, setNote] = useState(followupNote ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  async function patch(body: unknown) {
    setSaving(true);
    setError(false);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("request failed");
      router.refresh();
    } catch (err) {
      console.error("[FollowupPicker] failed:", err);
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  function save() {
    if (!at) return;
    // datetime-local הוא זמן מקומי ללא אזור — new Date() מפרש אותו כמקומי, וזה מה שרוצים
    patch({ setFollowup: { at: new Date(at).toISOString(), note: note || undefined } });
  }

  function clear() {
    setAt("");
    setNote("");
    patch({ setFollowup: null });
  }

  const isSet = !!nextFollowupAt;

  return (
    <div>
      <div className="flex items-center gap-2">
        <BellRing className={`h-4 w-4 ${isSet ? "text-amber-500" : "text-crm-muted"}`} />
        <input
          type="datetime-local"
          value={at}
          onChange={(e) => setAt(e.target.value)}
          disabled={saving}
          className="h-12 flex-1 rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-60"
        />
      </div>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        disabled={saving}
        placeholder={t("followup.notePh")}
        className="mt-2 h-12 w-full rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-60"
      />
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={save}
          disabled={saving || !at}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Check className="h-4 w-4" />
          {isSet ? t("followup.update") : t("followup.set")}
        </button>
        {isSet && (
          <button
            type="button"
            onClick={clear}
            disabled={saving}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-crm-border bg-crm-surface px-4 text-sm text-crm-muted transition-colors hover:bg-slate-50 disabled:opacity-60"
          >
            <X className="h-4 w-4" />
            {t("followup.done")}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {t("followup.updateFailed")}
        </p>
      )}
    </div>
  );
}
