import nextDynamic from "next/dynamic";
import { getStatusCounts, listLeads, getCtaClickSummary, listDueFollowups, getPipelineSummary, isSortKey } from "@/lib/crm/db";
import { listCrmUsers } from "@/lib/crm/users";
import { LEAD_STATUSES, STATUS_LABELS, isLeadStatus } from "@/lib/crm/statuses";
import StatCard from "@/components/crm/StatCard";
import LeadFilters from "@/components/crm/LeadFilters";
import LeadsTable from "@/components/crm/LeadsTable";
import ViewToggle from "@/components/crm/ViewToggle";
import CtaClicksWidget from "@/components/crm/CtaClicksWidget";
import TodayTasksWidget from "@/components/crm/TodayTasksWidget";
import PipelineSummaryWidget from "@/components/crm/PipelineSummaryWidget";
import { landingPages } from "@/lib/landing-pages";
import { getCrmAccess, sourceAllowed } from "@/lib/crm/access";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";
import { Download } from "lucide-react";

// נטען רק כשבוחרים בתצוגת הלוח (?view=board) — לא נדרש לתצוגת הטבלה,
// שהיא ברירת המחדל.
const KanbanBoard = nextDynamic(() => import("@/components/crm/KanbanBoard"));

export const dynamic = "force-dynamic";

const STAT_COLOR_CLASSES: Record<string, string> = {
  new: "text-slate-700",
  in_progress: "text-sky-700",
  waiting: "text-amber-700",
  needs_followup: "text-orange-700",
  closed_won: "text-emerald-700",
  not_relevant: "text-rose-700",
};

type PageProps = {
  searchParams: Record<string, string | undefined>;
};

export default async function CrmDashboardPage({ searchParams }: PageProps) {
  const statusParam = searchParams.status;
  const currentStatus = statusParam && isLeadStatus(statusParam) ? statusParam : undefined;
  const sort = searchParams.sort && isSortKey(searchParams.sort) ? searchParams.sort : "created";
  const dir = searchParams.dir === "asc" ? "asc" : "desc";
  const view = searchParams.view === "board" ? "board" : "table";
  const currentSource = searchParams.source || undefined;

  const access = await getCrmAccess();
  const allowed = access?.allowedSources ?? null;
  const lang = getLang();

  const [counts, leads, ctaClickSummary, dueFollowups, users, pipeline] = await Promise.all([
    getStatusCounts(currentSource, allowed),
    listLeads({
      search: searchParams.search,
      status: currentStatus,
      sourceSlug: searchParams.source,
      assignedTo: searchParams.assignedTo,
      from: searchParams.from,
      to: searchParams.to,
      sort,
      dir,
      allowedSources: allowed,
    }),
    getCtaClickSummary(),
    listDueFollowups(allowed, currentSource),
    listCrmUsers(),
    getPipelineSummary(currentSource, allowed),
  ]);

  // בונה קישור לכרטיס סטטוס: שומר על שאר הסינונים הקיימים, ומחליף/מבטל רק את הסטטוס
  function statusHref(status: string) {
    const params = new URLSearchParams(
      Object.fromEntries(
        Object.entries(searchParams).filter(([k, v]) => v !== undefined && k !== "status"),
      ) as Record<string, string>,
    );
    if (currentStatus !== status) {
      params.set("status", status);
    }
    const qs = params.toString();
    return qs ? `/crm?${qs}` : "/crm";
  }

  // בונה קישור לטאב מקור: שומר על שאר הסינונים, מחליף/מבטל את המקור,
  // ומאפס את סינון הסטטוס (כדי לא לנחות על תצוגה ריקה כשמחליפים מוצר)
  function sourceHref(source: string | null) {
    const params = new URLSearchParams(
      Object.fromEntries(
        Object.entries(searchParams).filter(
          ([k, v]) => v !== undefined && k !== "source" && k !== "status",
        ),
      ) as Record<string, string>,
    );
    if (source && currentSource !== source) {
      params.set("source", source);
    }
    const qs = params.toString();
    return qs ? `/crm?${qs}` : "/crm";
  }

  const visiblePages = landingPages.filter((lp) => sourceAllowed(allowed, lp.slug));
  const sourceTabs = [
    // "כל הלידים" מוצג רק אם המשתמש רשאי ליותר מקמפיין אחד
    ...(allowed === null || allowed.length > 1
      ? [{ slug: null as string | null, label: t(lang, "common.allLeads"), emoji: "📋" }]
      : []),
    ...visiblePages.map((lp) => ({
      slug: lp.slug,
      label: lp.title,
      emoji: lp.slug === "digital-signage" ? "🖥️" : "💳",
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-l from-crm-accent via-fuchsia-500 to-sky-500 p-6 text-white shadow-lg">
        <h1 className="text-2xl font-extrabold tracking-tight">{t(lang, "dash.title")}</h1>
        <p className="mt-1 text-sm text-white/90">
          {t(lang, "dash.subtitle")}
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3">
          <ViewToggle searchParams={searchParams} view={view} />
          <a
            href={`/api/leads/export?${new URLSearchParams(
              Object.fromEntries(
                Object.entries(searchParams).filter(([, v]) => v !== undefined),
              ) as Record<string, string>,
            ).toString()}`}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-crm-border bg-crm-surface px-4 text-sm font-medium text-slate-700 shadow-card-light transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4" />
            {t(lang, "dash.exportCsv")}
          </a>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-crm-border pb-1">
        {sourceTabs.map((tab) => {
          const active = (tab.slug ?? undefined) === currentSource;
          return (
            <a
              key={tab.slug ?? "all"}
              href={sourceHref(tab.slug)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-t-lg border-b-2 px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crm-accent focus-visible:ring-offset-2 ${
                active
                  ? "border-crm-accent bg-crm-accent-soft text-crm-accent"
                  : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span aria-hidden="true">{tab.emoji}</span>
              {tab.label}
            </a>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {LEAD_STATUSES.map((status) => (
          <StatCard
            key={status}
            label={t(lang, "status." + status)}
            count={counts[status] ?? 0}
            colorClass={STAT_COLOR_CLASSES[status]}
            href={statusHref(status)}
            active={currentStatus === status}
          />
        ))}
      </div>

      <PipelineSummaryWidget summary={pipeline} lang={lang} />

      <TodayTasksWidget leads={dueFollowups} lang={lang} />

      <CtaClicksWidget summary={ctaClickSummary} lang={lang} />

      <LeadFilters
        defaultValues={{
          search: searchParams.search,
          status: searchParams.status,
          source: searchParams.source,
          assignedTo: searchParams.assignedTo,
          from: searchParams.from,
          to: searchParams.to,
        }}
        users={users}
      />

      {view === "board" ? (
        <KanbanBoard leads={leads} />
      ) : (
        <LeadsTable leads={leads} searchParams={searchParams} sort={sort} dir={dir} />
      )}
    </div>
  );
}
