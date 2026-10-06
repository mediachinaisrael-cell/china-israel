import Link from "next/link";
import { Phone, MessageCircle, BellRing } from "lucide-react";
import type { Lead } from "@/lib/crm/types";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { t, type Lang } from "@/lib/crm/i18n";

function formatTime(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleString(lang === "he" ? "he-IL" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isOverdue(iso: string): boolean {
  return new Date(iso).getTime() < Date.now();
}

/**
 * "משימות להיום" — לידים שהגיע/עבר זמן ה-follow-up שלהם. מוצג בראש הדשבורד
 * כדי שאיש המכירות יראה מיד למי צריך לחזור, עם כפתורי WhatsApp/חיוג מהירים
 * ישירות מהשורה (בלי להיכנס לכרטיס). אם אין משימות — הווידג'ט לא מוצג כלל.
 */
export default function TodayTasksWidget({ leads, lang }: { leads: Lead[]; lang: Lang }) {
  if (leads.length === 0) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-card-light">
      <div className="flex items-center gap-2">
        <BellRing className="h-5 w-5 text-amber-500" />
        <h2 className="text-sm font-semibold text-slate-900">{t(lang, "tasks.title")}</h2>
        <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
          {leads.length}
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {leads.map((lead) => {
          const overdue = lead.nextFollowupAt ? isOverdue(lead.nextFollowupAt) : false;
          return (
            <li
              key={lead.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-crm-border bg-crm-surface p-3"
            >
              <div className="min-w-0">
                <Link href={`/crm/${lead.id}`} className="font-medium text-slate-900 hover:underline">
                  {lead.fullName}
                </Link>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-crm-muted">
                  {lead.nextFollowupAt && (
                    <span className={overdue ? "font-semibold text-rose-600" : ""}>
                      {overdue ? "⚠ " : ""}
                      {formatTime(lead.nextFollowupAt, lang)}
                    </span>
                  )}
                  {lead.followupNote && <span>· {lead.followupNote}</span>}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={`tel:${lead.phone}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-crm-border bg-crm-surface text-slate-600 transition-colors hover:bg-slate-50"
                  aria-label={`${t(lang, "tasks.callAria")}${lead.fullName}`}
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={leadWhatsAppLink(
                    lead.phone,
                    t(lang, "tasks.waGreeting").replace("{name}", lead.fullName),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white transition-colors hover:bg-emerald-600"
                  aria-label={`${t(lang, "tasks.whatsappAria")}${lead.fullName}`}
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
