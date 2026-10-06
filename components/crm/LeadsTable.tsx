"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, ArrowDown, ArrowUpDown, AlertTriangle, Trash2, Phone, MessageCircle } from "lucide-react";
import type { Lead } from "@/lib/crm/types";
import StatusBadge from "./StatusBadge";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { landingPages } from "@/lib/landing-pages";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/crm/statuses";
import { isStaleLead } from "@/lib/crm/staleness";
import { useT } from "@/lib/crm/LangContext";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function SortIcon({ column, sort, dir }: { column: string; sort: string; dir: "asc" | "desc" }) {
  if (sort !== column) return <ArrowUpDown className="h-3 w-3 opacity-40" />;
  return dir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />;
}

type LeadsTableProps = {
  leads: Lead[];
  searchParams: Record<string, string | undefined>;
  sort: string;
  dir: "asc" | "desc";
};

export default function LeadsTable({ leads, searchParams, sort, dir }: LeadsTableProps) {
  const router = useRouter();
  const t = useT();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkStatus, setBulkStatus] = useState<LeadStatus>("in_progress");
  const [applying, setApplying] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function sortHref(key: string) {
    const params = new URLSearchParams(
      Object.fromEntries(
        Object.entries(searchParams).filter(([, v]) => v !== undefined),
      ) as Record<string, string>,
    );
    params.set("sort", key);
    params.set("dir", sort === key && dir === "asc" ? "desc" : "asc");
    return `/crm?${params.toString()}`;
  }

  function toggleAll() {
    setSelected((prev) => (prev.size === leads.length ? new Set() : new Set(leads.map((l) => l.id))));
  }

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function applyBulkStatus() {
    if (selected.size === 0) return;
    setApplying(true);
    try {
      const res = await fetch("/api/leads/bulk-status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: Array.from(selected),
          status: bulkStatus,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSelected(new Set());
      router.refresh();
    } catch (err) {
      console.error("[LeadsTable] bulk status update failed:", err);
      alert(t("leadsTable.bulkStatusFailed"));
    } finally {
      setApplying(false);
    }
  }

  async function deleteSelected() {
    if (selected.size === 0) return;
    const ok = window.confirm(
      t("leadsTable.deleteConfirm").replace("{count}", String(selected.size)),
    );
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selected) }),
      });
      if (!res.ok) throw new Error("request failed");
      setSelected(new Set());
      router.refresh();
    } catch (err) {
      console.error("[LeadsTable] delete failed:", err);
      alert(t("leadsTable.deleteFailed"));
    } finally {
      setDeleting(false);
    }
  }

  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-crm-border bg-crm-surface p-10 text-center text-crm-muted">
        {t("leadsTable.empty")}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {selected.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3">
          <span className="text-sm font-medium text-sky-900">{selected.size} {t("leadsTable.selected")}</span>
          <select
            value={bulkStatus}
            onChange={(e) => setBulkStatus(e.target.value as LeadStatus)}
            className="h-11 rounded-lg border border-crm-border bg-white px-2 text-base text-slate-800"
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {t("status." + s)}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={applyBulkStatus}
            disabled={applying}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {applying ? t("leadsTable.updating") : t("leadsTable.applyStatus")}
          </button>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-sm text-crm-muted hover:text-slate-700"
          >
            {t("leadsTable.clearSelection")}
          </button>
          <button
            type="button"
            onClick={deleteSelected}
            disabled={deleting}
            className="ms-auto inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-300 bg-white px-4 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 className="h-4 w-4" />
            {deleting ? t("leadsTable.deleting") : t("leadsTable.delete")}
          </button>
        </div>
      )}

      {/* מובייל: כרטיסים מוערמים במקום טבלה — טבלה עם 8 עמודות לא ניתנת לשימוש במסך צר */}
      <div className="flex flex-col gap-2 md:hidden">
        {leads.map((lead) => {
          const stale = isStaleLead(lead);
          return (
            <div
              key={lead.id}
              className={`space-y-1.5 rounded-xl border border-crm-border bg-crm-surface p-3 shadow-card-light ${
                selected.has(lead.id) ? "bg-sky-50 ring-1 ring-sky-300" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <label className="-m-2 flex items-start gap-2 p-2">
                  <input
                    type="checkbox"
                    checked={selected.has(lead.id)}
                    onChange={() => toggleOne(lead.id)}
                    className="mt-0.5 h-5 w-5 cursor-pointer rounded border-crm-border"
                    aria-label={`${t("leadsTable.selectLead")} ${lead.fullName}`}
                  />
                  <span>
                    <Link href={`/crm/${lead.id}`} className="font-medium text-slate-900 hover:underline">
                      {lead.fullName}
                    </Link>
                    {lead.businessName && (
                      <span className="block text-xs text-crm-muted">{lead.businessName}</span>
                    )}
                  </span>
                </label>
                <div className="flex items-center gap-1.5">
                  {stale && (
                    <span title={t("leadsTable.stale")}>
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    </span>
                  )}
                  <StatusBadge status={lead.status} />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-crm-muted">
                <span>{lead.phone}</span>
                <span>{sourceLabel(lead.sourceSlug)}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-crm-muted">
                <span>{t("leadsTable.entered")} {formatDate(lead.createdAt)}</span>
                <span>{lead.assignedTo || t("leadsTable.noAssignee")}</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={`tel:${lead.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-crm-border bg-white text-sm font-medium text-slate-700"
                >
                  <Phone className="h-4 w-4" /> {t("leadsTable.call")}
                </a>
                <a
                  href={leadWhatsAppLink(lead.phone, t("leadsTable.waGreeting").replace("{name}", lead.fullName))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" /> {t("leadsTable.whatsapp")}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden overflow-x-auto rounded-2xl border border-crm-border bg-crm-surface shadow-card-light md:block">
        <table className="w-full min-w-[920px] text-right text-sm">
          <thead className="border-b border-crm-border bg-slate-50 text-crm-muted">
            <tr>
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selected.size === leads.length}
                  onChange={toggleAll}
                  className="h-4 w-4 cursor-pointer rounded border-crm-border"
                  aria-label={t("leadsTable.selectAll")}
                />
              </th>
              <th className="px-4 py-3 font-medium">
                <Link href={sortHref("name")} className="flex items-center gap-1 hover:text-slate-800">
                  {t("leadsTable.col.name")}
                  <SortIcon column="name" sort={sort} dir={dir} />
                </Link>
              </th>
              <th className="px-4 py-3 font-medium">{t("leadsTable.col.phone")}</th>
              <th className="px-4 py-3 font-medium">{t("leadsTable.col.source")}</th>
              <th className="px-4 py-3 font-medium">
                <Link href={sortHref("created")} className="flex items-center gap-1 hover:text-slate-800">
                  {t("leadsTable.col.created")}
                  <SortIcon column="created" sort={sort} dir={dir} />
                </Link>
              </th>
              <th className="px-4 py-3 font-medium">
                <Link href={sortHref("updated")} className="flex items-center gap-1 hover:text-slate-800">
                  {t("leadsTable.col.updated")}
                  <SortIcon column="updated" sort={sort} dir={dir} />
                </Link>
              </th>
              <th className="px-4 py-3 font-medium">{t("leadsTable.col.assignee")}</th>
              <th className="px-4 py-3 font-medium">
                <Link href={sortHref("status")} className="flex items-center gap-1 hover:text-slate-800">
                  {t("leadsTable.col.status")}
                  <SortIcon column="status" sort={sort} dir={dir} />
                </Link>
              </th>
              <th className="px-4 py-3 font-medium">{t("leadsTable.col.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => {
              const stale = isStaleLead(lead);
              return (
                <tr
                  key={lead.id}
                  className={`border-b border-crm-border last:border-0 hover:bg-slate-50 ${
                    selected.has(lead.id) ? "bg-sky-50" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(lead.id)}
                      onChange={() => toggleOne(lead.id)}
                      className="h-4 w-4 cursor-pointer rounded border-crm-border"
                      aria-label={`${t("leadsTable.selectLead")} ${lead.fullName}`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Link href={`/crm/${lead.id}`} className="font-medium text-slate-900 hover:underline">
                        {lead.fullName}
                      </Link>
                      {stale && (
                        <span title={t("leadsTable.stale")}>
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                        </span>
                      )}
                    </div>
                    {lead.businessName && (
                      <p className="text-xs text-crm-muted">{lead.businessName}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{lead.phone}</td>
                  <td className="px-4 py-3 text-slate-700">
                    {sourceLabel(lead.sourceSlug)}
                    {lead.utmCampaign && (
                      <p className="text-xs text-crm-muted">{lead.utmCampaign}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{formatDate(lead.createdAt)}</td>
                  <td className="px-4 py-3 text-slate-700">{formatDate(lead.updatedAt)}</td>
                  <td className="px-4 py-3 text-slate-700">{lead.assignedTo || "—"}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={lead.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${lead.phone}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-crm-border bg-crm-surface text-slate-600 transition-colors hover:bg-slate-50"
                        aria-label={`${t("leadsTable.callAria")}${lead.fullName}`}
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                      <a
                        href={leadWhatsAppLink(lead.phone, t("leadsTable.waGreeting").replace("{name}", lead.fullName))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-white transition-colors hover:bg-emerald-600"
                        aria-label={`${t("leadsTable.whatsappAria")}${lead.fullName}`}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
