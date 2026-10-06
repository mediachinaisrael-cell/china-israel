import BackButton from "@/components/crm/BackButton";
import { notFound } from "next/navigation";
import { Phone, Mail, Building2, Briefcase, Link as LinkIcon, MessageCircle } from "lucide-react";
import { getLead } from "@/lib/crm/db";
import { getCrmAccess, sourceAllowed } from "@/lib/crm/access";
import { listCrmUsers } from "@/lib/crm/users";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { landingPages } from "@/lib/landing-pages";
import StatusChanger from "@/components/crm/StatusChanger";
import AssigneeEditor from "@/components/crm/AssigneeEditor";
import FollowupPicker from "@/components/crm/FollowupPicker";
import DealEditor from "@/components/crm/DealEditor";
import SalesScripts from "@/components/crm/SalesScripts";
import NotesList from "@/components/crm/NotesList";
import StatusHistoryTimeline from "@/components/crm/StatusHistoryTimeline";
import { getLang } from "@/lib/crm/lang-server";
import { t, type Lang } from "@/lib/crm/i18n";

export const dynamic = "force-dynamic";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

function formatDateTime(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleString(lang === "he" ? "he-IL" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function LeadDetailPage({ params }: { params: { id: string } }) {
  const [lead, users, access] = await Promise.all([
    getLead(params.id),
    listCrmUsers(),
    getCrmAccess(),
  ]);
  if (!lead) notFound();
  // חסימת גישה: משתמש מוגבל לא יכול לפתוח ליד של קמפיין שאסור לו
  if (access && !sourceAllowed(access.allowedSources, lead.sourceSlug)) notFound();

  const lang = getLang();
  const utmParts = [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean);

  return (
    <div className="space-y-6">
      <BackButton label={t(lang, "lead.back")} />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{lead.fullName}</h1>
          <p className="mt-1 text-sm text-crm-muted">
            {t(lang, "lead.enteredOn")} {formatDateTime(lead.createdAt, lang)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${lead.phone}`}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-crm-border bg-crm-surface px-4 text-sm font-medium text-slate-700 shadow-card-light transition-colors hover:bg-slate-50"
          >
            <Phone className="h-4 w-4" />
            {t(lang, "lead.call")}
          </a>
          <a
            href={leadWhatsAppLink(
              lead.phone,
              t(lang, "lead.waGreeting")
                .replace("{name}", lead.fullName)
                .replace("{source}", sourceLabel(lead.sourceSlug)),
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-emerald-500 px-4 text-sm font-semibold text-white shadow-card-light transition-colors hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            {t(lang, "lead.whatsapp")}
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
        <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.status")}</h2>
        <div className="mt-3">
          <StatusChanger leadId={lead.id} status={lead.status} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.contactDetails")}</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-crm-muted" />
                <a href={`tel:${lead.phone}`} className="hover:underline">{lead.phone}</a>
              </p>
              {lead.email && (
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-crm-muted" />
                  <a href={`mailto:${lead.email}`} className="hover:underline">{lead.email}</a>
                </p>
              )}
              {lead.businessName && (
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-crm-muted" />
                  {lead.businessName}
                </p>
              )}
              {lead.industry && (
                <p className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-crm-muted" />
                  {lead.industry}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.source")}</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p>{sourceLabel(lead.sourceSlug)}</p>
              {utmParts.length > 0 && (
                <p className="text-xs text-crm-muted">{utmParts.join(" · ")}</p>
              )}
              {lead.landingUrl && (
                <a
                  href={lead.landingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-sky-700 hover:underline"
                >
                  <LinkIcon className="h-3.5 w-3.5" />
                  {t(lang, "lead.pageUrl")}
                </a>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.owner")}</h2>
            <div className="mt-3">
              <AssigneeEditor leadId={lead.id} assignedTo={lead.assignedTo} users={users} />
            </div>
          </div>

          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.reminder")}</h2>
            <p className="mt-1 text-xs text-crm-muted">{t(lang, "lead.reminderHint")}</p>
            <div className="mt-3">
              <FollowupPicker
                leadId={lead.id}
                nextFollowupAt={lead.nextFollowupAt}
                followupNote={lead.followupNote}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.deal")}</h2>
            <p className="mt-1 text-xs text-crm-muted">{t(lang, "lead.dealHint")}</p>
            <div className="mt-3">
              <DealEditor
                leadId={lead.id}
                dealValue={lead.dealValue}
                dealProbability={lead.dealProbability}
              />
            </div>
          </div>

          {lead.initialMessage && (
            <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
              <h2 className="text-sm font-semibold text-slate-900">{t(lang, "lead.formNote")}</h2>
              <p className="mt-2 text-sm text-slate-700">{lead.initialMessage}</p>
            </div>
          )}
        </div>

        <div className="space-y-6 lg:col-span-2">
          <SalesScripts
            fullName={lead.fullName}
            phone={lead.phone}
            sourceSlug={lead.sourceSlug}
          />
          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <NotesList leadId={lead.id} notes={lead.notes} />
          </div>
          <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
            <StatusHistoryTimeline history={lead.statusHistory} />
          </div>
        </div>
      </div>
    </div>
  );
}
