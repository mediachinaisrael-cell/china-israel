"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StickyNote, AlertCircle } from "lucide-react";
import type { LeadNote } from "@/lib/crm/types";
import { useCurrentUser } from "@/lib/crm/CurrentUserContext";
import { useT, useLang } from "@/lib/crm/LangContext";

function formatDateTime(iso: string, lang: "he" | "en"): string {
  return new Date(iso).toLocaleString(lang === "he" ? "he-IL" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotesList({ leadId, notes }: { leadId: string; notes: LeadNote[] }) {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const t = useT();
  const lang = useLang();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) {
      setError(t("notes.errEmpty"));
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ addNote: { text: text.trim() } }),
      });
      if (!res.ok) throw new Error("request failed");
      setText("");
      router.refresh();
    } catch (err) {
      console.error("[NotesList] failed to add note:", err);
      setError(t("notes.errSave"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <StickyNote className="h-4 w-4" />
        {t("notes.title")}
      </h2>

      <div className="mt-3 space-y-2">
        {notes.length === 0 && <p className="text-sm text-crm-muted">{t("notes.empty")}</p>}
        {notes.map((note, i) => (
          <div key={i} className="rounded-lg border border-crm-border bg-slate-50 p-3">
            <p className="text-sm text-slate-800">{note.text}</p>
            <p className="mt-1 text-xs text-crm-muted">
              {note.author} · {formatDateTime(note.createdAt, lang)}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="mt-4 space-y-2">
        <p className="text-xs text-crm-muted">{t("notes.addingAs")} {currentUser.name}</p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("notes.placeholder")}
          rows={2}
          className="w-full rounded-lg border border-crm-border px-3 py-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
        {error && (
          <p role="alert" className="flex items-center gap-1.5 text-sm text-rose-600">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? t("notes.saving") : t("notes.addNote")}
        </button>
      </form>
    </div>
  );
}
