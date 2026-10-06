import Link from "next/link";
import { Phone, MessageCircle, StickyNote } from "lucide-react";
import type { BoardItem } from "@/lib/crm/board";
import { STAGE_META } from "@/lib/crm/board";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

const STRIPE: Record<string, string> = {
  red: "before:bg-rose-400",
  orange: "before:bg-orange-400",
  yellow: "before:bg-amber-400",
  blue: "before:bg-sky-400",
};

/** כרטיס ליד בלוח המכירות — מצב, הערה אחרונה, צעד הבא, וכפתורי פעולה */
export default function BoardCard({ item, tone = "blue" }: { item: BoardItem; tone?: string }) {
  const lang = getLang();
  const { lead, why, step, lastNote, wantsWhatsApp, waMessage, stage, stageLabel } = item;
  const stripe = STRIPE[tone] ?? STRIPE.blue;
  return (
    <div
      className={`relative flex flex-col gap-2 overflow-hidden rounded-2xl border border-crm-border bg-crm-surface p-4 pr-5 shadow-card-light transition-shadow hover:shadow-md before:absolute before:inset-y-0 before:right-0 before:w-1.5 ${stripe}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link href={`/crm/${lead.id}`} className="text-base font-bold text-slate-900 hover:text-crm-accent hover:underline">
            {lead.fullName}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-200">
            <span aria-hidden="true">{STAGE_META[stage].emoji}</span>{stageLabel}
          </span>
        </div>
        <span dir="ltr" className="text-[13px] tabular-nums text-crm-muted">{lead.phone}</span>
      </div>

      <div className="text-[13px] text-crm-muted">
        {why}
        {wantsWhatsApp && <span className="font-bold text-emerald-600"> · {t(lang, "boardCard.prefersWa")}</span>}
      </div>

      {lastNote && (
        <div className="flex items-start gap-1.5 rounded-lg bg-crm-bg px-2.5 py-2 text-[13.5px] text-slate-700">
          <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crm-muted" />
          <span>{lastNote}</span>
        </div>
      )}

      <div className="text-[13.5px]">
        <span className="font-bold text-crm-accent">🎯 {t(lang, "boardCard.toClose")} </span>
        {step}
      </div>

      <div className="mt-1 flex gap-2">
        <a
          href={leadWhatsAppLink(lead.phone, waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-emerald-600"
        >
          <MessageCircle className="h-4 w-4" />
          {t(lang, "boardCard.whatsapp")}
        </a>
        <a
          href={`tel:${lead.phone}`}
          className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-crm-border bg-crm-surface text-[13.5px] font-bold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Phone className="h-4 w-4" />
          {t(lang, "boardCard.call")}
        </a>
      </div>
    </div>
  );
}
