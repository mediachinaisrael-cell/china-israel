import Link from "next/link";
import BackButton from "@/components/crm/BackButton";
import { listLeads } from "@/lib/crm/db";
import { buildBoard, BUCKET_META, type Bucket } from "@/lib/crm/board";
import { landingPages } from "@/lib/landing-pages";
import { getCrmAccess, sourceAllowed } from "@/lib/crm/access";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";
import BoardCard from "@/components/crm/BoardCard";
import BulkRelevanceButton from "@/components/crm/BulkRelevanceButton";

export const dynamic = "force-dynamic";

// זהות צבעונית מלאה לכל דלי דחיפות
const TONE = {
  red:    { kpiBg: "bg-rose-50",   kpiText: "text-rose-600",   ring: "ring-rose-200",   secBar: "bg-rose-500",   badge: "bg-rose-100 text-rose-700",     glow: "shadow-rose-100" },
  orange: { kpiBg: "bg-orange-50", kpiText: "text-orange-600", ring: "ring-orange-200", secBar: "bg-orange-500", badge: "bg-orange-100 text-orange-700", glow: "shadow-orange-100" },
  yellow: { kpiBg: "bg-amber-50",  kpiText: "text-amber-600",  ring: "ring-amber-200",  secBar: "bg-amber-500",  badge: "bg-amber-100 text-amber-700",   glow: "shadow-amber-100" },
  blue:   { kpiBg: "bg-sky-50",    kpiText: "text-sky-600",    ring: "ring-sky-200",    secBar: "bg-sky-500",    badge: "bg-sky-100 text-sky-700",       glow: "shadow-sky-100" },
} as const;
type Tone = keyof typeof TONE;

type PageProps = { searchParams: Record<string, string | undefined> };

export default async function SalesBoardPage({ searchParams }: PageProps) {
  const source = searchParams.source || undefined;
  const access = await getCrmAccess();
  const allowed = access?.allowedSources ?? null;
  const lang = getLang();
  const leads = await listLeads({ sourceSlug: source, allowedSources: allowed });
  const board = buildBoard(leads, lang);
  const relevanceTargets = board.map((it) => ({ name: it.lead.fullName, phone: it.lead.phone }));

  const order: Bucket[] = ["overdue", "today", "stale", "soon"];
  const counts = Object.fromEntries(
    order.map((b) => [b, board.filter((i) => i.bucket === b).length]),
  ) as Record<Bucket, number>;

  const visiblePages = landingPages.filter((lp) => sourceAllowed(allowed, lp.slug));
  const sourceTabs = [
    ...(allowed === null || allowed.length > 1
      ? [{ slug: undefined as string | undefined, label: t(lang, "common.allSources") }]
      : []),
    ...visiblePages.map((lp) => ({ slug: lp.slug, label: lp.title })),
  ];
  const sourceHref = (slug?: string) => (slug ? `/crm/board?source=${slug}` : "/crm/board");

  return (
    <div className="space-y-6">
      <BackButton label={t(lang, "lead.back")} />

      {/* כותרת עם גרדיאנט */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-l from-crm-accent via-fuchsia-500 to-sky-500 p-6 text-white shadow-lg">
        <h1 className="text-2xl font-extrabold tracking-tight">{t(lang, "board.title")}</h1>
        <p className="mt-1 text-sm text-white/90">
          {board.length} {t(lang, "board.subtitle")}
        </p>
        <div className="mt-4">
          <BulkRelevanceButton targets={relevanceTargets} />
        </div>
      </div>

      {/* טאבים לפי מקור */}
      <div className="flex flex-wrap gap-2">
        {sourceTabs.map((t) => {
          const active = (t.slug ?? undefined) === source;
          return (
            <Link
              key={t.slug ?? "all"}
              href={sourceHref(t.slug)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-semibold transition-all ${
                active
                  ? "bg-crm-accent text-white shadow-md"
                  : "bg-crm-surface text-slate-600 ring-1 ring-crm-border hover:ring-crm-accent hover:text-crm-accent"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      {/* כרטיסי KPI צבעוניים */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {order.map((b) => {
          const tone = TONE[BUCKET_META[b].tone as Tone];
          return (
            <div key={b} className={`rounded-2xl p-4 text-center ring-1 ${tone.kpiBg} ${tone.ring}`}>
              <div className="text-3xl leading-none">{BUCKET_META[b].emoji}</div>
              <div className={`mt-2 text-3xl font-extrabold leading-none ${tone.kpiText}`}>{counts[b]}</div>
              <div className="mt-1.5 text-xs font-medium text-slate-500">{t(lang, "board.bucket." + b)}</div>
            </div>
          );
        })}
      </div>

      {board.length === 0 && (
        <p className="rounded-2xl border border-crm-border bg-crm-surface p-8 text-center text-sm text-crm-muted">
          {t(lang, "board.empty")}
        </p>
      )}

      {/* סקשנים לפי דלי */}
      {order.map((b) => {
        const items = board.filter((i) => i.bucket === b);
        if (items.length === 0) return null;
        const meta = BUCKET_META[b];
        const tone = TONE[meta.tone as Tone];
        return (
          <section key={b}>
            <div className="mb-3 flex items-center gap-2.5">
              <span className={`h-6 w-1.5 rounded-full ${tone.secBar}`} aria-hidden="true" />
              <span className="text-xl" aria-hidden="true">{meta.emoji}</span>
              <h2 className="text-lg font-extrabold text-slate-900">{t(lang, "board.bucket." + b)}</h2>
              <span className={`ms-auto rounded-full px-2.5 py-0.5 text-[13px] font-bold ${tone.badge}`}>
                {items.length}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {items.map((it) => (
                <BoardCard key={it.lead.id} item={it} tone={meta.tone} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
