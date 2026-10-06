"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound, AlertCircle } from "lucide-react";
import type { CrmUser } from "@/lib/crm/users";
import { useT } from "@/lib/crm/LangContext";

export default function AssigneeEditor({
  leadId,
  assignedTo,
  users,
}: {
  leadId: string;
  assignedTo: string | null;
  users: CrmUser[];
}) {
  const router = useRouter();
  const t = useT();
  const [value, setValue] = useState(assignedTo ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  async function save() {
    if (value === (assignedTo ?? "")) return;
    setSaving(true);
    setError(false);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignedTo: value || null }),
      });
      if (!res.ok) throw new Error("request failed");
      router.refresh();
    } catch (err) {
      console.error("[AssigneeEditor] failed to update assignee:", err);
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-2">
        <UserRound className="h-4 w-4 text-crm-muted" />
        <select
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          onBlur={save}
          disabled={saving}
          className="h-12 flex-1 rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-60"
        >
          <option value="">{t("assignee.unassigned")}</option>
          {users.map((u) => (
            <option key={u.id} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {t("assignee.updateFailed")}
        </p>
      )}
    </div>
  );
}
