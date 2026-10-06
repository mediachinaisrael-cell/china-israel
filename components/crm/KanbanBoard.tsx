"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone, AlertTriangle } from "lucide-react";
import type { Lead } from "@/lib/crm/types";
import { LEAD_STATUSES, STATUS_COLORS, type LeadStatus } from "@/lib/crm/statuses";
import { landingPages } from "@/lib/landing-pages";
import { isStaleLead } from "@/lib/crm/staleness";
import { useT, useLang } from "@/lib/crm/LangContext";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

function formatDate(iso: string, lang: "he" | "en"): string {
  return new Date(iso).toLocaleDateString(lang === "he" ? "he-IL" : "en-US", { day: "2-digit", month: "2-digit" });
}

const COLUMN_ACCENT: Record<LeadStatus, string> = {
  new: "border-t-slate-400",
  in_progress: "border-t-sky-400",
  waiting: "border-t-amber-400",
  needs_followup: "border-t-orange-400",
  closed_won: "border-t-emerald-400",
  not_relevant: "border-t-rose-400",
};

export default function KanbanBoard({ leads }: { leads: Lead[] }) {
  const router = useRouter();
  const t = useT();
  const lang = useLang();
  const [leadsState, setLeadsState] = useState(leads);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<LeadStatus | null>(null);
  const [movingId, setMovingId] = useState<string | null>(null);
  const [justMovedId, setJustMovedId] = useState<string | null>(null);

  // מסנכרנים עם הנתונים מהשרת (אחרי router.refresh) בלי לגרום לקפיצה חזרה,
  // כי העדכון האופטימי המקומי כבר משקף את אותו הסטטוס.
  useEffect(() => {
    setLeadsState(leads);
  }, [leads]);

  // ממוין רק כשרשימת הלידים משתנה בפועל, לא בכל רינדור (גרירה/hover/movingId
  // גורמים לרינדורים תכופים של הקומפוננטה הזו).
  const columns = useMemo(
    () =>
      LEAD_STATUSES.map((status) => ({
        status,
        leads: leadsState.filter((lead) => lead.status === status),
      })),
    [leadsState],
  );

  async function moveTo(leadId: string, status: LeadStatus) {
    const lead = leadsState.find((l) => l.id === leadId);
    if (!lead || lead.status === status) return;
    const prevStatus = lead.status;

    // מזיזים את הכרטיסייה מיד בצד הלקוח, כדי שהמעבר בין העמודות יראה חלק
    // ומיידי, ולא יחכה לסבב מלא לשרת + רענון של כל הדף.
    setLeadsState((prev) => prev.map((l) => (l.id === leadId ? { ...l, status } : l)));
    setJustMovedId(leadId);
    setMovingId(leadId);
    window.setTimeout(() => setJustMovedId((id) => (id === leadId ? null : id)), 900);

    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("request failed");
      router.refresh();
    } catch (err) {
      console.error("[KanbanBoard] failed to move lead:", err);
      setLeadsState((prev) => prev.map((l) => (l.id === leadId ? { ...l, status: prevStatus } : l)));
      alert(t("kanban.moveFailed"));
    } finally {
      setMovingId(null);
    }
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {columns.map((col) => (
        <div
          key={col.status}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverStatus(col.status);
          }}
          onDragLeave={() => setDragOverStatus((s) => (s === col.status ? null : s))}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverStatus(null);
            if (draggedId) moveTo(draggedId, col.status);
          }}
          className={`flex min-w-0 flex-col rounded-2xl border border-t-4 ${COLUMN_ACCENT[col.status]} border-crm-border bg-slate-50/60 p-3 transition-colors ${
            dragOverStatus === col.status ? "bg-sky-50 ring-2 ring-sky-300" : ""
          }`}
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <h3 className="truncate text-sm font-semibold text-slate-800">{t("status." + col.status)}</h3>
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-crm-muted ring-1 ring-crm-border">
              {col.leads.length}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {col.leads.length === 0 && (
              <p className="rounded-xl border border-dashed border-crm-border p-4 text-center text-xs text-crm-muted">
                {t("kanban.noLeads")}
              </p>
            )}
            {col.leads.map((lead) => {
              const stale = isStaleLead(lead);
              const justMoved = justMovedId === lead.id;
              return (
                <div
                  key={lead.id}
                  draggable
                  onDragStart={() => setDraggedId(lead.id)}
                  onDragEnd={() => setDraggedId(null)}
                  className={`cursor-grab space-y-1.5 rounded-xl border border-crm-border bg-white p-3 shadow-card-light transition-all duration-300 active:cursor-grabbing ${
                    draggedId === lead.id ? "opacity-40" : ""
                  } ${movingId === lead.id ? "pointer-events-none opacity-60" : ""} ${
                    justMoved ? "scale-[1.03] shadow-lg ring-2 ring-sky-400" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <Link
                      href={`/crm/${lead.id}`}
                      className="text-sm font-semibold text-slate-900 hover:underline"
                    >
                      {lead.fullName}
                    </Link>
                    {stale && (
                      <span title={t("kanban.staleTitle")}>
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      </span>
                    )}
                  </div>
                  {lead.businessName && (
                    <p className="text-xs text-crm-muted">{lead.businessName}</p>
                  )}
                  <p className="flex items-center gap-1 text-xs text-slate-600">
                    <Phone className="h-3 w-3" />
                    {lead.phone}
                  </p>
                  <div className="flex items-center justify-between text-xs text-crm-muted">
                    <span>{sourceLabel(lead.sourceSlug)}</span>
                    <span>{formatDate(lead.createdAt, lang)}</span>
                  </div>
                  {lead.assignedTo && (
                    <p className="truncate text-xs text-sky-700">{lead.assignedTo}</p>
                  )}
                  <select
                    value={lead.status}
                    disabled={movingId === lead.id}
                    onChange={(e) => moveTo(lead.id, e.target.value as LeadStatus)}
                    onClick={(e) => e.stopPropagation()}
                    className={`mt-1 h-11 w-full cursor-pointer rounded-lg px-2 text-base font-medium ${STATUS_COLORS[lead.status]}`}
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {t("status." + s)}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
